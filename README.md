# Figma-like Graphic Design Mobile App - Phase 1

A React Native mobile application for graphic design, inspired by Figma's interface and functionality.

## Tech Stack

- **React Native** with Expo
- **React Native Skia** - High-performance canvas rendering
- **Zustand** - Lightweight state management
- **WatermelonDB** - Database structure (in-memory for Phase 1)
- **React Native Gesture Handler** - Touch interactions (60-120 FPS)
- **@use-gesture/react** - Advanced gesture recognition
- **ClipperLib** - Polygon/geometry operations
- **Bezier-js** - Curve mathematics
- **TypeScript** - Full type safety

## Project Structure

```
src/
├── store/          # Zustand state management
│   ├── canvasStore.ts    # Canvas state, frames, viewport, history
│   ├── objectsStore.ts   # All canvas objects
│   ├── toolStore.ts      # Current tool and options
│   └── uiStore.ts        # UI panel states
├── components/     # React components
│   ├── FloatingControls.tsx   # Top-left control buttons
│   ├── Toolbox.tsx            # Bottom floating toolbox
│   ├── PanelToggles.tsx       # Top-right panel toggles
│   ├── PropertiesPanel.tsx    # Right side properties panel
│   └── LayersPanel.tsx        # Right side layers panel
├── canvas/         # Canvas rendering
│   └── SkiaCanvas.tsx         # Main Skia canvas component
├── tools/          # Tool implementations (future)
├── types/          # TypeScript type definitions
│   └── index.ts
└── utils/          # Helper functions
    ├── clipboard.ts           # Copy/paste functionality
    └── idGenerator.ts         # Unique ID generation
```

## Features Implemented (Phase 1)

### ✅ Project Setup
- React Native with Expo
- All dependencies installed and configured
- Proper folder structure

### ✅ State Management
- **Canvas Store**: Manages frames, selected objects, viewport (zoom/pan), history
- **Objects Store**: Stores all canvas objects with properties
- **Tool Store**: Current tool selection and tool options
- **UI Store**: Panel visibility states

### ✅ History System
- Undo/Redo functionality
- History stack with 50-state limit
- Saves complete canvas state

### ✅ UI Components

#### Top-Left Floating Controls
- Undo/Redo buttons
- Cut/Copy/Paste buttons
- Menu button with dropdown (New Design, Export)

#### Top-Right Panel Toggles
- Property Panel toggle
- Layers Panel toggle

#### Bottom Toolbox
- Selection tool
- Frame tool
- Rectangle tool (functional)
- Circle, Polygon, Star (UI ready)
- Pen, Draw, Line tools (UI ready)
- Text, Image tools (UI ready)
- Touch-friendly 44x44pt buttons
- Horizontal scrolling
- Visual feedback for active tool

### ✅ Canvas
- Skia-based rendering
- Multiple frames support
- Pan gesture (2-finger drag)
- Pinch-to-zoom
- Object rendering with Skia primitives
- Selection indicators (bounding box, handles)
- Dark theme background

### ✅ Tools

#### Selection Tool
- Click to select objects
- Drag to move objects
- Shows bounding box with 8 handles
- Multi-select structure ready

#### Frame Tool
- Click to create frame (800x600 default)
- Frames can be selected
- Frames can be moved (drag)
- Visual selection indicator

#### Rectangle Tool
- Click-drag to create rectangles
- Added to selected frame
- Default fill color (light blue)
- Real-time size feedback

### ✅ Properties Panel
- Collapsible from right side
- Smooth slide animation
- **Position Section**: X, Y inputs (functional)
- **Size Section**: Width, Height inputs (functional)
- **Fill & Stroke Section**: 
  - Fill color picker (functional)
  - Stroke color display (UI ready)
  - Stroke width slider (UI ready)
- **Effects Section**: Placeholder
- **Layout Section**: Placeholder
- **Appearance Section**: Placeholder
- Real-time canvas updates

### ✅ Layers Panel
- Collapsible from right side
- Smooth slide animation
- Tree structure (frames > objects)
- Click to select layers
- Visual feedback for selected layers
- Layer icons by type
- Visibility toggle (UI ready)
- Empty state message

### ✅ Gestures
- Single tap: Select objects/frames
- Pan (2-finger): Pan canvas
- Pinch: Zoom canvas
- Drag: Move objects or create shapes
- Optimized for 60+ FPS

## How to Run

```bash
# Install dependencies
npm install

# Start the development server
npm start

# Run on iOS
npm run ios

# Run on Android
npm run android

# Run on Web
npm run web
```

## Usage Guide

1. **Create a Frame**: Select Frame tool, tap on canvas
2. **Draw Rectangles**: Select Rectangle tool, drag on frame
3. **Select Objects**: Select Selection tool, tap objects
4. **Move Objects**: With object selected, drag to move
5. **Edit Properties**: Select object, use Properties panel
6. **Undo/Redo**: Use top-left control buttons
7. **Copy/Paste**: Select object, use Copy, then Paste
8. **Toggle Panels**: Use top-right toggle buttons
9. **Pan Canvas**: Two-finger drag
10. **Zoom Canvas**: Pinch gesture

## Type Definitions

All types are defined in `src/types/index.ts`:
- `ToolType`: Available tools
- `CanvasObject`: Base object interface + specific object types
- `Frame`: Frame structure
- `Viewport`: Zoom and pan state
- `HistoryState`: State for undo/redo

## Performance Optimizations

- React.memo for panel components
- Skia hardware acceleration
- Gesture Handler for smooth 60-120 FPS interactions
- Efficient state updates with Zustand
- Virtual scrolling ready for large layer lists

## Next Steps (Phase 2)

- Advanced tools (Circle, Polygon, Star, Pen, Text, Image)
- Advanced geometry operations with ClipperLib
- Curve editing with Bezier-js
- Effects and filters
- WatermelonDB persistence
- Export functionality
- Group/ungroup objects
- Alignment and distribution tools
- Grid and snapping
- Keyboard shortcuts

## Development Notes

- All components use dark theme (#1E293B background)
- Touch targets are minimum 44x44pt
- Panels use semi-transparent backgrounds
- Smooth animations (300ms duration)
- TypeScript strict mode enabled

## License

MIT
