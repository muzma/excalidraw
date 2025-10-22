# Excalidraw Project Documentation

## Table of Contents
- [Product Vision](#product-vision)
- [Target Audience](#target-audience)
- [Core Value Propositions](#core-value-propositions)
- [Product Architecture](#product-architecture)
- [Feature Set](#feature-set)
- [Use Cases](#use-cases)
- [Product Variants](#product-variants)
- [Technology Stack](#technology-stack)
- [Business Model](#business-model)
- [Community & Ecosystem](#community--ecosystem)
- [Roadmap & Future Direction](#roadmap--future-direction)

---

## Product Vision

**Excalidraw** is an open-source virtual whiteboard that enables anyone to create beautiful hand-drawn style diagrams, wireframes, and visual communications with the simplicity of sketching on paper, combined with the power of digital collaboration.

### Mission Statement
To democratize visual communication by providing a free, accessible, and delightful diagramming tool that feels as natural as drawing on a napkin, while being powerful enough for professional use.

### Core Principles
1. **Simplicity First** - Intuitive interface requiring zero learning curve
2. **Hand-Drawn Aesthetic** - Natural, friendly visual style that reduces formality
3. **Privacy-Focused** - Local-first, end-to-end encrypted collaboration
4. **Open Source** - Community-driven, transparent development
5. **Embeddable** - Designed to integrate seamlessly into other applications
6. **Accessible** - Works across devices, platforms, and contexts

---

## Target Audience

### Primary Users

1. **Software Engineers & Tech Teams**
   - System architecture diagrams
   - Technical design discussions
   - Whiteboarding in interviews
   - Documentation illustrations

2. **Product Managers & Designers**
   - Wireframing
   - User flow diagrams
   - Feature brainstorming
   - Roadmap visualization

3. **Educators & Students**
   - Teaching concepts visually
   - Collaborative learning
   - Study diagrams
   - Online tutoring

4. **Remote Teams**
   - Visual collaboration
   - Asynchronous communication
   - Meeting facilitation
   - Brainstorming sessions

5. **Content Creators**
   - Blog post illustrations
   - Technical tutorials
   - Social media graphics
   - Documentation

### Secondary Users

- Business analysts creating process flows
- Project managers visualizing timelines
- Consultants presenting concepts
- Researchers mapping ideas
- Anyone who needs to sketch ideas quickly

---

## Core Value Propositions

### 1. **Zero Friction Creation**
- No account required to start
- No installation needed (web-based)
- Instant drawing - open and go
- Minimal UI, maximum canvas

### 2. **Beautiful by Default**
- Hand-drawn aesthetic reduces intimidation
- Professional-looking output with minimal effort
- Automatic styling and alignment
- Consistent visual language

### 3. **Privacy-Respecting**
- Local-first - works offline
- End-to-end encryption for collaboration
- No data tracking or analytics (core app)
- Self-hostable

### 4. **Infinitely Embeddable**
- React component for easy integration
- Used by major platforms (Notion, Obsidian, VS Code)
- Extensive customization options
- Clean API for programmatic control

### 5. **Open Source & Free**
- MIT licensed
- Community-driven development
- Transparent roadmap
- No vendor lock-in

---

## Product Architecture

### High-Level Structure

```
┌─────────────────────────────────────────────────┐
│                 Excalidraw Ecosystem            │
├─────────────────────────────────────────────────┤
│                                                 │
│  ┌─────────────────┐      ┌─────────────────┐ │
│  │  excalidraw.com │      │   NPM Package   │ │
│  │   (Reference    │      │  @excalidraw/   │ │
│  │   Application)  │      │   excalidraw    │ │
│  └────────┬────────┘      └────────┬────────┘ │
│           │                        │          │
│           └────────────┬───────────┘          │
│                        │                      │
│           ┌────────────▼─────────────┐        │
│           │   Core Library Packages  │        │
│           │  - @excalidraw/element   │        │
│           │  - @excalidraw/math      │        │
│           │  - @excalidraw/common    │        │
│           │  - @excalidraw/utils     │        │
│           └──────────────────────────┘        │
│                                                │
│  ┌──────────────────────────────────────────┐ │
│  │         Integration Ecosystem            │ │
│  │  • VS Code Extension                     │ │
│  │  • Obsidian Plugin                       │ │
│  │  • Notion Integration                    │ │
│  │  • CodeSandbox                           │ │
│  │  • 100+ other applications               │ │
│  └──────────────────────────────────────────┘ │
└─────────────────────────────────────────────────┘
```

### Package Structure

**Monorepo Organization:**

1. **`packages/excalidraw/`** - Main React component library
   - Published as `@excalidraw/excalidraw` on npm
   - Core drawing and editing functionality
   - Customizable UI components
   - Public API for integration

2. **`packages/element/`** - Element manipulation logic
   - Create, transform, and render elements
   - Scene management
   - Selection and grouping

3. **`packages/math/`** - 2D geometry utilities
   - Point, vector, and angle calculations
   - Collision detection
   - Spatial algorithms

4. **`packages/common/`** - Shared utilities and types
   - Constants and configurations
   - Type definitions
   - Common utilities

5. **`packages/utils/`** - External utilities
   - Font management
   - Image processing
   - File handling

6. **`excalidraw-app/`** - Reference web application
   - Deployed at excalidraw.com
   - Real-time collaboration
   - Cloud storage integration
   - Additional features demo

---

## Feature Set

### Core Drawing Features

**Shape Tools:**
- Rectangle, Circle, Diamond
- Line, Arrow (with multiple styles)
- Text (with font selection)
- Free draw (with pressure sensitivity)
- Image embedding

**Editing Capabilities:**
- Multi-select and group editing
- Align and distribute
- Flip and rotate
- Resize and transform
- Z-index management (send to back/front)
- Element locking

**Styling Options:**
- Stroke color and width
- Fill color and style (solid, hachure, cross-hatch)
- Opacity control
- Stroke style (solid, dashed, dotted)
- Roughness adjustment
- Corner rounding

**Canvas Operations:**
- Infinite canvas with pan and zoom
- Grid mode with snapping
- Zen mode (distraction-free)
- Dark/light theme
- Hand tool for navigation

**Advanced Features:**
- Arrow binding (connect to shapes)
- Labeled arrows
- Element linking (hyperlinks)
- Frames (artboard-like containers)
- Libraries (reusable component sets)
- Shape libraries from community

### Productivity Features

**Data Management:**
- Auto-save to browser storage
- Export to JSON (.excalidraw format)
- Export to PNG (with scale options)
- Export to SVG (editable)
- Export to clipboard (multiple formats)
- Import images and existing drawings

**Collaboration (excalidraw.com):**
- Real-time multiplayer editing
- End-to-end encryption
- Live cursors and presence
- Share via link (view-only or editable)
- Laser pointer for presentations
- Conflict-free concurrent editing

**Keyboard & Shortcuts:**
- Comprehensive keyboard shortcuts
- Command palette (⌘+K)
- Quick shape insertion
- Modifier key combinations
- Vim-like navigation (optional)

**Accessibility:**
- Keyboard-only operation
- Screen reader support
- High contrast mode
- Customizable font sizes
- ARIA labels

**Internationalization:**
- 50+ languages supported
- Community-contributed translations
- Dynamic locale loading
- RTL language support

---

## Use Cases

### 1. Software Development

**Architecture Diagrams:**
```
Engineers use Excalidraw to sketch:
• System architecture
• Database schemas
• API designs
• Deployment diagrams
• Microservices topology
```

**Advantages:**
- Quick iteration on designs
- Collaborative refinement in meetings
- Easy to export for documentation
- Version control friendly (JSON format)

### 2. Product Design & UX

**Wireframing:**
```
Designers create:
• Low-fidelity wireframes
• User flows
• Information architecture
• Feature brainstorms
• Design system diagrams
```

**Advantages:**
- Low-fidelity prevents premature polish
- Stakeholders focus on structure, not aesthetics
- Rapid iteration
- Easy sharing and feedback

### 3. Education & Training

**Teaching Aid:**
```
Educators use it for:
• Explaining concepts visually
• Student collaboration
• Interactive lessons
• Homework assignments
• Test diagrams
```

**Advantages:**
- Familiar sketch-like interface
- Real-time collaboration for group work
- Free for all students
- Works on any device

### 4. Documentation

**Technical Writing:**
```
Writers create:
• Tutorial illustrations
• Concept diagrams
• Process flows
• Comparison charts
• Architecture overviews
```

**Advantages:**
- Embedded in Notion, Obsidian, VS Code
- Easy to update
- Consistent style
- Exportable to multiple formats

### 5. Meeting & Collaboration

**Whiteboarding:**
```
Teams use it for:
• Brainstorming sessions
• Problem-solving
• Decision mapping
• Retrospectives
• Workshop facilitation
```

**Advantages:**
- Everyone can contribute simultaneously
- Saves automatically
- Shareable link for async review
- No app installation required

---

## Product Variants

### 1. Excalidraw.com (Free Web App)

**Features:**
- Full drawing capabilities
- Real-time collaboration
- End-to-end encryption
- PWA support (offline mode)
- Local-first storage
- Shareable links

**Target:** Individual users and small teams

**Monetization:** Free with optional Excalidraw+ upgrade

---

### 2. @excalidraw/excalidraw (NPM Package)

**Features:**
- React component library
- Customizable UI
- Programmatic API
- Event hooks
- Theming support
- Extensive configuration

**Target:** Developers integrating into their apps

**Monetization:** Free (MIT license)

**Example Integrations:**
- Notion (in-app diagrams)
- Obsidian (note-taking plugin)
- VS Code (extension)
- CodeSandbox (collaborative editor)
- Google Cloud Architecture Center

---

### 3. Excalidraw+ (Premium Service)

**Additional Features:**
- Cloud storage
- Version history
- Team workspaces
- Advanced export options
- Priority support
- Custom domains

**Target:** Power users and teams

**Monetization:** Subscription-based

---

### 4. Self-Hosted Deployment

**Use Case:**
- Enterprise teams requiring on-premise
- Custom infrastructure needs
- Complete data control
- Compliance requirements

**Delivery:**
- Docker image
- Source code (MIT license)
- Community support

---

## Technology Stack

### Frontend

**Core Framework:**
- React 19.0 - UI library
- TypeScript - Type safety
- Jotai - State management

**Drawing & Rendering:**
- Canvas 2D API - Primary rendering
- Rough.js - Hand-drawn aesthetic
- perfect-freehand - Smooth drawing strokes
- SVG - Vector export

**Build Tools:**
- Vite - Development and bundling
- esbuild - Fast compilation
- Yarn Workspaces - Monorepo management

**Testing:**
- Vitest - Unit/integration testing
- Testing Library - Component testing
- Canvas mocks - Drawing tests

### Backend (excalidraw.com)

**Infrastructure:**
- Vercel - Hosting and deployment
- Firebase - Authentication and storage
- Socket.io - Real-time communication

**Services:**
- Sentry - Error tracking
- Crowdin - Translation management
- DigitalOcean Spaces - CDN for fonts

---

## Business Model

### Open Source Core Strategy

**Free Tier (excalidraw.com):**
- Unlimited drawings
- Full feature set
- Real-time collaboration
- No account required
- Ad-free experience

**Revenue Streams:**

1. **Excalidraw+ Subscriptions**
   - Cloud storage
   - Team features
   - Advanced exports
   - Version history

2. **Enterprise Support**
   - Self-hosted consulting
   - Custom features
   - SLA support

3. **Sponsorships**
   - Open Collective
   - Corporate sponsors
   - GitHub Sponsors

4. **Ecosystem Value**
   - Increased adoption drives Excalidraw+ conversions
   - NPM package integrations drive brand awareness
   - Community contributions reduce development costs

---

## Community & Ecosystem

### Open Source Community

**Contributors:**
- 400+ GitHub contributors
- Active Discord community (20k+ members)
- Regular community calls
- Transparent roadmap

**Contribution Areas:**
- Core features
- Bug fixes
- Translations (50+ languages)
- Documentation
- Shape libraries
- Integrations

### Integration Ecosystem

**Major Integrations:**
- **Notion** - Embedded diagrams in documents
- **Obsidian** - Knowledge base plugin (500k+ downloads)
- **VS Code** - Code editor extension
- **CodeSandbox** - Collaborative coding
- **Replit** - Online IDE
- **Meta** - Internal tools
- **Google Cloud** - Architecture diagrams

**Integration Types:**
1. Full embedding (NPM package)
2. Export/import support (.excalidraw format)
3. Deep links to excalidraw.com
4. API integrations

### Shape Libraries

**Community Libraries:**
- AWS architecture icons
- GCP components
- Azure resources
- Kubernetes diagrams
- UI/UX components
- Flow chart shapes
- Mind map templates

---

## Roadmap & Future Direction

### Current Focus

**Performance & Scale:**
- Large diagram optimization
- Better mobile experience
- Reduced bundle size
- Faster collaboration sync

**Collaboration Enhancements:**
- Comments and annotations
- Mention notifications
- Improved presence indicators
- Follow mode

**AI-Powered Features:**
- Text-to-diagram generation
- Diagram-to-code conversion
- Smart layout suggestions
- Auto-formatting

### Medium Term (6-12 months)

**Plugin System:**
- Official plugin API
- Community plugin marketplace
- Third-party integrations
- Custom shape creators

**Advanced Editing:**
- Boolean operations
- Path editing
- Advanced text formatting
- Gradient fills

**Team Features:**
- Templates and standards
- Shared libraries
- Team analytics
- Admin controls

### Long Term Vision

**Platform Evolution:**
- Native desktop apps
- Offline-first mobile apps
- Real-time presentation mode
- Video diagram recording

**Ecosystem Growth:**
- Expanded integration marketplace
- Educational content platform
- Certified consultants program
- Enterprise feature set

**Technical Infrastructure:**
- Edge computing for faster collaboration
- Improved conflict resolution
- Better versioning system
- Advanced caching strategies

---

## Success Metrics

### Product Metrics

**Adoption:**
- NPM downloads: ~1M+/month
- Weekly active users on excalidraw.com
- GitHub stars: 90k+
- Integration count: 100+

**Engagement:**
- Average session duration
- Drawings created per user
- Collaboration sessions
- Return user rate

**Quality:**
- Bug resolution time
- Performance benchmarks
- User satisfaction (NPS)
- Community health metrics

### Business Metrics

**Growth:**
- Excalidraw+ conversion rate
- Monthly recurring revenue (MRR)
- Enterprise deals closed
- Sponsorship funding

**Community:**
- Contributor activity
- Translation coverage
- Discord engagement
- Community library additions

---

## Competitive Landscape

### Direct Competitors

**Paid Tools:**
- Figma/FigJam - More design-focused, collaborative
- Miro - Enterprise whiteboarding
- Lucidchart - Professional diagramming
- Draw.io/diagrams.net - Free but less modern

**Excalidraw Advantages:**
- Completely free core product
- Open source and self-hostable
- Lightweight and fast
- Hand-drawn aesthetic (unique)
- Easy embedding

**Excalidraw Disadvantages:**
- Fewer templates
- Less structured diagramming
- Simpler feature set
- Smaller team

### Strategic Positioning

Excalidraw occupies a unique niche:
- **More casual than** enterprise tools (Lucidchart, Visio)
- **More polished than** basic tools (Paint, simple sketching)
- **More embeddable than** standalone apps (Miro, FigJam)
- **More private than** cloud-dependent tools

**Target Market:** Developers, tech teams, and creators who value simplicity, speed, and privacy over enterprise features.

---

## Summary

Excalidraw has established itself as the leading open-source diagramming tool by focusing on:

1. **Simplicity** - Zero learning curve, instant productivity
2. **Beauty** - Professional hand-drawn aesthetic
3. **Privacy** - Local-first, encrypted collaboration
4. **Openness** - MIT license, community-driven
5. **Embeddability** - Powers 100+ integrations

The project successfully balances being a free public good with sustainable business model through Excalidraw+, while maintaining a thriving open-source community and ecosystem of integrations.

**Future success depends on:**
- Maintaining simplicity while adding power
- Growing the integration ecosystem
- Scaling collaboration infrastructure
- Building sustainable revenue streams
- Nurturing the contributor community

---

*Last Updated: 2025-10-22*
*Document Owner: Product Management Team*
*Version: 1.0*
