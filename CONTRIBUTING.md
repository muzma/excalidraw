# Contributing to Excalidraw

Thank you for your interest in contributing to Excalidraw! We welcome contributions from the community and are grateful for your support.

## Table of Contents
- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [Ways to Contribute](#ways-to-contribute)
- [Development Setup](#development-setup)
- [Contribution Workflow](#contribution-workflow)
- [Pull Request Guidelines](#pull-request-guidelines)
- [Code Style](#code-style)
- [Testing](#testing)
- [Translation](#translation)
- [Getting Help](#getting-help)
- [Recognition](#recognition)

---

## Code of Conduct

By participating in this project, you agree to abide by our Code of Conduct. We are committed to providing a welcoming and inclusive environment for everyone.

**Expected Behavior:**
- Be respectful and considerate
- Welcome newcomers
- Accept constructive criticism
- Focus on what's best for the community
- Show empathy towards others

**Unacceptable Behavior:**
- Harassment or discrimination
- Trolling or inflammatory comments
- Publishing others' private information
- Other unethical or unprofessional conduct

**Reporting:** If you experience or witness unacceptable behavior, please contact the maintainers through Discord or email.

---

## Getting Started

### Before You Start

1. **Check existing work:**
   - Search [open issues](https://github.com/excalidraw/excalidraw/issues)
   - Check [pull requests](https://github.com/excalidraw/excalidraw/pulls)
   - Review [discussions](https://github.com/excalidraw/excalidraw/discussions)

2. **Read the documentation:**
   - [README.md](./README.md) - Project overview
   - [PROJECT.md](./PROJECT.md) - Product documentation
   - [ARCHITECTURE.md](./ARCHITECTURE.md) - Technical architecture
   - [DEVELOPMENT.md](./DEVELOPMENT.md) - Development guide
   - [Online docs](https://docs.excalidraw.com) - Comprehensive guides

3. **Join the community:**
   - [Discord](https://discord.gg/UexuTaE) - Chat with maintainers and contributors
   - [Discussions](https://github.com/excalidraw/excalidraw/discussions) - Design discussions

### First-Time Contributors

**Looking for your first contribution?** Check out issues labeled:
- [`good first issue`](https://github.com/excalidraw/excalidraw/labels/good%20first%20issue) - Beginner-friendly tasks
- [`help wanted`](https://github.com/excalidraw/excalidraw/labels/help%20wanted) - Tasks where we need help
- [`documentation`](https://github.com/excalidraw/excalidraw/labels/documentation) - Docs improvements

**Example first contributions:**
- Fix typos in documentation
- Improve error messages
- Add missing tests
- Enhance comments in code
- Small bug fixes

---

## Ways to Contribute

### 1. Report Bugs

**Found a bug?** [Create an issue](https://github.com/excalidraw/excalidraw/issues/new) with:

- **Clear title** - Descriptive summary of the issue
- **Steps to reproduce** - Exact steps to trigger the bug
- **Expected behavior** - What should happen
- **Actual behavior** - What actually happens
- **Environment** - Browser, OS, version
- **Screenshots/Videos** - If applicable
- **Additional context** - Any other relevant information

**Template:**
```markdown
**Describe the bug**
A clear description of what the bug is.

**To Reproduce**
1. Go to '...'
2. Click on '...'
3. See error

**Expected behavior**
What you expected to happen.

**Screenshots**
If applicable, add screenshots.

**Environment**
- Browser: [e.g., Chrome 120]
- OS: [e.g., macOS 14]
- Excalidraw version: [e.g., 0.18.0]
```

### 2. Suggest Features

**Have an idea?** [Start a discussion](https://github.com/excalidraw/excalidraw/discussions/new?category=ideas) or create an issue:

- **Use case** - Why is this needed?
- **Proposed solution** - How should it work?
- **Alternatives** - Other approaches considered
- **Examples** - Similar features in other tools

**Note:** Discuss large features before implementation to ensure alignment with project goals.

### 3. Contribute Code

**Ready to code?** See [Contribution Workflow](#contribution-workflow) below.

**Areas to contribute:**
- New features
- Bug fixes
- Performance improvements
- Refactoring
- Test coverage
- TypeScript improvements

### 4. Improve Documentation

**Documentation needs:**
- Fix typos and grammar
- Add examples
- Clarify confusing sections
- Add missing information
- Improve API docs
- Write tutorials

**Where to contribute:**
- In-repo docs: `README.md`, `DEVELOPMENT.md`, etc.
- Online docs: [excalidraw/excalidraw-docs](https://github.com/excalidraw/excalidraw-docs)
- Code comments
- JSDoc annotations

### 5. Translate

Help make Excalidraw accessible worldwide!

**Translation workflow:**
1. Visit [Crowdin project](https://crowdin.com/project/excalidraw)
2. Select your language
3. Translate strings
4. Submit for review

**Guidelines:**
- Keep translations concise
- Maintain technical terminology
- Consider context
- Test translations in UI

See [Translation Guide](#translation) below for details.

### 6. Help Others

**Support the community:**
- Answer questions on [Discord](https://discord.gg/UexuTaE)
- Help in [Discussions](https://github.com/excalidraw/excalidraw/discussions)
- Review pull requests
- Write blog posts/tutorials
- Create video tutorials

---

## Development Setup

### Prerequisites

- **Node.js** 18.x - 22.x
- **Yarn** 1.22.22+
- **Git** 2.x+

### Installation

```bash
# 1. Fork the repository on GitHub

# 2. Clone your fork
git clone https://github.com/YOUR_USERNAME/excalidraw.git
cd excalidraw

# 3. Add upstream remote
git remote add upstream https://github.com/excalidraw/excalidraw.git

# 4. Install dependencies
yarn install

# 5. Start development server
yarn start

# 6. Open http://localhost:3000
```

### Verify Setup

```bash
# Run tests
yarn test:app

# Type checking
yarn test:typecheck

# Linting
yarn test:code

# Formatting
yarn test:other
```

All checks should pass ✅

For detailed setup instructions, see [DEVELOPMENT.md](./DEVELOPMENT.md).

---

## Contribution Workflow

### 1. Create an Issue (Optional)

For significant changes, create or find an issue first:
- Describe what you plan to do
- Get feedback from maintainers
- Ensure alignment with project goals

### 2. Fork and Branch

```bash
# Update your fork
git fetch upstream
git checkout master
git merge upstream/master

# Create feature branch
git checkout -b feature/your-feature-name

# Or for bug fixes
git checkout -b fix/issue-description
```

**Branch naming:**
- `feature/` - New features
- `fix/` - Bug fixes
- `docs/` - Documentation
- `refactor/` - Code refactoring
- `test/` - Test improvements
- `chore/` - Maintenance tasks

### 3. Make Changes

**Best practices:**
- Keep changes focused
- Write clear code
- Add/update tests
- Update documentation
- Follow code style

**Commit often:**
```bash
git add .
git commit -m "feat: add feature description"
```

**Commit message format:**
```
<type>(<scope>): <subject>

<body>

<footer>
```

**Types:**
- `feat` - New feature
- `fix` - Bug fix
- `docs` - Documentation
- `style` - Formatting
- `refactor` - Code restructuring
- `test` - Tests
- `chore` - Maintenance

**Examples:**
```
feat(shapes): add hexagon shape tool

Implements hexagon drawing with customizable sides.
Closes #1234

fix(canvas): prevent memory leak in renderer

Fixes issue where canvas contexts weren't properly cleaned up.

docs(api): document ExcalidrawAPI.updateScene method

refactor(elements): extract common transformation logic
```

### 4. Test Your Changes

**Run all checks:**
```bash
# Type checking
yarn test:typecheck

# Tests
yarn test:app

# Linting and formatting
yarn fix
```

**Manual testing:**
- Test in multiple browsers
- Test different screen sizes
- Test keyboard navigation
- Test edge cases

### 5. Keep Your Branch Updated

```bash
# Fetch latest changes
git fetch upstream

# Merge main branch
git merge upstream/master

# Or rebase (creates cleaner history)
git rebase upstream/master

# Resolve conflicts if any
```

### 6. Push Your Changes

```bash
git push origin feature/your-feature-name
```

### 7. Create Pull Request

1. Go to your fork on GitHub
2. Click "Compare & pull request"
3. Fill out the PR template:
   - Clear title
   - Description of changes
   - Link related issues
   - Add screenshots for UI changes
   - List breaking changes

**PR Title Format:**
```
<type>(<scope>): <description>
```

**PR Description Template:**
```markdown
## Summary
Brief description of changes.

## Related Issues
Closes #123

## Changes
- Change 1
- Change 2
- Change 3

## Screenshots (if applicable)
[Add before/after screenshots]

## Breaking Changes
[List any breaking changes]

## Testing
- [ ] Tested locally
- [ ] Added/updated tests
- [ ] All tests pass
- [ ] Tested in multiple browsers

## Checklist
- [ ] Code follows style guidelines
- [ ] Documentation updated
- [ ] No console errors
- [ ] Accessibility maintained
```

### 8. Review Process

**What to expect:**
- Maintainers review within a few days
- CI checks must pass
- Address feedback promptly
- Be open to suggestions

**Responding to feedback:**
- Make requested changes
- Push updates to your branch
- Comment when ready for re-review
- Don't force-push after review (makes it hard to see changes)

### 9. After Merge

```bash
# Update your local master
git checkout master
git pull upstream master

# Delete feature branch
git branch -d feature/your-feature-name
git push origin --delete feature/your-feature-name
```

**Celebrate!** 🎉 You've contributed to Excalidraw!

---

## Pull Request Guidelines

### PR Checklist

Before submitting, ensure:

- [ ] **Code quality**
  - [ ] Follows TypeScript best practices
  - [ ] No linting errors (`yarn test:code`)
  - [ ] Properly formatted (`yarn test:other`)
  - [ ] Type-safe (`yarn test:typecheck`)

- [ ] **Testing**
  - [ ] Tests added for new features
  - [ ] Tests updated for changes
  - [ ] All tests pass (`yarn test:app`)
  - [ ] Tested manually in browser

- [ ] **Documentation**
  - [ ] Code comments added where needed
  - [ ] JSDoc for public APIs
  - [ ] README updated if needed
  - [ ] CHANGELOG updated for breaking changes

- [ ] **Commit hygiene**
  - [ ] Commits follow convention
  - [ ] Commit messages are clear
  - [ ] No merge commits (rebase instead)
  - [ ] No unrelated changes

- [ ] **PR description**
  - [ ] Clear title
  - [ ] Summary of changes
  - [ ] Related issues linked
  - [ ] Screenshots for UI changes
  - [ ] Breaking changes noted

### Review Criteria

Maintainers evaluate:

1. **Alignment** - Fits project goals and roadmap
2. **Quality** - Well-written, tested code
3. **Impact** - Benefits outweigh complexity
4. **Compatibility** - Doesn't break existing functionality
5. **Performance** - Doesn't degrade performance
6. **Accessibility** - Maintains accessibility standards
7. **Security** - No security vulnerabilities

### Common Rejection Reasons

PRs may be rejected if:
- Doesn't align with project direction
- Insufficient testing
- Breaking changes without discussion
- Too large/complex (break into smaller PRs)
- Doesn't follow code style
- Incomplete implementation
- Security concerns

**If rejected:**
- Don't be discouraged!
- Ask for feedback
- Discuss alternative approaches
- Break into smaller changes

---

## Code Style

### TypeScript

**Type annotations:**
```typescript
// ✅ Good
function createElement(type: string): ExcalidrawElement { ... }

// ❌ Avoid
function createElement(type): any { ... }
```

**Strict types:**
```typescript
// ✅ Good
interface Props {
  readonly elements: readonly ExcalidrawElement[];
}

// ❌ Avoid
interface Props {
  elements: any;
}
```

**Enums vs Union Types:**
```typescript
// ✅ Preferred - Union types
type ToolType = "rectangle" | "ellipse" | "arrow";

// ❌ Avoid - String enums (unless needed)
enum ToolType { Rectangle = "rectangle" }
```

### React

**Functional components:**
```typescript
// ✅ Good
const Component: React.FC<Props> = ({ prop }) => {
  return <div>{prop}</div>;
};

// ❌ Avoid class components
class Component extends React.Component { ... }
```

**Hooks order:**
```typescript
function Component() {
  // 1. State hooks
  const [state, setState] = useState();

  // 2. Context hooks
  const value = useContext(MyContext);

  // 3. Refs
  const ref = useRef();

  // 4. Effects
  useEffect(() => { ... }, []);

  // 5. Event handlers
  const handleClick = () => { ... };

  // 6. Render
  return <div />;
}
```

### Formatting

**Automated formatting:**
```bash
yarn fix  # Auto-fixes formatting and linting
```

**Configuration:**
- Prettier - `.prettierrc`
- ESLint - `.eslintrc.js`

**Settings:**
- 2 spaces indentation
- No semicolons
- Single quotes for strings
- Trailing commas

### Naming Conventions

**Files:**
- Components: `PascalCase.tsx`
- Utilities: `camelCase.ts`
- Tests: `*.test.tsx` or `*.test.ts`

**Variables:**
- Constants: `UPPER_SNAKE_CASE`
- Functions: `camelCase`
- Components: `PascalCase`
- Types/Interfaces: `PascalCase`

**Examples:**
```typescript
const DEFAULT_FONT_SIZE = 20;
const fontSize = 16;
function calculateDistance() { ... }
const ColorPicker: React.FC = () => { ... };
type ExcalidrawElement = { ... };
```

---

## Testing

### Test Requirements

**New features:**
- Must include tests
- Cover happy path
- Cover edge cases
- Test error conditions

**Bug fixes:**
- Add regression test
- Ensure test fails before fix
- Ensure test passes after fix

### Writing Tests

**Unit tests:**
```typescript
import { describe, it, expect } from 'vitest';

describe('myFunction', () => {
  it('handles normal input', () => {
    expect(myFunction(input)).toBe(expected);
  });

  it('handles edge cases', () => {
    expect(myFunction(null)).toBe(null);
  });
});
```

**Component tests:**
```typescript
import { render, screen, fireEvent } from '@testing-library/react';

it('renders component', () => {
  render(<MyComponent prop="value" />);
  expect(screen.getByText('value')).toBeInTheDocument();
});

it('handles clicks', () => {
  const onClick = vi.fn();
  render(<MyComponent onClick={onClick} />);
  fireEvent.click(screen.getByRole('button'));
  expect(onClick).toHaveBeenCalled();
});
```

### Running Tests

```bash
# All tests
yarn test:app

# Watch mode
yarn test:app --watch

# Specific file
yarn test:app MyComponent.test

# Update snapshots
yarn test:update

# Coverage
yarn test:coverage
```

For detailed testing guide, see [DEVELOPMENT.md](./DEVELOPMENT.md#testing).

---

## Translation

### Getting Started

1. **Sign up** on [Crowdin](https://crowdin.com/project/excalidraw)
2. **Select language** to translate
3. **Start translating** strings
4. **Submit** for review

### Translation Guidelines

**1. Context is key:**
- Preview how text appears in UI
- Consider surrounding elements
- Ask if unclear

**2. Be concise:**
- Match original length roughly
- UI space is limited
- Avoid verbosity

**3. Maintain terminology:**
- Use consistent terms
- Keep technical terms
- Follow glossary

**4. Natural language:**
- Sound native, not translated
- Use common expressions
- Avoid literal translations

**5. Punctuation:**
- Follow language conventions
- Maintain formatting (`{}` placeholders)
- Keep special characters

### Translation Examples

**Good:**
```
EN: "Draw shapes on canvas"
ES: "Dibuja formas en el lienzo"
(Natural, concise)

EN: "Undo"
FR: "Annuler"
(Short, standard term)
```

**Bad:**
```
EN: "Draw shapes on canvas"
ES: "Haga el dibujo de formas geométricas sobre la superficie de dibujo"
(Too verbose)

EN: "Undo"
FR: "Faire revenir en arrière"
(Too literal, not standard)
```

### Adding New Language

1. Request language on Crowdin
2. Gather translators
3. Complete at least 80% of strings
4. Request review from native speakers
5. Maintainers will add to app

### Locale Files

Located in: `packages/excalidraw/locales/`

**Format:**
```json
{
  "labels": {
    "rectangle": "Rectangle",
    "circle": "Circle"
  },
  "buttons": {
    "undo": "Undo",
    "redo": "Redo"
  }
}
```

**Usage in code:**
```typescript
import { t } from "../i18n";

<button>{t("buttons.undo")}</button>
```

---

## Getting Help

### Resources

**Documentation:**
- [Project Docs](./PROJECT.md) - Product overview
- [Architecture](./ARCHITECTURE.md) - Technical design
- [Development Guide](./DEVELOPMENT.md) - Setup and workflow
- [Online Docs](https://docs.excalidraw.com) - Comprehensive guides

**Community:**
- [Discord](https://discord.gg/UexuTaE) - Real-time chat
- [Discussions](https://github.com/excalidraw/excalidraw/discussions) - Q&A and ideas
- [Issues](https://github.com/excalidraw/excalidraw/issues) - Bug reports

**Code:**
- [Examples](./examples/) - Integration examples
- [Tests](./packages/excalidraw/__tests__/) - Test examples
- [Source Code](./packages/) - Reference implementation

### Asking Questions

**Good questions include:**
- What you're trying to do
- What you've tried
- Error messages
- Relevant code snippets
- Environment details

**Example:**
```
I'm trying to add a custom shape tool.

I created an action in actions/actionMyShape.tsx
and registered it in actions/register.tsx, but
the button doesn't appear in the toolbar.

I'm following the pattern from actionRectangle.tsx.
Any ideas what I'm missing?

Environment: Node 20, Yarn 1.22.22, macOS
```

### Debugging Help

If stuck:
1. Check browser console for errors
2. Enable debug mode: `window.__EXCALIDRAW_DEBUG__ = true`
3. Check React DevTools
4. Add console.logs
5. Ask on Discord with details

---

## Recognition

### Contributors

All contributors are recognized in:
- GitHub contributor list
- Release notes (for significant contributions)
- [Open Collective](https://opencollective.com/excalidraw)

### Levels of Contribution

**Casual Contributors:**
- One-time contributions
- Bug fixes
- Documentation improvements
- Translations

**Regular Contributors:**
- Multiple contributions
- Active in discussions
- Help review PRs
- Mentor new contributors

**Core Contributors:**
- Significant impact
- Regular participation
- Trusted reviewers
- May receive maintainer status

### Hall of Fame

Special thanks to:
- Top contributors
- Regular reviewers
- Translation coordinators
- Community moderators
- Financial sponsors

View all contributors on [GitHub](https://github.com/excalidraw/excalidraw/graphs/contributors).

---

## Additional Resources

### Related Repositories

- [excalidraw/excalidraw](https://github.com/excalidraw/excalidraw) - Main repo
- [excalidraw/excalidraw-docs](https://github.com/excalidraw/excalidraw-docs) - Documentation
- [excalidraw/excalidraw-libraries](https://github.com/excalidraw/excalidraw-libraries) - Shape libraries

### Integrations

Build with Excalidraw:
- VS Code extension
- Obsidian plugin
- Browser extensions
- Custom integrations

See [npm package docs](https://docs.excalidraw.com/docs/@excalidraw/excalidraw/installation).

### Staying Updated

- ⭐ Star the repo
- 👁️ Watch for releases
- 🐦 Follow [@excalidraw](https://twitter.com/excalidraw)
- 📧 Subscribe to [discussions](https://github.com/excalidraw/excalidraw/discussions)

---

## License

By contributing to Excalidraw, you agree that your contributions will be licensed under the [MIT License](./LICENSE).

---

## Thank You!

Thank you for considering contributing to Excalidraw! Every contribution, no matter how small, helps make Excalidraw better for everyone.

**Questions?** Reach out on [Discord](https://discord.gg/UexuTaE) or [Discussions](https://github.com/excalidraw/excalidraw/discussions).

**Ready to contribute?** Check out [good first issues](https://github.com/excalidraw/excalidraw/labels/good%20first%20issue) to get started!

---

*Last Updated: 2025-10-22*
*Version: 1.0*
