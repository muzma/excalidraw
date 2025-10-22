import { Sidebar } from "@excalidraw/excalidraw";
import { useState, useMemo } from "react";
import { iconLibraryData, type IconGroup } from "./IconLibraryData";
import "./IconLibrarySidebar.scss";

interface IconLibrarySidebarProps {
  docked: boolean;
  onDock: (docked: boolean) => void;
}

/**
 * IconLibrarySidebar Component
 *
 * A custom sidebar that displays icons organized by groups in tabs.
 * Built using the Excalidraw Sidebar compound component pattern.
 *
 * Features:
 * - Tabs for each icon group
 * - Search functionality within each group
 * - Click to copy or insert icons
 * - Responsive grid layout
 * - Easy to replace with Eraser.io icons by updating IconLibraryData.tsx
 */
export const IconLibrarySidebar = ({
  docked,
  onDock,
}: IconLibrarySidebarProps) => {
  const [searchTerm, setSearchTerm] = useState("");

  // Filter icons based on search term
  const filteredGroups = useMemo(() => {
    if (!searchTerm) {
      return iconLibraryData;
    }

    const term = searchTerm.toLowerCase();
    return iconLibraryData
      .map((group) => ({
        ...group,
        icons: group.icons.filter(
          (icon) =>
            icon.name.toLowerCase().includes(term) ||
            icon.keywords?.some((keyword) => keyword.toLowerCase().includes(term)),
        ),
      }))
      .filter((group) => group.icons.length > 0);
  }, [searchTerm]);

  const handleIconClick = (iconId: string, iconName: string) => {
    // For now, just copy the icon ID to clipboard
    // You can extend this to insert the icon into the canvas
    navigator.clipboard.writeText(iconId);
    console.log(`Icon clicked: ${iconName} (${iconId})`);
    // TODO: Implement icon insertion into canvas
  };

  const renderIconGrid = (group: IconGroup) => (
    <div className="icon-library-group">
      <div className="icon-library-grid">
        {group.icons.map((icon) => (
          <button
            key={icon.id}
            className="icon-library-item"
            onClick={() => handleIconClick(icon.id, icon.name)}
            title={icon.name}
            aria-label={icon.name}
          >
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
            <span className="icon-library-name">{icon.name}</span>
          </button>
        ))}
      </div>
    </div>
  );

  return (
    <Sidebar name="icon-library" docked={docked} onDock={onDock}>
      <Sidebar.Header>
        <h2 className="icon-library-title">Icon Library</h2>
      </Sidebar.Header>

      <div className="icon-library-search">
        <input
          type="text"
          placeholder="Search icons..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="icon-library-search-input"
        />
      </div>

      <Sidebar.Tabs>
        {filteredGroups.map((group) => (
          <Sidebar.Tab key={group.id} tab={group.id}>
            <div className="icon-library-content">
              {renderIconGrid(group)}
            </div>
          </Sidebar.Tab>
        ))}

        <Sidebar.TabTriggers>
          {filteredGroups.map((group) => (
            <Sidebar.TabTrigger key={group.id} tab={group.id}>
              {group.name}
            </Sidebar.TabTrigger>
          ))}
        </Sidebar.TabTriggers>
      </Sidebar.Tabs>
    </Sidebar>
  );
};
