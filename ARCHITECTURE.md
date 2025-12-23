# Architecture Documentation

## Overview

This is a Figma-like graphic design mobile app built with React Native. The architecture follows a modular, component-based approach with clear separation of concerns.

## Technology Stack

### Core Framework
- **React Native 0.81.5** with **Expo ~54.0.30**
- **TypeScript 5.9.2** for type safety

### Rendering & Graphics
- **@shopify/react-native-skia 2.4.14** - Hardware-accelerated 2D graphics
  - Used for canvas rendering
  - Provides high-performance drawing primitives
  - Supports complex transformations and effects

### State Management
- **Zustand 5.0.9** - Lightweight, fast state management
  - No boilerplate like Redux
  - Hook-based API
  - Easy to test and debug

### Gestures & Interactions
- **react-native-gesture-handler 2.30.0** - Native gesture handling
  - High-performance touch interactions (60-120 FPS target)
  - Supports complex gestures (pan, pinch, tap, drag)
  
- **@use-gesture/react 10.3.1** - Advanced gesture recognition
  - Provides unified gesture API
  - Composable gesture logic

### Geometry & Mathematics
- **clipper-lib 6.4.2** - Polygon clipping and offsetting
  - Will be used for boolean operations in Phase 2
  - Path operations (union, difference, intersection)

- **bezier-js 6.1.4** - Bezier curve mathematics
  - Curve calculations
  - Path manipulation
  - Will be used for pen tool in Phase 2

### Database (Structure Only - Phase 1)
- **@nozbe/watermelondb 0.28.0** - Reactive database
  - Structure defined but not actively used
  - In-memory state management for Phase 1
  - Will be used for persistence in Phase 2

## Project Structure

```
/home/engine/project/
├── src/
│   ├── store/              # Zustand state stores
│   │   ├── canvasStore.ts  # Canvas state, frames, viewport, history
│   │   ├── objectsStore.ts # All drawable objects
│   │   ├── toolStore.ts    # Current tool and options
│   │   ├── uiStore.ts      # UI panel states
│   │   └── index.ts        # Store exports
│   │
│   ├── components/         # React components
│   │   ├── FloatingControls.tsx   # Undo/redo/cut/copy/paste/menu
│   │   ├── Toolbox.tsx            # Bottom tool selector
│   │   ├── PanelToggles.tsx       # Panel visibility toggles
│   │   ├── PropertiesPanel.tsx    # Object properties editor
│   │   ├── LayersPanel.tsx        # Layer hierarchy viewer
│   │   ├── WelcomeOverlay.tsx     # Initial welcome screen
│   │   └── index.ts               # Component exports
│   │
│   ├── canvas/             # Canvas rendering
│   │   └── SkiaCanvas.tsx  # Main Skia canvas with gesture handling
│   │
│   ├── tools/              # Tool implementations (future)
│   │
│   ├── types/              # TypeScript definitions
│   │   └── index.ts        # All type definitions
│   │
│   └── utils/              # Helper functions
│       ├── clipboard.ts    # Copy/paste logic
│       ├── idGenerator.ts  # Unique ID generation
│       ├── initializeApp.ts # Sample data initialization
│       └── index.ts        # Util exports
│
├── App.tsx                 # Main app component
├── index.ts                # App entry point
├── package.json            # Dependencies
├── tsconfig.json           # TypeScript configuration
├── app.json                # Expo configuration
├── README.md               # Project documentation
├── GETTING_STARTED.md      # Quick start guide
└── ARCHITECTURE.md         # This file
```

## State Management Architecture

### Store Design Pattern

We use **Zustand** with a **multi-store architecture**:

#### 1. Canvas Store (`canvasStore.ts`)
**Responsibilities:**
- Frame management (add, update, delete)
- Selection state (selected frames, selected objects)
- Viewport state (zoom, pan)
- History management (undo/redo stack)

**Key State:**
```typescript
{
  frames: Frame[],
  selectedFrame: string | null,
  selectedObjects: string[],
  viewport: { zoom, panX, panY },
  history: HistoryState[],
  historyIndex: number
}
```

**Key Actions:**
- `addFrame()`, `updateFrame()`, `deleteFrame()`
- `selectFrame()`, `selectObjects()`, `clearSelection()`
- `setViewport()`
- `saveHistory()`, `undo()`, `redo()`

#### 2. Objects Store (`objectsStore.ts`)
**Responsibilities:**
- Stores all drawable objects (rectangles, circles, etc.)
- Object CRUD operations
- Object property updates

**Key State:**
```typescript
{
  objects: Record<string, CanvasObject>
}
```

