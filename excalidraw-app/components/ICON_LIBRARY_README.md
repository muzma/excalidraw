# Icon Library Sidebar

This custom sidebar displays icons organized by groups in tabs, making it easy to browse and use icons in Excalidraw.

## Overview

The Icon Library Sidebar consists of three main files:

1. **IconLibraryData.tsx** - Contains the icon data structure with groups and icons
2. **IconLibrarySidebar.tsx** - The main sidebar component with tabs and search
3. **IconLibrarySidebar.scss** - Styling for the sidebar

## Features

- **Tabbed Interface**: Icons organized into groups (UI Elements, Shapes, Arrows, etc.)
- **Search Functionality**: Search across all icons by name or keywords
- **Responsive Grid**: Icons displayed in a responsive grid layout
- **Click to Use**: Click an icon to copy its ID (extensible for canvas insertion)
- **Dockable**: Sidebar can be docked or floating
- **Dark Mode Support**: Works with Excalidraw's theme system

## How to Replace with Eraser.io Icons

### Step 1: Export Eraser.io Icon Data

1. Visit https://docs.eraser.io/docs/icons
2. Extract the icon data including:
   - Icon groups/categories
   - Icon names
   - SVG paths or icon data
   - Keywords for search

### Step 2: Update IconLibraryData.tsx

Replace the sample data in `IconLibraryData.tsx` with your Eraser.io icons:

```typescript
export const iconLibraryData: IconGroup[] = [
  {
    id: "eraser-group-1",
    name: "Group Name from Eraser.io",
    icons: [
      {
        id: "unique-icon-id",
        name: "Icon Name",
        svg: "SVG path data from Eraser.io",
        keywords: ["keyword1", "keyword2"],
      },
      // ... more icons
    ],
  },
  // ... more groups
];
```

### Step 3: Adjust SVG Rendering (if needed)

If Eraser.io icons use a different SVG structure, update the rendering in `IconLibrarySidebar.tsx`:

```tsx
// Current implementation (line ~70)
<svg
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  strokeWidth="2"
  strokeLinecap="round"
  strokeLinejoin="round"
  className="icon-library-svg"
>
  <path d={icon.svg} />
</svg>

// Adjust viewBox, fill, stroke, etc. based on Eraser.io icon format
```

### Step 4: Implement Icon Insertion (Optional)

Currently, clicking an icon copies its ID to the clipboard. To insert icons into the canvas:

1. Update the `handleIconClick` function in `IconLibrarySidebar.tsx`
2. Use the Excalidraw API to insert the icon as an element
3. You may need to convert SVG paths to Excalidraw elements

Example:

```typescript
const handleIconClick = (iconId: string, iconName: string, iconSvg: string) => {
  // Get Excalidraw API instance
  const api = excalidrawAPI;

  // Convert SVG to Excalidraw element
  const element = convertSvgToExcalidrawElement(iconSvg);

  // Add to canvas
  api.addElements([element]);
};
```

## Usage

The sidebar is integrated into the main Excalidraw app:

1. Look for the "Icon Library" button in the footer
2. Click to open the sidebar
3. Browse tabs to see different icon groups
4. Use the search box to filter icons
5. Click an icon to use it (currently copies ID)

## Customization

### Adding More Icon Groups

Add new groups to the `iconLibraryData` array in `IconLibraryData.tsx`:

```typescript
{
  id: "new-group",
  name: "New Group",
  icons: [
    // ... icon objects
  ],
}
```

### Styling

Modify `IconLibrarySidebar.scss` to customize:
- Grid layout (columns, gaps)
- Icon sizes
- Colors and borders
- Hover effects
- Responsive breakpoints

### Search Behavior

The search filters icons by:
- Icon name (case-insensitive)
- Keywords (case-insensitive)

Add more keywords to icons in `IconLibraryData.tsx` for better searchability.

## Integration with App.tsx

The sidebar is integrated in three places:

1. **Import**: Import the component
   ```tsx
   import { IconLibrarySidebar } from "./components/IconLibrarySidebar";
   ```

2. **State**: Manage docked state
   ```tsx
   const [iconLibraryDocked, setIconLibraryDocked] = useState(false);
   ```

3. **Render**: Add inside the Excalidraw component
   ```tsx
   <IconLibrarySidebar
     docked={iconLibraryDocked}
     onDock={setIconLibraryDocked}
   />

   <Footer>
     <Sidebar.Trigger name="icon-library" tab="ui-elements">
       Icon Library
     </Sidebar.Trigger>
   </Footer>
   ```

## Future Enhancements

- [ ] Direct icon insertion into canvas
- [ ] Icon preview on hover
- [ ] Favorites/recent icons
- [ ] Custom icon upload
- [ ] Icon color customization
- [ ] Drag and drop support
- [ ] Keyboard shortcuts
- [ ] Multi-select for batch operations
