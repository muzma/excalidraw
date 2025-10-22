# Excalidraw Technical Architecture

## Table of Contents
- [System Overview](#system-overview)
- [Architecture Principles](#architecture-principles)
- [Package Architecture](#package-architecture)
- [Component Architecture](#component-architecture)
- [State Management](#state-management)
- [Rendering Pipeline](#rendering-pipeline)
- [Data Flow](#data-flow)
- [Collaboration Architecture](#collaboration-architecture)
- [Performance Optimizations](#performance-optimizations)
- [Security Architecture](#security-architecture)
- [Testing Strategy](#testing-strategy)
- [Build & Deployment](#build--deployment)
- [Architecture Decision Records](#architecture-decision-records)

---

## System Overview

Excalidraw is architected as a **monorepo containing multiple npm packages** with clear separation between:
1. **Core library packages** - Published to npm for integration
2. **Reference application** - Full-featured web app (excalidraw.com)
3. **Supporting utilities** - Shared code across packages

### High-Level Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     Browser Environment                      │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  ┌────────────────────────────────────────────────────┐    │
│  │         Excalidraw App (excalidraw-app/)           │    │
│  │  ┌──────────────────────────────────────────────┐  │    │
│  │  │         React Application Layer              │  │    │
│  │  │  • App.tsx (main component)                  │  │    │
│  │  │  • Real-time collaboration (Socket.io)       │  │    │
│  │  │  • Firebase integration                      │  │    │
│  │  │  • PWA service worker                        │  │    │
│  │  └──────────────────────────────────────────────┘  │    │
│  │                        ▼                             │    │
│  │  ┌──────────────────────────────────────────────┐  │    │
│  │  │    @excalidraw/excalidraw (Core Library)     │  │    │
│  │  │  ┌────────────────────────────────────────┐  │  │    │
│  │  │  │  React Components & UI                 │  │  │    │
│  │  │  │  • ExcalidrawBase (index.tsx)          │  │  │    │
│  │  │  │  • App.tsx (364KB - main editor)       │  │  │    │
│  │  │  │  • 155+ UI components                  │  │  │    │
│  │  │  └────────────────────────────────────────┘  │  │    │
│  │  │                    ▼                          │  │    │
│  │  │  ┌────────────────────────────────────────┐  │  │    │
│  │  │  │  State Management (Jotai)              │  │  │    │
│  │  │  │  • editor-jotai.ts (atoms)             │  │  │    │
│  │  │  │  • EditorJotaiProvider                 │  │  │    │
│  │  │  └────────────────────────────────────────┘  │  │    │
│  │  │                    ▼                          │  │    │
│  │  │  ┌────────────────────────────────────────┐  │  │    │
│  │  │  │  Actions System                        │  │  │    │
│  │  │  │  • 45+ action modules                  │  │  │    │
│  │  │  │  • Action manager                      │  │  │    │
│  │  │  └────────────────────────────────────────┘  │  │    │
│  │  │                    ▼                          │  │    │
│  │  │  ┌────────────────────────────────────────┐  │  │    │
│  │  │  │  Scene Management                      │  │  │    │
│  │  │  │  • Scene class (element storage)       │  │  │    │
│  │  │  │  • History (undo/redo)                 │  │  │    │
│  │  │  └────────────────────────────────────────┘  │  │    │
│  │  │                    ▼                          │  │    │
│  │  │  ┌────────────────────────────────────────┐  │  │    │
│  │  │  │  @excalidraw/element                   │  │  │    │
│  │  │  │  • Element creation/manipulation       │  │  │    │
│  │  │  │  • Selection & grouping                │  │  │    │
│  │  │  │  • Frames                              │  │  │    │
│  │  │  └────────────────────────────────────────┘  │  │    │
│  │  │                    ▼                          │  │    │
│  │  │  ┌────────────────────────────────────────┐  │  │    │
│  │  │  │  Rendering Pipeline                    │  │  │    │
│  │  │  │  • Canvas 2D API                       │  │  │    │
│  │  │  │  • Rough.js (hand-drawn style)         │  │  │    │
│  │  │  │  • SVG export                          │  │  │    │
│  │  │  └────────────────────────────────────────┘  │  │    │
│  │  │                    ▼                          │  │    │
│  │  │  ┌────────────────────────────────────────┐  │  │    │
│  │  │  │  @excalidraw/math                      │  │  │    │
│  │  │  │  • 2D geometry calculations            │  │  │    │
│  │  │  │  • Collision detection                 │  │  │    │
│  │  │  │  • Spatial algorithms                  │  │  │    │
│  │  │  └────────────────────────────────────────┘  │  │    │
│  │  │                    ▼                          │  │    │
│  │  │  ┌────────────────────────────────────────┐  │  │    │
│  │  │  │  @excalidraw/common                    │  │  │    │
│  │  │  │  • Types & constants                   │  │  │    │
│  │  │  │  • Utility functions                   │  │  │    │
│  │  │  └────────────────────────────────────────┘  │  │    │
│  │  └──────────────────────────────────────────────┘  │    │
│  └────────────────────────────────────────────────────┘    │
│                                                              │
│  ┌────────────────────────────────────────────────────┐    │
│  │              Browser APIs & Storage                 │    │
│  │  • Canvas 2D API                                    │    │
│  │  • IndexedDB (local storage)                        │    │
│  │  • Clipboard API                                    │    │
│  │  • File System Access API                           │    │
│  │  • Service Worker (PWA)                             │    │
│  └────────────────────────────────────────────────────┘    │
└─────────────────────────────────────────────────────────────┘

         ▼                                    ▼
┌──────────────────┐              ┌──────────────────┐
│   WebSocket      │              │   Firebase       │
│  (Socket.io)     │              │   Backend        │
│  Collaboration   │              │   • Auth         │
│  Server          │              │   • Storage      │
└──────────────────┘              └──────────────────┘
```

---

## Architecture Principles

### 1. **Monorepo with Clear Boundaries**
Each package has a specific responsibility and well-defined interfaces.

**Benefits:**
- Code reuse across packages
- Consistent tooling and configuration
- Atomic cross-package changes
- Shared TypeScript configurations

**Implementation:**
- Yarn workspaces for dependency management
- Path aliases for internal imports
- Independent versioning per package

### 2. **Library-First Design**
The core library (`@excalidraw/excalidraw`) is designed for embedding, with the web app as a reference implementation.

**Benefits:**
- Forces clean API design
- Enables ecosystem growth
- Clear separation of concerns
- Easier testing and maintenance

**Implementation:**
- Minimal dependencies in core packages
- Public API exported from index.tsx
- Customization through props and hooks
- Event-driven integration points

### 3. **Local-First with Optional Collaboration**
Data lives in the browser first, with collaboration as an opt-in layer.

**Benefits:**
- Works offline
- Privacy by default
- Fast performance
- Simple mental model

**Implementation:**
- IndexedDB for persistence
- JSON as primary data format
- Optional WebSocket connection
- End-to-end encryption for collaboration

### 4. **Canvas-Based Rendering**
Uses Canvas 2D API for performance, with SVG export capability.

**Benefits:**
- Smooth 60fps performance
- Handles thousands of elements
- Hardware acceleration
- Precise pixel control

**Implementation:**
- Static canvas for stable elements
- Interactive canvas for UI/selection
- Rough.js for hand-drawn aesthetic
- SVG export from element data

### 5. **Immutable State with Action Pattern**
State updates go through actions, enabling undo/redo and collaboration sync.

**Benefits:**
- Predictable state changes
- Time-travel debugging
- Undo/redo support
- Easy collaboration sync

**Implementation:**
- Jotai for state management
- Action manager pattern
- History system with snapshots
- Deterministic updates

---

## Package Architecture

### Dependency Graph

```
@excalidraw/excalidraw
    ├── @excalidraw/element
    │   ├── @excalidraw/math
    │   │   └── @excalidraw/common
    │   └── @excalidraw/common
    ├── @excalidraw/utils
    └── @excalidraw/common

excalidraw-app
    └── @excalidraw/excalidraw (with all its dependencies)
```

### Package Responsibilities

#### 1. **@excalidraw/common** (Foundation Layer)
**Purpose:** Shared utilities, types, and constants

**Key Exports:**
- `types.ts` - Core TypeScript definitions
- `constants.ts` - App-wide constants
- `utils/` - Pure utility functions
- `colors.ts` - Color manipulation
- `keys.ts` - Keyboard handling
- `points.ts` - Point utilities

**Design Decisions:**
- Zero external dependencies
- Pure functions only
- Heavily tested utilities
- Exported via index.ts

**File Structure:**
```
packages/common/
├── constants.ts         # DEFAULT_FONT_SIZE, ELEMENT_DEFAULTS
├── types.ts             # ElementType, Point, AppState types
├── colors.ts            # Color utilities
├── keys.ts              # Keyboard constants
├── utils/               # General utilities
│   ├── url.ts
│   ├── promise-pool.ts
│   ├── binary-heap.ts
│   └── queue.ts
└── index.ts             # Public exports
```

---

#### 2. **@excalidraw/math** (Geometry Layer)
**Purpose:** 2D mathematical operations for geometry

**Key Exports:**
- `point.ts` - Point operations (add, subtract, distance)
- `vector.ts` - Vector math
- `angle.ts` - Angle calculations
- `polygon.ts` - Polygon utilities
- `line.ts` - Line intersections
- `curve.ts` - Bezier curve calculations
- `ellipse.ts`, `rectangle.ts`, `triangle.ts` - Shape math

**Design Decisions:**
- Functional, pure operations
- Performance-optimized algorithms
- No rendering logic
- Comprehensive test coverage

**Example Usage:**
```typescript
import { pointDistance, pointRotate } from '@excalidraw/math';

const dist = pointDistance(point1, point2);
const rotated = pointRotate(point, center, angle);
```

**File Structure:**
```
packages/math/
├── point.ts             # Point operations
├── vector.ts            # Vector math
├── angle.ts             # Angle utilities
├── line.ts              # Line calculations
├── curve.ts             # Bezier curves
├── polygon.ts           # Polygon operations
├── ellipse.ts           # Ellipse math
├── rectangle.ts         # Rectangle utilities
└── index.ts             # Public exports
```

---

#### 3. **@excalidraw/element** (Element Layer)
**Purpose:** Element creation, manipulation, and rendering logic

**Key Responsibilities:**
- Element creation and initialization
- Element transformation (resize, rotate, move)
- Selection and grouping
- Frame management
- Scene management
- Element rendering (delegates to Canvas/SVG)

**Key Exports:**
- `newElement.ts` - Create new elements
- `resizeElements.ts` - Resize transformations
- `renderElement.ts` - Element rendering
- `Scene.ts` - Scene management
- `selection.ts` - Multi-select logic
- `groups.ts` - Element grouping
- `frame.ts` - Frame containers

**Design Decisions:**
- Immutable element updates
- Pure functions for transformations
- Scene as central data structure
- Rendering separated from logic

**File Structure:**
```
packages/element/
├── newElement.ts        # Element factory
├── resizeElements.ts    # Resize logic (27KB)
├── renderElement.ts     # Rendering delegation
├── Scene.ts             # Scene management (18KB)
├── selection.ts         # Selection logic
├── groups.ts            # Grouping operations
├── frame.ts             # Frame management
├── duplicate.ts         # Element duplication
├── textElement.ts       # Text-specific logic
└── index.ts             # Public exports
```

**Scene Class:**
```typescript
class Scene {
  private elements: Map<string, ExcalidrawElement>;
  private selectedElementIds: Set<string>;

  getElements(): ExcalidrawElement[]
  getNonDeletedElements(): ExcalidrawElement[]
  getSelectedElements(): ExcalidrawElement[]
  replaceAllElements(nextElements: ExcalidrawElement[]): void
  // ... more methods
}
```

---

#### 4. **@excalidraw/utils** (Utility Layer)
**Purpose:** External utilities with dependencies

**Key Exports:**
- Font loading and management
- Image processing
- File system operations
- Drawing utilities (perfect-freehand)

**Design Decisions:**
- Houses dependencies with complex logic
- Bridge between external libs and Excalidraw
- Font subsetting by language
- Image optimization

**Dependencies:**
- browser-fs-access - File system API
- image-blob-reduce - Image compression
- pako - Compression
- perfect-freehand - Drawing strokes
- open-color - Color palette

---

#### 5. **@excalidraw/excalidraw** (Core Library)
**Purpose:** Main React component library

**Key Responsibilities:**
- React UI components
- State management (Jotai)
- Actions system
- Rendering pipeline
- Event handling
- Data import/export
- Internationalization

**Public API Surface:**
```typescript
// Main component
<Excalidraw
  initialData={data}
  onChange={(elements, appState) => {}}
  excalidrawAPI={(api) => setExcalidrawAPI(api)}
  UIOptions={{ canvasActions: { ... } }}
  renderTopRightUI={() => <CustomUI />}
/>

// Programmatic API
excalidrawAPI.updateScene({
  elements: newElements,
  appState: newAppState,
});
```

**File Structure:**
```
packages/excalidraw/
├── index.tsx                # Main entry point, ExcalidrawBase
├── types.ts                 # Public type definitions
├── components/
│   ├── App.tsx              # Main editor component (364KB)
│   ├── Actions.tsx          # Action UI components
│   ├── canvases/            # Canvas rendering components
│   ├── Sidebar/
│   ├── main-menu/
│   ├── ColorPicker/
│   ├── FontPicker/
│   └── ... (155+ components)
├── actions/
│   ├── manager.tsx          # Action registration & execution
│   ├── actionCanvas.tsx
│   ├── actionProperties.tsx # Element properties (56KB)
│   └── ... (45+ action files)
├── data/
│   ├── index.ts             # Data export
│   ├── restore.ts           # State restoration
│   ├── library.ts           # Library management
│   └── ... (18 files)
├── renderer/
│   ├── staticScene.ts       # Static canvas rendering
│   ├── interactiveScene.ts  # Interactive canvas (33KB)
│   └── staticSvgScene.ts    # SVG rendering (24KB)
├── scene/
│   ├── zoom.ts
│   ├── scroll.ts
│   └── export.ts
├── history.ts               # Undo/redo system
├── editor-jotai.ts          # Jotai atoms
└── locales/                 # i18n translations (50+ languages)
```

---

#### 6. **excalidraw-app** (Reference Application)
**Purpose:** Full-featured web application showcasing the library

**Key Responsibilities:**
- Real-time collaboration
- Firebase integration
- PWA capabilities
- Custom menu items
- Excalidraw+ features

**Not Published to NPM** - Application-specific code

**File Structure:**
```
excalidraw-app/
├── App.tsx                  # Main app (36KB)
├── index.tsx                # Entry point
├── components/
│   ├── AppMainMenu.tsx
│   ├── AppWelcomeScreen.tsx
│   └── AI.tsx
├── collab/                  # Collaboration system
│   ├── Portal.tsx
│   └── reconciliation.ts
├── data/                    # App data layer
└── app-jotai.ts             # App-specific atoms
```

---

## Component Architecture

### Component Hierarchy

```
ExcalidrawBase (Root)
├── EditorJotaiProvider (State)
│   └── InitializeApp
│       └── App (Main Editor)
│           ├── EditorCanvas (Drawing Surface)
│           │   ├── StaticCanvas (Rendered elements)
│           │   └── InteractiveCanvas (Selection, UI)
│           ├── Sidebar
│           │   ├── Tabs (Properties, Library)
│           │   └── TabContent
│           ├── MainMenu
│           │   └── DropdownMenu Items
│           ├── Footer
│           │   ├── SelectedShapeActions
│           │   └── UserList (collaboration)
│           ├── WelcomeScreen
│           ├── DialogManager
│           │   ├── ColorPickerDialog
│           │   ├── FontPickerDialog
│           │   ├── LibraryDialog
│           │   └── ...
│           ├── Actions (Action Buttons)
│           │   ├── ShapeActions
│           │   ├── CanvasActions
│           │   └── ElementActions
│           └── CommandPalette
└── ErrorBoundary
```

### Component Design Patterns

#### 1. **Controlled vs Uncontrolled**
ExcalidrawBase can be used both ways:

```typescript
// Uncontrolled (internal state)
<Excalidraw onChange={(elements, appState) => save(elements)} />

// Controlled (external state)
<Excalidraw
  initialData={{ elements, appState }}
  onChange={(elements, appState) => {
    setElements(elements);
    setAppState(appState);
  }}
/>
```

#### 2. **Render Props for Customization**

```typescript
<Excalidraw
  renderTopRightUI={(isMobile, appState) => (
    <CustomToolbar isMobile={isMobile} />
  )}
  renderFooter={(isMobile) => <CustomFooter />}
/>
```

#### 3. **HOC Pattern**
Higher-Order Components for cross-cutting concerns:

```typescript
// withInternalFallback - Error boundaries
// withBatchedUpdates - Performance optimization
```

#### 4. **Compound Components**
Complex components split into sub-components:

```typescript
<Sidebar>
  <Sidebar.Tabs>
    <Sidebar.Tab name="properties" />
    <Sidebar.Tab name="library" />
  </Sidebar.Tabs>
  <Sidebar.TabContent />
</Sidebar>
```

---

## State Management

### Jotai Architecture

Excalidraw uses **Jotai** for state management, chosen for:
- Fine-grained reactivity
- Minimal boilerplate
- Good TypeScript support
- Atomic updates
- Easy testing

### Atom Structure

**editor-jotai.ts:**
```typescript
// Core atoms
export const elementsAtom = atom<ExcalidrawElement[]>([]);
export const appStateAtom = atom<AppState>(getDefaultAppState());
export const selectedElementIdsAtom = atom<Set<string>>(new Set());

// Derived atoms
export const selectedElementsAtom = atom((get) => {
  const elements = get(elementsAtom);
  const selectedIds = get(selectedElementIdsAtom);
  return elements.filter(el => selectedIds.has(el.id));
});

// Write atoms (actions)
export const updateElementsAtom = atom(
  null,
  (get, set, nextElements: ExcalidrawElement[]) => {
    set(elementsAtom, nextElements);
    history.pushEntry(nextElements);
  }
);
```

### AppState Structure

Central application state object:

```typescript
type AppState = {
  // View state
  zoom: Zoom;
  scrollX: number;
  scrollY: number;

  // Tool state
  activeTool: {
    type: ToolType;
    customType: null | string;
  };

  // Selection state
  selectedElementIds: { [id: string]: true };
  selectedGroupIds: { [id: string]: true };

  // UI state
  openMenu: "shape" | "canvas" | null;
  openSidebar: "library" | "customSidebar" | null;

  // Collaboration state
  collaborators: Map<string, Collaborator>;

  // Settings
  theme: "light" | "dark";
  viewModeEnabled: boolean;
  zenModeEnabled: boolean;
  gridSize: number | null;

  // ... ~60 more properties
};
```

### State Update Flow

```
User Interaction
    ↓
Event Handler (components/App.tsx)
    ↓
Action Function (actions/)
    ↓
Update Jotai Atoms
    ↓
Trigger Re-render
    ↓
Update Canvas
```

**Example:**
```typescript
// 1. User clicks rectangle tool
onClick={() => {
  // 2. Action updates appState
  actionManager.executeAction(
    actionRectangle,
    "ui",
    null,
    {}
  );
}}

// 3. Action function
const actionRectangle = {
  perform: (elements, appState) => ({
    elements,
    appState: {
      ...appState,
      activeTool: { type: "rectangle" },
    },
  }),
};

// 4. Jotai atom updated
set(appStateAtom, newAppState);

// 5. Components re-render
```

---

## Rendering Pipeline

### Multi-Canvas Architecture

Excalidraw uses **3 layered canvases** for optimal performance:

```
┌─────────────────────────────────────┐
│   Interactive Canvas (Top Layer)   │  ← Selection UI, handles
│   - Transparent                     │  ← Hover states
│   - Redraws frequently              │  ← Cursor
└─────────────────────────────────────┘
┌─────────────────────────────────────┐
│   Static Canvas (Middle Layer)     │  ← Stable elements
│   - All rendered elements           │  ← Only redraws on change
│   - High quality                    │  ← Most content here
└─────────────────────────────────────┘
┌─────────────────────────────────────┐
│   Background Canvas (Bottom Layer) │  ← Grid
│   - Grid pattern                    │  ← Rarely changes
│   - Rarely redraws                  │
└─────────────────────────────────────┘
```

**Benefits:**
- Static canvas caches stable content
- Interactive canvas redraws at 60fps without re-rendering elements
- Reduced CPU/GPU usage
- Smoother performance

### Rendering Flow

```typescript
// 1. Element data structure
type ExcalidrawElement = {
  id: string;
  type: "rectangle" | "diamond" | "ellipse" | ...;
  x: number;
  y: number;
  width: number;
  height: number;
  angle: number;
  strokeColor: string;
  backgroundColor: string;
  fillStyle: "hachure" | "cross-hatch" | "solid";
  strokeWidth: number;
  roughness: number;
  // ... more properties
};

// 2. Rough.js shape generation
const shape = generator.rectangle(
  element.x,
  element.y,
  element.width,
  element.height,
  {
    stroke: element.strokeColor,
    fill: element.backgroundColor,
    fillStyle: element.fillStyle,
    roughness: element.roughness,
  }
);

// 3. Canvas rendering
const rc = rough.canvas(canvas);
rc.draw(shape);

// 4. Apply transformations
ctx.save();
ctx.translate(element.x, element.y);
ctx.rotate(element.angle);
// ... render element
ctx.restore();
```

### Rough.js Integration

**Purpose:** Generates hand-drawn style paths

**Process:**
1. Input: Element properties
2. Rough.js generates SVG paths with "wobble"
3. Paths rendered to Canvas 2D
4. Hachure fills created with crosshatching

**Customization:**
```typescript
{
  roughness: 0-3,        // How "sketchy" (0 = perfect, 3 = very rough)
  stroke: "#000000",     // Stroke color
  strokeWidth: 1-5,      // Line thickness
  fill: "#ffffff",       // Fill color
  fillStyle: "hachure",  // hachure, cross-hatch, solid
}
```

### SVG Export

Elements are stored as data, not pixels, enabling vector export:

```typescript
// Generate SVG from elements
const svg = exportToSvg(elements, appState, {
  exportBackground: true,
  exportWithDarkMode: false,
  exportPadding: 10,
});

// Result: <svg> with all elements as paths
```

---

## Data Flow

### Element Lifecycle

```
1. User Input (Mouse/Touch/Keyboard)
        ↓
2. Event Handler (App.tsx)
        ↓
3. Action Function (actions/)
        ↓
4. Element Creation/Update (element/)
        ↓
5. Scene Update (Scene.ts)
        ↓
6. Jotai Atom Update (editor-jotai.ts)
        ↓
7. React Re-render
        ↓
8. Canvas Rendering (renderer/)
        ↓
9. Browser Display
```

### Data Persistence

**Local Storage:**
```typescript
// Auto-save to IndexedDB via EditorLocalStorage
EditorLocalStorage.saveElements(elements);
EditorLocalStorage.saveAppState(appState);

// Retrieve on load
const savedElements = await EditorLocalStorage.getElements();
```

**Export Format (.excalidraw):**
```json
{
  "type": "excalidraw",
  "version": 2,
  "source": "https://excalidraw.com",
  "elements": [
    {
      "id": "abc123",
      "type": "rectangle",
      "x": 100,
      "y": 200,
      "width": 300,
      "height": 150,
      "angle": 0,
      "strokeColor": "#000000",
      "backgroundColor": "transparent",
      "fillStyle": "hachure",
      "strokeWidth": 1,
      "roughness": 1,
      "opacity": 100,
      "groupIds": [],
      "seed": 1234567890,
      "versionNonce": 123456,
      "isDeleted": false,
      "boundElements": null,
      "updated": 1234567890,
      "link": null,
      "locked": false
    }
  ],
  "appState": {
    "gridSize": null,
    "viewBackgroundColor": "#ffffff"
  },
  "files": {}
}
```

### Import/Export Pipeline

```typescript
// Export
const data = {
  elements: getNonDeletedElements(elements),
  appState: getExportedAppState(appState),
  files: getFiles(),
};

const blob = new Blob(
  [JSON.stringify(data, null, 2)],
  { type: "application/json" }
);

// Import
const data = JSON.parse(await blob.text());
const restoredElements = restore(data.elements, null);
const restoredAppState = restore(data.appState, null);
```

---

## Collaboration Architecture

### Real-Time Sync (excalidraw-app)

**Stack:**
- Socket.io - WebSocket communication
- Firebase - User authentication
- Custom reconciliation algorithm

**Architecture:**

```
┌─────────────┐         WebSocket          ┌─────────────┐
│   Client A  │ ◄────────────────────────► │   Server    │
│             │    Encrypted Messages       │  (Socket.io)│
└─────────────┘                             └──────┬──────┘
                                                   │
┌─────────────┐         WebSocket                 │
│   Client B  │ ◄──────────────────────────────── ┘
│             │    Encrypted Messages
└─────────────┘
```

**Message Flow:**

```typescript
// 1. Local change
updateScene(newElements);

// 2. Broadcast change
socket.emit("client-broadcast", {
  type: "update",
  payload: {
    elements: serializeElements(changedElements),
    collaborator: {
      pointer: { x, y },
      selectedElementIds: [...],
    },
  },
});

// 3. Receive remote change
socket.on("client-broadcast", (data) => {
  const decrypted = decrypt(data.payload);
  reconcileElements(localElements, decrypted.elements);
});
```

### Conflict Resolution

**Strategy:** Last-write-wins with element-level granularity

```typescript
function reconcileElements(
  localElements: ExcalidrawElement[],
  remoteElements: ExcalidrawElement[]
): ExcalidrawElement[] {
  const elementMap = new Map();

  // Add local elements
  localElements.forEach(el => elementMap.set(el.id, el));

  // Merge remote elements (newer version wins)
  remoteElements.forEach(remoteEl => {
    const localEl = elementMap.get(remoteEl.id);

    if (!localEl || remoteEl.versionNonce > localEl.versionNonce) {
      elementMap.set(remoteEl.id, remoteEl);
    }
  });

  return Array.from(elementMap.values());
}
```

**Version Nonce:**
Each edit increments `versionNonce` to track latest version.

```typescript
const updatedElement = {
  ...element,
  x: newX,
  versionNonce: element.versionNonce + 1,
};
```

### End-to-End Encryption

**Implementation:**
```typescript
// Generate room key
const roomKey = await generateRoomKey();

// Encrypt payload
const encrypted = await encryptData(
  roomKey,
  JSON.stringify(payload)
);

// Decrypt on receive
const decrypted = await decryptData(roomKey, encrypted);
```

**Key Distribution:**
Room key shared via URL hash (never sent to server):
```
https://excalidraw.com/#room=abc123,key=xyz789
```

---

## Performance Optimizations

### 1. **Memoization & React.memo**

```typescript
const ElementComponent = React.memo(({ element }) => {
  // Only re-renders if element changes
  return <Element data={element} />;
}, (prev, next) => prev.element.versionNonce === next.element.versionNonce);
```

### 2. **Canvas Caching**

- Static canvas only redraws on element changes
- Interactive canvas redraws at 60fps
- Background grid cached

### 3. **Lazy Loading**

**Locales:**
```typescript
const locale = await import(`./locales/${lang}.json`);
```

**Fonts:**
```typescript
// Font subsets loaded on demand
await loadFont(fontFamily, subset);
```

### 4. **Virtual Scrolling**

Library sidebar uses virtual scrolling for 1000+ items:
```typescript
<VirtualList
  items={libraryItems}
  itemHeight={120}
  renderItem={(item) => <LibraryItem data={item} />}
/>
```

### 5. **Debouncing & Throttling**

```typescript
// Save to localStorage (debounced)
const debouncedSave = debounce(saveToLocalStorage, 300);

// Update collaborator pointer (throttled)
const throttledPointerUpdate = throttle(sendPointerUpdate, 16); // 60fps
```

### 6. **Code Splitting**

```typescript
// Vite config - locale chunks
manualChunks: (id) => {
  if (id.includes('/locales/')) {
    return 'locales';
  }
}
```

### 7. **Image Optimization**

```typescript
// Reduce image size before embedding
const reduced = await imageReducer.toBlob(file, {
  max: 1920,
  quality: 0.8,
});
```

---

## Security Architecture

### 1. **Content Security Policy**

Strict CSP prevents XSS attacks:
```
default-src 'self';
script-src 'self';
style-src 'self' 'unsafe-inline';
img-src 'self' data: blob:;
```

### 2. **Input Sanitization**

Links sanitized before opening:
```typescript
import { sanitizeUrl } from 'sanitize-url';

const safeUrl = sanitizeUrl(element.link);
```

### 3. **Local-First Data**

- No server-side storage by default
- User data stays in browser
- Collaboration opt-in only

### 4. **End-to-End Encryption**

Collaboration data encrypted before transmission:
```typescript
const encryptedPayload = await crypto.subtle.encrypt(
  { name: "AES-GCM", iv },
  key,
  data
);
```

### 5. **Subresource Integrity**

External resources use SRI hashes:
```html
<script
  src="https://cdn.example.com/lib.js"
  integrity="sha384-..."
  crossorigin="anonymous"
></script>
```

---

## Testing Strategy

### Test Pyramid

```
        ┌─────────┐
        │   E2E   │     (Playwright - future)
        │  Tests  │
      ┌─┴─────────┴─┐
      │  Integration │   (Vitest + Testing Library)
      │    Tests     │
    ┌─┴──────────────┴─┐
    │   Unit Tests     │ (Vitest)
  ┌─┴──────────────────┴─┐
  │   Static Analysis    │ (TypeScript + ESLint)
  └──────────────────────┘
```

### Test Setup

**vitest.config.mts:**
```typescript
export default defineConfig({
  test: {
    environment: 'jsdom',
    setupFiles: ['./setupTests.ts'],
    coverage: {
      lines: 60,
      branches: 70,
      functions: 63,
      statements: 60,
    },
  },
});
```

**setupTests.ts:**
```typescript
// Canvas mocking
import 'vitest-canvas-mock';

// IndexedDB polyfill
import 'fake-indexeddb/auto';

// Global test utilities
global.ResizeObserver = MockResizeObserver;
```

### Test Types

**1. Unit Tests:**
```typescript
// packages/math/__tests__/point.test.ts
describe('pointDistance', () => {
  it('calculates distance between two points', () => {
    const p1 = { x: 0, y: 0 };
    const p2 = { x: 3, y: 4 };
    expect(pointDistance(p1, p2)).toBe(5);
  });
});
```

**2. Component Tests:**
```typescript
// packages/excalidraw/tests/App.test.tsx
it('renders canvas', () => {
  const { container } = render(<Excalidraw />);
  expect(container.querySelector('canvas')).toBeInTheDocument();
});
```

**3. Snapshot Tests:**
```typescript
it('exports SVG correctly', () => {
  const svg = exportToSvg(elements, appState);
  expect(svg).toMatchSnapshot();
});
```

### Continuous Integration

GitHub Actions run on every PR:
```yaml
- yarn test:typecheck  # TypeScript
- yarn test:code       # ESLint
- yarn test:other      # Prettier
- yarn test:app        # Vitest
```

---

## Build & Deployment

### Build Pipeline

```
Source Code
    ↓
┌───┴────┬──────────┬─────────────┐
│        │          │             │
Packages │       App             Docs
    ↓    │          ↓             ↓
esbuild  │       Vite        Docusaurus
    ↓    │          ↓             ↓
NPM      │       Vercel      docs.excalidraw.com
Packages │   excalidraw.com
```

### Package Build

**buildPackage.js:**
```javascript
esbuild.build({
  entryPoints: ['packages/excalidraw/index.tsx'],
  bundle: true,
  format: 'esm',
  external: [
    'react',
    'react-dom',
    '@excalidraw/common',
    // ... more externals
  ],
  outdir: 'packages/excalidraw/dist',
  plugins: [sassPlugin()],
});
```

**Output:**
- `dist/index.js` - ES modules
- `dist/index.d.ts` - TypeScript definitions
- `dist/excalidraw.css` - Styles

### App Build

**Vite configuration:**
```typescript
export default defineConfig({
  build: {
    outDir: 'build',
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom'],
          'firebase': ['firebase/app', 'firebase/auth'],
          'socket': ['socket.io-client'],
        },
      },
    },
  },
  plugins: [
    react(),
    svgr(),
    VitePWA({
      strategies: 'injectManifest',
      injectManifest: {
        swSrc: 'public/service-worker.js',
      },
    }),
  ],
});
```

### Deployment

**Vercel Configuration (vercel.json):**
```json
{
  "buildCommand": "yarn build:app:docker",
  "outputDirectory": "excalidraw-app/build",
  "headers": [
    {
      "source": "/fonts/(.*)",
      "headers": [
        { "key": "Cache-Control", "value": "public, max-age=31536000" }
      ]
    }
  ]
}
```

**Environment Variables:**
```
VITE_APP_FIREBASE_API_KEY=...
VITE_APP_SOCKET_URL=wss://...
VITE_APP_ENABLE_PWA=true
```

---

## Architecture Decision Records

### ADR-001: Monorepo Structure

**Status:** Accepted

**Context:**
Need to share code between library and app while maintaining independent releases.

**Decision:**
Use Yarn workspaces monorepo with separate packages.

**Consequences:**
- ✅ Code sharing without duplication
- ✅ Consistent tooling
- ✅ Atomic cross-package changes
- ❌ More complex build setup
- ❌ Requires careful dependency management

---

### ADR-002: Canvas Over SVG for Rendering

**Status:** Accepted

**Context:**
Need high-performance rendering for thousands of elements.

**Decision:**
Use Canvas 2D API as primary renderer, with SVG export capability.

**Consequences:**
- ✅ 60fps performance with many elements
- ✅ Hardware acceleration
- ✅ Precise pixel control
- ❌ Not natively accessible
- ❌ Requires manual hit testing

---

### ADR-003: Jotai for State Management

**Status:** Accepted

**Context:**
Need performant state management with minimal boilerplate.

**Decision:**
Use Jotai (atomic state management).

**Alternatives Considered:**
- Redux (too much boilerplate)
- Context API (performance issues)
- Zustand (less granular)

**Consequences:**
- ✅ Fine-grained reactivity
- ✅ Minimal re-renders
- ✅ Easy testing
- ✅ Good TypeScript support
- ❌ Less ecosystem/tooling
- ❌ Learning curve for contributors

---

### ADR-004: Local-First Architecture

**Status:** Accepted

**Context:**
Privacy concerns and offline capability requirements.

**Decision:**
Store data in browser (IndexedDB) by default, collaboration opt-in.

**Consequences:**
- ✅ Works offline
- ✅ Privacy by default
- ✅ Fast performance
- ✅ No server costs for core features
- ❌ No cross-device sync by default
- ❌ Limited to browser storage quotas

---

### ADR-005: MIT License

**Status:** Accepted

**Context:**
Want maximum adoption and ecosystem growth.

**Decision:**
Use MIT license (permissive open source).

**Consequences:**
- ✅ Maximum adoption
- ✅ Commercial use allowed
- ✅ Easy integration
- ✅ Strong community
- ❌ Can't prevent proprietary forks
- ❌ No copyleft protections

---

## Future Architecture Considerations

### 1. **Plugin System**

**Goal:** Allow third-party extensions

**Challenges:**
- Security (sandboxing)
- API stability
- Performance impact
- UI integration points

**Possible Approach:**
```typescript
excalidraw.registerPlugin({
  name: 'my-plugin',
  hooks: {
    onElementCreate: (element) => { /* ... */ },
    onExport: (data) => { /* ... */ },
  },
  ui: {
    toolbarItems: [/* ... */],
  },
});
```

### 2. **CRDT for Collaboration**

**Goal:** Better conflict resolution

**Current:** Last-write-wins with version nonces
**Future:** Conflict-free replicated data types

**Benefits:**
- True concurrent editing
- Automatic conflict resolution
- Better offline support

**Challenges:**
- Implementation complexity
- Data structure changes
- Migration path

### 3. **Native Apps**

**Goal:** Desktop and mobile native apps

**Approaches:**
- Electron (desktop)
- Tauri (lightweight desktop)
- React Native (mobile)
- Progressive Web App (current)

**Trade-offs:**
- Native APIs vs web portability
- Maintenance burden
- App store distribution

---

*Last Updated: 2025-10-22*
*Document Owner: Engineering Team*
*Version: 1.0*