**Key Actions:**
- `addObject()`, `updateObject()`, `deleteObject()`
- `getObject()`, `setObjects()`, `clearObjects()`

#### 3. Tool Store (`toolStore.ts`)
**Responsibilities:**
- Current tool selection
- Tool-specific options (fill, stroke, etc.)

**Key State:**
```typescript
{
  currentTool: ToolType,
  toolOptions: ToolOptions
}
```

**Key Actions:**
- `setCurrentTool()`
- `setToolOptions()`

#### 4. UI Store (`uiStore.ts`)
**Responsibilities:**
- UI panel visibility
- Menu state

**Key State:**
```typescript
{
  propertyPanelOpen: boolean,
  layersPanelOpen: boolean,
  menuOpen: boolean
}
```

**Key Actions:**
- `togglePropertyPanel()`, `toggleLayersPanel()`, `toggleMenu()`

### Why Multi-Store?

1. **Separation of Concerns**: Each store handles a specific domain
2. **Performance**: Components only re-render when relevant state changes
3. **Testability**: Each store can be tested independently
4. **Scalability**: Easy to add new stores without affecting existing ones

## Rendering Architecture

### Skia Canvas System

The rendering is handled by **React Native Skia**, which provides:
- Hardware-accelerated 2D rendering
- Declarative API similar to React
- High performance (60-120 FPS target)

### Rendering Flow

```
SkiaCanvas Component
    ↓
Reads state from stores
    ↓
Renders frames in order
    ↓
For each frame:
    - Render frame background
    - Render frame border
    - Render objects within frame
    ↓
For each object:
    - Apply viewport transform (zoom, pan)
    - Render object geometry
    - If selected, render selection UI
```

### Coordinate System

- **Canvas coordinates**: Absolute coordinates in the infinite canvas
- **Screen coordinates**: Pixels on the device screen
- **Viewport transform**: `screen = (canvas * zoom) + pan`

## Gesture Handling

### Gesture Recognition

We use **react-native-gesture-handler** with composed gestures:

```
Gesture.Race(
  Gesture.Simultaneous(panGesture, pinchGesture),  // Canvas navigation
  tapGesture,                                       // Selection
  dragGesture                                       // Object manipulation
)
```

### Gesture Priority

1. **Two-finger pan + pinch**: Canvas navigation (highest priority)
2. **Tap**: Object/frame selection
3. **One-finger drag**: Object movement or shape creation

### Performance Optimization

- Gestures run on native thread (via gesture-handler)
- State updates are batched
- Canvas re-renders only when necessary
- Skia rendering is hardware-accelerated

## Data Flow

### Creating an Object

```
1. User selects Rectangle tool (toolStore)
2. User drags on canvas (gesture handler)
3. SkiaCanvas creates new object
4. Object added to objectsStore
5. Object ID added to frame.objects (canvasStore)
6. History saved (canvasStore)
7. Canvas re-renders with new object
```

### Moving an Object

```
1. User selects object (tap gesture)
2. Selected object ID stored (canvasStore)
3. User drags object (drag gesture)
4. Object position updated in real-time (objectsStore)
5. Canvas re-renders during drag
6. On drag end, history saved (canvasStore)
```

### Undo Operation

```
1. User presses undo button
2. canvasStore.undo() called
3. historyIndex decremented
4. Previous state restored:
   - frames restored (canvasStore)
   - objects restored (objectsStore)
   - selections restored (canvasStore)
5. Canvas re-renders with restored state
```

## Component Architecture

### Component Hierarchy

```
App (GestureHandlerRootView)
├── SkiaCanvas (main drawing surface)
├── FloatingControls (top-left)
├── Toolbox (bottom)
├── PanelToggles (top-right)
├── LayersPanel (right side, slideable)
├── PropertiesPanel (right side, slideable)
└── WelcomeOverlay (modal)
```

### Component Communication

- **No prop drilling**: Components read from stores directly
- **Unidirectional data flow**: Components dispatch actions, stores update state
- **React.memo**: Used for panels to prevent unnecessary re-renders

### Responsive Design

- All touch targets are minimum 44x44pt (iOS HIG guidelines)
- Panels slide in from edges
- Toolbox is horizontally scrollable
- Canvas takes full screen

## Type System

### Core Types

```typescript
// Tools
type ToolType = 'selection' | 'frame' | 'rectangle' | ...

// Canvas Objects
type CanvasObject = 
  | RectangleObject 
  | CircleObject 
  | PolygonObject 
  | ...

// Each object extends BaseObject:
interface BaseObject {
  id: string
  type: string
  name: string
  x, y, width, height: number
  rotation: number
  fill?: Fill
  stroke?: Stroke
  visible, locked: boolean
  opacity: number
  frameId: string
}

// Frames
interface Frame {
  id: string
  name: string
  x, y, width, height: number
  backgroundColor: string
  objects: string[]  // Array of object IDs
}
```

