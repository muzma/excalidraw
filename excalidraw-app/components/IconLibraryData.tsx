/**
 * Icon Library Data Structure
 *
 * This file contains the icon data organized by groups.
 * Icons use SVG paths and can be easily replaced with Eraser.io icons later.
 *
 * To add Eraser.io icons:
 * 1. Replace the SVG paths with actual Eraser.io icon paths
 * 2. Add more groups as needed
 * 3. Ensure each icon has: id, name, svg path, keywords for search
 */

export interface IconItem {
  id: string;
  name: string;
  svg: string;
  keywords?: string[];
}

export interface IconGroup {
  id: string;
  name: string;
  icons: IconItem[];
}

/**
 * Sample icon data organized by groups
 * Replace these with actual Eraser.io icons when available
 */
export const iconLibraryData: IconGroup[] = [
  {
    id: "ui-elements",
    name: "UI Elements",
    icons: [
      {
        id: "ui-home",
        name: "Home",
        svg: "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6",
        keywords: ["home", "house", "main"],
      },
      {
        id: "ui-menu",
        name: "Menu",
        svg: "M4 6h16M4 12h16M4 18h16",
        keywords: ["menu", "hamburger", "navigation"],
      },
      {
        id: "ui-settings",
        name: "Settings",
        svg: "M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z M15 12a3 3 0 11-6 0 3 3 0 016 0z",
        keywords: ["settings", "config", "preferences"],
      },
      {
        id: "ui-search",
        name: "Search",
        svg: "M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z",
        keywords: ["search", "find", "magnify"],
      },
      {
        id: "ui-bell",
        name: "Bell",
        svg: "M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9",
        keywords: ["bell", "notification", "alert"],
      },
      {
        id: "ui-user",
        name: "User",
        svg: "M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z",
        keywords: ["user", "profile", "account"],
      },
    ],
  },
  {
    id: "shapes",
    name: "Shapes",
    icons: [
      {
        id: "shape-circle",
        name: "Circle",
        svg: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z",
        keywords: ["circle", "round", "shape"],
      },
      {
        id: "shape-square",
        name: "Square",
        svg: "M3 3h18v18H3z",
        keywords: ["square", "box", "shape"],
      },
      {
        id: "shape-triangle",
        name: "Triangle",
        svg: "M12 2L2 22h20L12 2z",
        keywords: ["triangle", "shape"],
      },
      {
        id: "shape-star",
        name: "Star",
        svg: "M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z",
        keywords: ["star", "favorite", "rating"],
      },
      {
        id: "shape-heart",
        name: "Heart",
        svg: "M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z",
        keywords: ["heart", "love", "like"],
      },
      {
        id: "shape-diamond",
        name: "Diamond",
        svg: "M12 2L2 7l10 15 10-15-10-5z",
        keywords: ["diamond", "gem", "shape"],
      },
    ],
  },
  {
    id: "arrows",
    name: "Arrows",
    icons: [
      {
        id: "arrow-up",
        name: "Arrow Up",
        svg: "M5 10l7-7m0 0l7 7m-7-7v18",
        keywords: ["arrow", "up", "direction"],
      },
      {
        id: "arrow-down",
        name: "Arrow Down",
        svg: "M19 14l-7 7m0 0l-7-7m7 7V3",
        keywords: ["arrow", "down", "direction"],
      },
      {
        id: "arrow-left",
        name: "Arrow Left",
        svg: "M10 19l-7-7m0 0l7-7m-7 7h18",
        keywords: ["arrow", "left", "direction"],
      },
      {
        id: "arrow-right",
        name: "Arrow Right",
        svg: "M14 5l7 7m0 0l-7 7m7-7H3",
        keywords: ["arrow", "right", "direction"],
      },
      {
        id: "arrow-circle-up",
        name: "Arrow Circle Up",
        svg: "M9 11l3-3m0 0l3 3m-3-3v8m0-13a9 9 0 110 18 9 9 0 010-18z",
        keywords: ["arrow", "up", "circle"],
      },
      {
        id: "arrow-refresh",
        name: "Refresh",
        svg: "M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15",
        keywords: ["refresh", "reload", "sync"],
      },
    ],
  },
  {
    id: "communication",
    name: "Communication",
    icons: [
      {
        id: "comm-chat",
        name: "Chat",
        svg: "M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z",
        keywords: ["chat", "message", "conversation"],
      },
      {
        id: "comm-mail",
        name: "Mail",
        svg: "M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z",
        keywords: ["mail", "email", "message"],
      },
      {
        id: "comm-phone",
        name: "Phone",
        svg: "M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z",
        keywords: ["phone", "call", "contact"],
      },
      {
        id: "comm-video",
        name: "Video",
        svg: "M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z",
        keywords: ["video", "camera", "call"],
      },
      {
        id: "comm-share",
        name: "Share",
        svg: "M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z",
        keywords: ["share", "send", "export"],
      },
      {
        id: "comm-link",
        name: "Link",
        svg: "M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1",
        keywords: ["link", "url", "hyperlink"],
      },
    ],
  },
  {
    id: "files",
    name: "Files & Folders",
    icons: [
      {
        id: "file-document",
        name: "Document",
        svg: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z",
        keywords: ["document", "file", "paper"],
      },
      {
        id: "file-folder",
        name: "Folder",
        svg: "M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z",
        keywords: ["folder", "directory", "files"],
      },
      {
        id: "file-upload",
        name: "Upload",
        svg: "M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12",
        keywords: ["upload", "file", "cloud"],
      },
      {
        id: "file-download",
        name: "Download",
        svg: "M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M9 19l3 3m0 0l3-3m-3 3V10",
        keywords: ["download", "file", "save"],
      },
      {
        id: "file-code",
        name: "Code",
        svg: "M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4",
        keywords: ["code", "programming", "file"],
      },
      {
        id: "file-image",
        name: "Image",
        svg: "M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z",
        keywords: ["image", "photo", "picture"],
      },
    ],
  },
  {
    id: "media",
    name: "Media",
    icons: [
      {
        id: "media-play",
        name: "Play",
        svg: "M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
        keywords: ["play", "media", "video"],
      },
      {
        id: "media-pause",
        name: "Pause",
        svg: "M10 9v6m4-6v6m7-3a9 9 0 11-18 0 9 9 0 0118 0z",
        keywords: ["pause", "media", "stop"],
      },
      {
        id: "media-stop",
        name: "Stop",
        svg: "M21 12a9 9 0 11-18 0 9 9 0 0118 0z M9 10a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 01-1-1v-4z",
        keywords: ["stop", "media"],
      },
      {
        id: "media-volume",
        name: "Volume",
        svg: "M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z",
        keywords: ["volume", "sound", "audio"],
      },
      {
        id: "media-camera",
        name: "Camera",
        svg: "M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z M15 13a3 3 0 11-6 0 3 3 0 016 0z",
        keywords: ["camera", "photo", "picture"],
      },
      {
        id: "media-music",
        name: "Music",
        svg: "M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3",
        keywords: ["music", "audio", "sound"],
      },
    ],
  },
];
