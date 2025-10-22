# Excalidraw Development Guide

## Table of Contents
- [Getting Started](#getting-started)
- [Development Environment](#development-environment)
- [Project Structure](#project-structure)
- [Development Workflow](#development-workflow)
- [Testing](#testing)
- [Code Style & Best Practices](#code-style--best-practices)
- [Debugging](#debugging)
- [Building](#building)
- [Release Process](#release-process)
- [Troubleshooting](#troubleshooting)
- [Contributing Guidelines](#contributing-guidelines)

---

## Getting Started

### Prerequisites

**Required:**
- **Node.js** 18.x - 22.x (LTS versions)
- **Yarn** 1.22.22 or higher
- **Git** 2.x or higher

**Recommended:**
- **VS Code** with recommended extensions
- **Chrome/Firefox** with React DevTools

### Quick Start

```bash
# 1. Clone the repository
git clone https://github.com/excalidraw/excalidraw.git
cd excalidraw

# 2. Install dependencies
yarn install

# 3. Start development server
yarn start

# 4. Open browser
# Navigate to http://localhost:3000
```

The app should now be running with hot-reload enabled!

### Verification

Run the test suite to verify your setup:

```bash
# Type checking
yarn test:typecheck

# Run tests
yarn test:app

# Linting
yarn test:code

# Format checking
yarn test:other
```

All tests should pass ✅

---

## Development Environment

### Recommended VS Code Extensions

Create `.vscode/extensions.json`:

```json
{
  "recommendations": [
    "dbaeumer.vscode-eslint",
    "esbenp.prettier-vscode",
    "bradlc.vscode-tailwindcss",
    "streetsidesoftware.code-spell-checker",
    "eamodio.gitlens"
  ]
}
```

### VS Code Settings

Create `.vscode/settings.json`:

```json
{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": true
  },
  "typescript.tsdk": "node_modules/typescript/lib",
  "typescript.enablePromptUseWorkspaceTsdk": true
}
```

### Environment Variables

Create `.env.development` in the root:

```bash
# Development server port
VITE_APP_PORT=3000

# Feature flags
VITE_APP_ENABLE_PWA=false
VITE_APP_ENABLE_ESLINT=true
VITE_APP_DISABLE_SENTRY=true

# Firebase (optional - for collaboration)
VITE_APP_FIREBASE_API_KEY=your-key-here
VITE_APP_FIREBASE_AUTH_DOMAIN=your-domain

# Socket.io (optional - for collaboration)
VITE_APP_SOCKET_URL=ws://localhost:3002
```

**Note:** Most features work without environment variables. Collaboration requires Firebase/Socket.io setup.

### Browser DevTools

**React DevTools:**
- Install from [Chrome Web Store](https://chrome.google.com/webstore)
- Inspect component tree
- View Jotai atoms (with Jotai DevTools extension)

**Canvas Debugging:**
```javascript
// In browser console
window.__EXCALIDRAW_DEBUG__ = true;
```

---

## Project Structure

### Monorepo Layout

```
excalidraw/
├── packages/                    # Published npm packages
│   ├── excalidraw/             # Main library (@excalidraw/excalidraw)
│   ├── common/                 # Utilities (@excalidraw/common)
│   ├── element/                # Element logic (@excalidraw/element)
│   ├── math/                   # Geometry (@excalidraw/math)
│   └── utils/                  # External utils (@excalidraw/utils)
│
├── excalidraw-app/             # Web application (excalidraw.com)
│   ├── App.tsx                 # App entry point
│   ├── components/             # App-specific components
│   ├── collab/                 # Collaboration system
│   └── vite.config.mts         # Vite configuration
│
├── examples/                    # Integration examples
│   ├── with-nextjs/
│   └── with-script-in-browser/
│
├── dev-docs/                    # Docusaurus documentation
│
├── scripts/                     # Build scripts
│   ├── buildPackage.js         # Package builder
│   ├── release.js              # Release automation
│   └── build-version.js        # Version generator
│
├── .github/                     # GitHub workflows & config
│   └── workflows/              # CI/CD pipelines
│
├── tsconfig.json               # Root TypeScript config
├── package.json                # Root package.json
├── yarn.lock                   # Dependency lock file
├── vitest.config.mts           # Test configuration
├── .eslintrc.js                # ESLint configuration
└── .prettierrc                 # Prettier configuration
```

### Key Files

**Configuration:**
- `tsconfig.json` - TypeScript settings with path aliases
- `vitest.config.mts` - Test runner configuration
- `.eslintrc.js` - Linting rules
- `.prettierrc` - Code formatting

**Entry Points:**
- `packages/excalidraw/index.tsx` - Library export
- `excalidraw-app/index.tsx` - App entry
- `packages/excalidraw/components/App.tsx` - Main editor (364KB)

**Critical Files:**
- `packages/excalidraw/types.ts` - Type definitions
- `packages/excalidraw/editor-jotai.ts` - State atoms
- `packages/excalidraw/actions/manager.tsx` - Action system

---

## Development Workflow

### Starting Development

**Option 1: Full App (Recommended)**
```bash
yarn start
```
Opens excalidraw-app at http://localhost:3000

**Option 2: Examples**
```bash
# Build packages first
yarn build:packages

# Start NextJS example
cd examples/with-nextjs
yarn dev

# Or browser example
cd examples/with-script-in-browser
python -m http.server 3001
```

**Option 3: Documentation Site**
```bash
cd dev-docs
yarn start
```

### Making Changes

**1. Identify the Right Package**

| Change Type | Package |
|------------|---------|
| UI component | `packages/excalidraw/components/` |
| Element logic | `packages/element/` |
| Geometry/math | `packages/math/` |
| Utilities | `packages/common/` |
| App features | `excalidraw-app/` |

**2. Create Feature Branch**
```bash
git checkout -b feature/your-feature-name
```

**3. Make Changes**
Edit files, save, and see hot-reload in browser

**4. Run Tests**
```bash
# Quick check
yarn test:typecheck

# Full test suite
yarn test:update
```

**5. Fix Issues**
```bash
# Auto-fix linting and formatting
yarn fix
```

### Working with Packages

**Building Packages:**
```bash
# Build all packages
yarn build:packages

# Build specific package (from package directory)
cd packages/excalidraw
yarn build

# Watch mode (rebuild on change)
yarn build:watch
```

**Adding Dependencies:**

```bash
# To workspace root
yarn add -W <package>

# To specific package
yarn workspace @excalidraw/excalidraw add <package>

# To app
yarn workspace excalidraw-app add <package>
```

**Updating Dependencies:**
```bash
# Update all
yarn upgrade-interactive

# Update specific package
yarn upgrade <package>
```

### Common Tasks

**Add a New Shape Tool:**

1. Create action in `packages/excalidraw/actions/`
```typescript
// actionHexagon.tsx
export const actionHexagon = register({
  name: "hexagon",
  trackEvent: { category: "element" },
  perform: (elements, appState) => ({
    elements,
    appState: {
      ...appState,
      activeTool: { type: "hexagon" },
    },
  }),
  PanelComponent: ({ appState, updateData }) => (
    <ToolButton
      type="hexagon"
      icon={HexagonIcon}
      checked={appState.activeTool.type === "hexagon"}
      onClick={() => updateData(null)}
    />
  ),
});
```

2. Add to action manager: `packages/excalidraw/actions/register.tsx`

3. Implement rendering: `packages/element/renderElement.ts`

4. Add tests: `packages/excalidraw/tests/hexagon.test.tsx`

**Add a New Menu Item:**

1. Modify `packages/excalidraw/components/main-menu/DefaultItems.tsx`
```typescript
<MainMenu.Item
  icon={NewIcon}
  onSelect={() => handleAction()}
>
  New Feature
</MainMenu.Item>
```

**Add Keyboard Shortcut:**

1. Update action with keyboard shortcut:
```typescript
export const actionExample = register({
  name: "example",
  keyTest: (event) => event.ctrlKey && event.key === "e",
  // ...
});
```

2. Document in `packages/excalidraw/components/HelpDialog.tsx`

**Add Translation:**

1. Update `packages/excalidraw/locales/en.json`:
```json
{
  "labels": {
    "newFeature": "New Feature",
    "newFeatureDescription": "Description here"
  }
}
```

2. Use in component:
```typescript
import { t } from "../i18n";

<button>{t("labels.newFeature")}</button>
```

3. Translations are crowdsourced at Crowdin

---

## Testing

### Test Structure

```
packages/excalidraw/
├── __tests__/              # Integration tests
│   ├── App.test.tsx
│   ├── clipboard.test.tsx
│   └── ...
├── components/
│   └── ComponentName.test.tsx
├── actions/
│   └── actionName.test.tsx
└── utils/
    └── utilName.test.ts
```

### Running Tests

**All Tests:**
```bash
yarn test:app           # Run all tests
yarn test:update        # Update snapshots
yarn test:coverage      # Generate coverage report
```

**Specific Tests:**
```bash
# File pattern
yarn test:app App.test

# Test name pattern
yarn test:app -t "should render canvas"

# Watch mode
yarn test:app --watch
```

**Other Checks:**
```bash
yarn test:typecheck     # TypeScript type checking
yarn test:code          # ESLint
yarn test:other         # Prettier
```

### Writing Tests

**Unit Test Example:**
```typescript
// packages/math/__tests__/point.test.ts
import { describe, it, expect } from 'vitest';
import { pointDistance } from '../point';

describe('pointDistance', () => {
  it('calculates distance between two points', () => {
    expect(pointDistance({ x: 0, y: 0 }, { x: 3, y: 4 })).toBe(5);
  });

  it('handles negative coordinates', () => {
    expect(pointDistance({ x: -1, y: -1 }, { x: 2, y: 3 })).toBe(5);
  });
});
```

**Component Test Example:**
```typescript
// packages/excalidraw/components/Button.test.tsx
import { render, screen, fireEvent } from '@testing-library/react';
import { vi } from 'vitest';
import Button from './Button';

describe('<Button />', () => {
  it('renders with text', () => {
    render(<Button>Click me</Button>);
    expect(screen.getByText('Click me')).toBeInTheDocument();
  });

  it('calls onClick handler', () => {
    const handleClick = vi.fn();
    render(<Button onClick={handleClick}>Click</Button>);

    fireEvent.click(screen.getByText('Click'));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });
});
```

**Integration Test Example:**
```typescript
// packages/excalidraw/__tests__/drawing.test.tsx
import { render } from './test-utils';
import Excalidraw from '../index';

describe('Drawing', () => {
  it('creates rectangle on canvas click', () => {
    const { getByTestId } = render(<Excalidraw />);
    const canvas = getByTestId('canvas');

    // Select rectangle tool
    fireEvent.click(getByTestId('rectangle-tool'));

    // Draw on canvas
    fireEvent.mouseDown(canvas, { clientX: 100, clientY: 100 });
    fireEvent.mouseMove(canvas, { clientX: 200, clientY: 200 });
    fireEvent.mouseUp(canvas);

    // Assert element created
    expect(getElements()).toHaveLength(1);
    expect(getElements()[0].type).toBe('rectangle');
  });
});
```

**Snapshot Test Example:**
```typescript
it('exports SVG correctly', () => {
  const svg = exportToSvg(elements, appState);
  expect(svg.outerHTML).toMatchSnapshot();
});

// Update snapshots with:
// yarn test:update
```

### Test Utilities

**Located in:** `packages/excalidraw/tests/test-utils.ts`

```typescript
// Custom render with providers
import { render } from './test-utils';

render(<Component />, {
  initialData: { elements: [...] },
});

// Helper functions
import { getElements, getAppState } from './test-utils';

const elements = getElements();
const appState = getAppState();
```

### Mocking

**Canvas Mocking:**
```typescript
// Automatically mocked via vitest-canvas-mock in setupTests.ts
```

**Font Mocking:**
```typescript
// Automatically mocked in setupTests.ts
global.FontFace = vi.fn();
```

**API Mocking:**
```typescript
import { vi } from 'vitest';

vi.mock('../api', () => ({
  fetchData: vi.fn().mockResolvedValue({ data: 'mocked' }),
}));
```

### Coverage

**Generate Report:**
```bash
yarn test:coverage
```

**View Report:**
```bash
open coverage/index.html
```

**Coverage Thresholds:**
- Lines: 60%
- Branches: 70%
- Functions: 63%
- Statements: 60%

---

## Code Style & Best Practices

### TypeScript Guidelines

**1. Always Define Types**
```typescript
// ❌ Bad
function updateElement(element, changes) {
  return { ...element, ...changes };
}

// ✅ Good
function updateElement(
  element: ExcalidrawElement,
  changes: Partial<ExcalidrawElement>
): ExcalidrawElement {
  return { ...element, ...changes };
}
```

**2. Use Strict Types**
```typescript
// ❌ Avoid any
const data: any = getData();

// ✅ Define proper types
interface Data {
  id: string;
  value: number;
}
const data: Data = getData();
```

**3. Use Readonly When Appropriate**
```typescript
interface Props {
  readonly elements: readonly ExcalidrawElement[];
  readonly appState: Readonly<AppState>;
}
```

### React Best Practices

**1. Use Functional Components**
```typescript
// ✅ Preferred
const Component: React.FC<Props> = ({ prop }) => {
  return <div>{prop}</div>;
};
```

**2. Memoization**
```typescript
// Expensive computation
const filtered = useMemo(
  () => elements.filter(el => !el.isDeleted),
  [elements]
);

// Callback stability
const handleClick = useCallback(() => {
  doSomething(value);
}, [value]);
```

**3. Custom Hooks**
```typescript
// Extract reusable logic
function useWindowSize() {
  const [size, setSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const handleResize = () => {
      setSize({ width: window.innerWidth, height: window.innerHeight });
    };
    window.addEventListener('resize', handleResize);
    handleResize();
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return size;
}
```

### State Management

**1. Use Jotai Atoms**
```typescript
// Define atom
export const myAtom = atom<string>('default');

// Use in component
import { useAtom } from 'jotai';

const [value, setValue] = useAtom(myAtom);
```

**2. Derived Atoms**
```typescript
// Computed values
export const selectedElementsAtom = atom((get) => {
  const elements = get(elementsAtom);
  const selectedIds = get(selectedElementIdsAtom);
  return elements.filter(el => selectedIds.has(el.id));
});
```

**3. Write-Only Atoms (Actions)**
```typescript
export const deleteElementsAtom = atom(
  null,
  (get, set, ids: string[]) => {
    const elements = get(elementsAtom);
    const updated = elements.map(el =>
      ids.includes(el.id) ? { ...el, isDeleted: true } : el
    );
    set(elementsAtom, updated);
  }
);
```

### Performance

**1. Avoid Unnecessary Re-renders**
```typescript
// Use React.memo for expensive components
export const ExpensiveComponent = React.memo(({ data }) => {
  // ...
}, (prev, next) => prev.data.id === next.data.id);
```

**2. Debounce Heavy Operations**
```typescript
import { debounce } from '../utils';

const debouncedSave = useMemo(
  () => debounce(saveToStorage, 300),
  []
);

useEffect(() => {
  debouncedSave(elements);
}, [elements]);
```

**3. Lazy Loading**
```typescript
// Code splitting
const HeavyComponent = lazy(() => import('./HeavyComponent'));

<Suspense fallback={<Loading />}>
  <HeavyComponent />
</Suspense>
```

### File Organization

**1. Group Related Code**
```
components/
├── ColorPicker/
│   ├── ColorPicker.tsx
│   ├── ColorPicker.scss
│   ├── ColorPicker.test.tsx
│   ├── ColorPickerPopup.tsx
│   └── index.ts           # Re-export
```

**2. Barrel Exports**
```typescript
// components/ColorPicker/index.ts
export { ColorPicker } from './ColorPicker';
export { ColorPickerPopup } from './ColorPickerPopup';
```

**3. Naming Conventions**
- Components: PascalCase (`ColorPicker.tsx`)
- Utils: camelCase (`pointUtils.ts`)
- Constants: UPPER_SNAKE_CASE (`DEFAULT_FONT_SIZE`)
- Types: PascalCase (`ExcalidrawElement`)

### Commit Messages

Follow [Conventional Commits](https://www.conventionalcommits.org/):

```
feat: add hexagon shape tool
fix: canvas flickering on zoom
docs: update API documentation
refactor: extract common element logic
test: add tests for point utilities
chore: update dependencies
```

**Examples:**
```
feat(shapes): add support for hexagon shapes (#1234)
fix(canvas): prevent memory leak in canvas renderer
docs(api): document ExcalidrawAPI methods
refactor(elements)!: breaking change to element structure
```

---

## Debugging

### Browser DevTools

**Enable Debug Mode:**
```javascript
// In browser console
window.__EXCALIDRAW_DEBUG__ = true;
```

**Canvas Inspection:**
```javascript
// Get current elements
window.__EXCALIDRAW_API__.getAppState();
window.__EXCALIDRAW_API__.getSceneElements();

// Update elements programmatically
window.__EXCALIDRAW_API__.updateScene({
  elements: [...],
});
```

### React DevTools

**Install Extension:**
- [Chrome](https://chrome.google.com/webstore/detail/react-developer-tools/fmkadmapgofadopljbjfkapdkoienihi)
- [Firefox](https://addons.mozilla.org/en-US/firefox/addon/react-devtools/)

**Features:**
- Inspect component tree
- View props and state
- Profile performance
- View Jotai atoms (with Jotai DevTools)

### Logging

**Development Logs:**
```typescript
import { isInIframe } from '../utils';

if (import.meta.env.DEV) {
  console.log('Debug info:', data);
}
```

**Conditional Debugging:**
```typescript
const DEBUG = false;

DEBUG && console.log('Element created:', element);
```

### Performance Profiling

**React Profiler:**
1. Open React DevTools
2. Switch to "Profiler" tab
3. Click record
4. Perform actions
5. Stop recording
6. Analyze flame graph

**Chrome Performance:**
1. Open DevTools (F12)
2. Performance tab
3. Record
4. Perform actions
5. Stop
6. Analyze timeline

**Canvas Performance:**
```typescript
// Measure rendering time
const start = performance.now();
renderScene();
const duration = performance.now() - start;
console.log(`Render took ${duration}ms`);
```

### Common Issues

**Issue: Hot Reload Not Working**
```bash
# Clear cache and restart
rm -rf node_modules/.vite
yarn start
```

**Issue: TypeScript Errors After Update**
```bash
# Rebuild packages
yarn build:packages

# Clear TypeScript cache
rm -rf packages/excalidraw/dist
```

**Issue: Test Failures**
```bash
# Update snapshots
yarn test:update

# Clear test cache
yarn test:app --clearCache
```

---

## Building

### Build Commands

**Development Build:**
```bash
# Build packages (dev mode)
yarn build:packages

# Build app (dev mode)
yarn build:app
```

**Production Build:**
```bash
# Build packages (minified)
NODE_ENV=production yarn build:packages

# Build app (optimized)
yarn build:app:docker
```

**Watch Mode:**
```bash
# Rebuild on changes
yarn build:packages --watch
```

### Build Output

**Packages:**
```
packages/excalidraw/dist/
├── index.js              # ES module
├── index.d.ts            # TypeScript definitions
├── excalidraw.css        # Styles
└── locales/              # Translation files
```

**App:**
```
excalidraw-app/build/
├── index.html
├── assets/
│   ├── index-[hash].js   # App bundle
│   ├── index-[hash].css  # Styles
│   └── ...
└── manifest.json         # PWA manifest
```

### Bundle Analysis

**Analyze Bundle Size:**
```bash
# Build with analysis
yarn build:app -- --analyze

# Opens bundle visualization
```

**Check Package Size:**
```bash
cd packages/excalidraw
npm pack --dry-run
```

### Build Configuration

**esbuild (packages):**
- File: `scripts/buildPackage.js`
- Format: ESM
- Minification: Production only
- Sourcemaps: Development only

**Vite (app):**
- File: `excalidraw-app/vite.config.mts`
- Code splitting: Automatic
- Tree shaking: Enabled
- Minification: terser

---

## Release Process

### NPM Package Release

**Prerequisites:**
- Maintainer access on npm
- Clean working directory
- All tests passing

**Steps:**

1. **Update Version**
```bash
# Update package versions
yarn version:packages
```

2. **Build Packages**
```bash
yarn build:packages
```

3. **Test Build**
```bash
cd packages/excalidraw
npm pack
# Test the tarball locally
```

4. **Create Changelog**
```bash
# Update CHANGELOG.md
# Follow keep-a-changelog format
```

5. **Publish**
```bash
yarn release
# Runs automated release script
```

6. **Create GitHub Release**
```bash
git tag v0.18.0
git push origin v0.18.0
```

### Automated Release

**GitHub Action:** `.github/workflows/autorelease-excalidraw.yml`

**Triggers:**
- Manual workflow dispatch
- Tag push matching `v*`

**Process:**
1. Checkout code
2. Install dependencies
3. Build packages
4. Run tests
5. Publish to npm
6. Create GitHub release

### Versioning

**Semantic Versioning:**
- Major: Breaking changes (v1.0.0 → v2.0.0)
- Minor: New features (v1.0.0 → v1.1.0)
- Patch: Bug fixes (v1.0.0 → v1.0.1)

**Package Versions:**
All core packages (`@excalidraw/*`) share the same version number.

---

## Troubleshooting

### Common Problems

**Problem: "Cannot find module '@excalidraw/common'"**

**Solution:**
```bash
# Build dependencies first
yarn build:packages
```

---

**Problem: "Port 3000 is already in use"**

**Solution:**
```bash
# Use different port
VITE_APP_PORT=3001 yarn start

# Or kill existing process
lsof -ti:3000 | xargs kill
```

---

**Problem: "Out of memory" during build**

**Solution:**
```bash
# Increase Node memory
NODE_OPTIONS="--max-old-space-size=4096" yarn build:app
```

---

**Problem: Tests fail with "Canvas is not supported"**

**Solution:**
Already handled by `vitest-canvas-mock`. If issues persist:
```bash
yarn add -D vitest-canvas-mock
# Ensure setupTests.ts imports it
```

---

**Problem: "localStorage is not defined" in tests**

**Solution:**
```typescript
// In test file
const localStorageMock = {
  getItem: vi.fn(),
  setItem: vi.fn(),
  clear: vi.fn(),
};
global.localStorage = localStorageMock as any;
```

---

**Problem: TypeScript errors after pulling changes**

**Solution:**
```bash
# Clean and rebuild
yarn clean
yarn install
yarn build:packages
```

---

### Getting Help

**Community Resources:**
- **Discord:** https://discord.gg/UexuTaE
- **GitHub Discussions:** https://github.com/excalidraw/excalidraw/discussions
- **Documentation:** https://docs.excalidraw.com

**Reporting Bugs:**
1. Search existing issues
2. Create minimal reproduction
3. Include environment details
4. Provide steps to reproduce

**Asking Questions:**
- Use Discord for quick questions
- Use GitHub Discussions for design discussions
- Use Issues for bug reports

---

## Contributing Guidelines

### Before Contributing

1. **Read Documentation:**
   - README.md
   - CONTRIBUTING.md (points to docs)
   - This guide (DEVELOPMENT.md)

2. **Check Existing Work:**
   - Search issues
   - Check pull requests
   - Look at discussions

3. **Discuss First:**
   - For large changes, create discussion
   - Get feedback on approach
   - Ensure alignment with roadmap

### Contribution Process

**1. Fork & Clone**
```bash
git clone https://github.com/YOUR_USERNAME/excalidraw.git
cd excalidraw
git remote add upstream https://github.com/excalidraw/excalidraw.git
```

**2. Create Branch**
```bash
git checkout -b feature/my-feature
```

**3. Make Changes**
- Write code
- Add tests
- Update docs

**4. Test**
```bash
yarn test:all
yarn fix
```

**5. Commit**
```bash
git add .
git commit -m "feat: add my feature"
```

**6. Push**
```bash
git push origin feature/my-feature
```

**7. Create PR**
- Go to GitHub
- Click "Compare & pull request"
- Fill out template
- Link related issues

**8. Review Process**
- Maintainers review
- Address feedback
- CI must pass
- Get approval

**9. Merge**
- Maintainer merges
- Delete branch
- Celebrate! 🎉

### Code Review Checklist

**For Reviewers:**
- [ ] Code follows style guide
- [ ] Tests included and passing
- [ ] Documentation updated
- [ ] No breaking changes (or justified)
- [ ] Performance considered
- [ ] Accessibility maintained
- [ ] Types are correct

**For Contributors:**
- [ ] PR description is clear
- [ ] Related issues linked
- [ ] Screenshots for UI changes
- [ ] Changelog updated (if needed)
- [ ] All checks passing
- [ ] Responded to feedback

### First-Time Contributors

**Good First Issues:**
- Look for `good first issue` label
- Usually small, well-defined tasks
- Mentors available on Discord

**Example Contributions:**
- Fix typos in docs
- Add missing tests
- Improve error messages
- Add translations
- Fix small bugs

**Resources:**
- [First Contributions Guide](https://github.com/firstcontributions/first-contributions)
- [Excalidraw Discord](https://discord.gg/UexuTaE)

---

## Advanced Topics

### Creating Custom Shapes

See `packages/element/newElement.ts` for shape creation logic.

**Steps:**
1. Define shape type in `types.ts`
2. Add rendering logic in `renderElement.ts`
3. Create action in `actions/`
4. Add to toolbar
5. Write tests

### Extending the API

**Add Public Method:**
```typescript
// In packages/excalidraw/index.tsx
export const exportToCanvas = () => { ... };

// Usage
import { exportToCanvas } from '@excalidraw/excalidraw';
```

### Building Plugins

Currently, no official plugin API. Workarounds:
- Use public API
- Fork and modify
- Submit feature request

Future: Official plugin system planned.

---

*Last Updated: 2025-10-22*
*Document Owner: Development Team*
*Version: 1.0*