### Type Safety Benefits

1. **Compile-time checking**: Catch errors before runtime
2. **IntelliSense**: Better autocomplete in IDEs
3. **Refactoring safety**: TypeScript ensures all usages are updated
4. **Documentation**: Types serve as inline documentation

## Performance Considerations

### Optimizations Implemented

1. **React.memo** on panels - prevents re-renders when state unchanged
2. **Zustand selectors** - only re-render when specific state changes
3. **Skia hardware acceleration** - GPU-accelerated rendering
4. **Native gestures** - gesture handling on native thread
5. **Efficient history** - deep clones only on history save, not on every change

### Performance Targets

- **60 FPS** minimum for all interactions
- **120 FPS** target on high-refresh-rate devices
- **< 16ms** frame time for 60 FPS
- **< 8ms** frame time for 120 FPS

### Future Optimizations (Phase 2)

- Virtual scrolling for large layer lists
- Canvas culling (don't render off-screen objects)
- Object pooling for frequently created/destroyed objects
- Web Workers for heavy computations (geometry operations)

## Extension Points

### Adding a New Tool

1. Add tool type to `ToolType` in `types/index.ts`
2. Add tool button to `Toolbox.tsx`
3. Add tool logic to `SkiaCanvas.tsx` gesture handlers
4. Optionally create tool class in `tools/` directory

### Adding a New Object Type

1. Define object interface in `types/index.ts`
2. Add to `CanvasObject` union type
3. Add rendering logic to `SkiaCanvas.tsx`
4. Add icon to layers panel
5. Add tool to create it

### Adding a New Panel

1. Create component in `components/`
2. Add state to `uiStore.ts`
3. Add toggle button (e.g., in PanelToggles)
4. Import and render in `App.tsx`

## Testing Strategy (Future)

### Unit Tests
- Store actions and state updates
- Utility functions
- Type guards and validators

### Integration Tests
- Component interactions with stores
- Multi-step workflows (create, select, move, undo)

### E2E Tests
- Complete user flows
- Gesture interactions
- Performance benchmarks

## Security Considerations

### Phase 1 (Current)
- No authentication required
- Data stored in memory only
- No network requests

### Phase 2 (Future)
- User authentication if cloud sync added
- Secure storage for user data
- Input validation for imported files
- Rate limiting for API calls

## Accessibility

### Current Implementation
- Large touch targets (44x44pt minimum)
- High contrast colors
- Clear visual feedback

### Future Improvements (Phase 2)
- Screen reader support
- Keyboard navigation
- Voice commands
- Haptic feedback

## Deployment

### Development
```bash
npm start
# Opens Expo DevTools
# Scan QR code with Expo Go app
```

### Production Build
```bash
npm run build:ios    # iOS app bundle
npm run build:android # Android APK/AAB
```

### Distribution
- App Store (iOS)
- Google Play Store (Android)
- TestFlight (iOS beta)
- Firebase App Distribution (Android beta)

## Monitoring & Analytics (Phase 2)

- **Crash reporting**: Sentry or Firebase Crashlytics
- **Analytics**: Amplitude or Mixpanel
- **Performance monitoring**: Firebase Performance
- **User feedback**: In-app feedback form

## Version Control

### Branch Strategy
- `main`: Production-ready code
- `feat/*`: Feature branches
- `fix/*`: Bug fix branches
- `docs/*`: Documentation updates

### Commit Convention
- `feat:` New features
- `fix:` Bug fixes
- `docs:` Documentation changes
- `refactor:` Code refactoring
- `perf:` Performance improvements
- `test:` Test additions/changes

## Future Architecture (Phase 2+)

### Planned Additions
1. **Persistence Layer**: WatermelonDB for local storage
2. **Cloud Sync**: Backend API for cross-device sync
3. **Export Engine**: SVG/PNG/PDF export
4. **Plugin System**: Allow third-party tools/effects
5. **Collaboration**: Real-time multi-user editing
6. **Asset Management**: Image/font library
7. **Version History**: Document version control

### Scalability Considerations
- Optimize for large documents (1000+ objects)
- Lazy loading of off-screen content
- Progressive rendering for complex scenes
- Web Worker for background processing
- IndexedDB for large asset storage

---

## Questions?

For more information:
- See `README.md` for feature documentation
- See `GETTING_STARTED.md` for usage guide
- Check inline code comments for implementation details
