# Getting Started

## Quick Start

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start the development server**
   ```bash
   npm start
   ```

3. **Run the app**
   - Press `i` for iOS simulator
   - Press `a` for Android emulator
   - Press `w` for web browser
   - Scan QR code with Expo Go app on your device

## First Steps

### Creating Your First Design

1. **Create a Frame**
   - Select the Frame tool (second icon in the first group)
   - Tap anywhere on the canvas
   - A new 800x600 frame will appear

2. **Draw a Rectangle**
   - Select the Rectangle tool (first icon in the second group)
   - Make sure a frame is selected (click on it first)
   - Drag on the canvas to create a rectangle

3. **Select and Move Objects**
   - Select the Selection tool (first icon, arrow)
   - Tap an object to select it
   - Drag to move it around

4. **Edit Properties**
   - Select an object
   - Open Properties panel (gear icon, top-right)
   - Change position (X, Y)
   - Change size (W, H)
   - Change fill color (tap color box)

5. **View Layers**
   - Open Layers panel (list icon, top-right)
   - See your frames and objects in a tree structure
   - Click any layer to select it on canvas

### Canvas Navigation

- **Pan**: Use two fingers to drag the canvas
- **Zoom**: Pinch with two fingers to zoom in/out

### Editing Tools

- **Undo**: Top-left control panel, first button (↶)
- **Redo**: Top-left control panel, second button (↷)
- **Copy**: Select object, press copy button (⎘)
- **Cut**: Select object, press cut button (✂)
- **Paste**: Select frame, press paste button (📋)

### Menu Options

- Click the menu button (☰) in the top-left
- **New Design**: Clear the canvas and start fresh
- **Export**: (Coming in Phase 2)

## Keyboard Shortcuts

Currently, the app uses touch gestures. Keyboard shortcuts will be added in Phase 2.

## Tips & Tricks

1. **Always select a frame** before using drawing tools (Rectangle, Circle, etc.)
2. **Use two-finger gestures** for canvas navigation
3. **Panels can overlap** - they both slide from the right side
4. **Touch targets are 44pt** minimum for comfortable mobile use
5. **Undo/Redo** saves your entire canvas state

## Troubleshooting

### App won't start
- Run `npm install` again
- Clear cache: `npx expo start -c`
- Check that all dependencies installed correctly

### Gestures not working
- Make sure you're using two fingers for pan/zoom
- Single tap/drag for object interaction
- Try restarting the app

### Canvas is blank
- Create a frame first using the Frame tool
- Make sure you're not zoomed way out
- Check that objects are visible in the Layers panel

### Properties not updating
- Make sure an object is selected (blue outline)
- Check that the Properties panel is open
- Type values and tap outside input to apply

## Next Steps

Once you're comfortable with the basics:
- Experiment with multiple frames
- Try copy/paste to duplicate objects
- Use undo/redo to explore freely
- Check out the layers hierarchy

## Need Help?

- Check the main README.md for detailed feature documentation
- Review the code in `src/` for implementation details
- Report issues or request features on the project repository

## Performance

The app is optimized for 60-120 FPS:
- Skia handles rendering
- Gesture Handler ensures smooth interactions
- Zustand provides efficient state updates

Enjoy creating! 🎨
