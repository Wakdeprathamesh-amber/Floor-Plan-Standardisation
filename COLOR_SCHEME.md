# Amber Student Floor Plan Color Scheme

## Reference Image Analysis

Based on the provided reference floor plan, the system now uses a **multi-color theme** that intelligently maps different brightness levels to specific colors.

## Color Palette

### 1. **Light Green/Lime** `#C8D97A` (RGB: 200, 217, 122)
- **Usage**: Main functional areas
- **Examples**: Bike storage, laundry rooms, refuse & recycling areas
- **Brightness Range**: Medium-bright areas (150-200)

### 2. **Cream/Beige** `#F5EDD6` (RGB: 245, 237, 214)
- **Usage**: Secondary/special areas
- **Examples**: Power & lifestyle hubs, basement areas
- **Brightness Range**: Bright areas (200-240)

### 3. **Gray** `#8B8B8B` (RGB: 139, 139, 139)
- **Usage**: Structural and circulation areas
- **Examples**: Corridors, structural elements
- **Brightness Range**: Medium-dark areas (80-150)

### 4. **White** `#FFFFFF` (RGB: 255, 255, 255)
- **Usage**: Specific rooms and cores
- **Examples**: Lift cores, specific rooms
- **Brightness Range**: Very bright areas (240+)

### 5. **Light Gray** `#B4B4B4` (RGB: 180, 180, 180)
- **Usage**: Borders and outlines
- **Examples**: Building perimeter, text, lines
- **Brightness Range**: Dark areas (0-80)

## How It Works

The system uses **intelligent brightness-based mapping**:

1. **Analyzes** each pixel's brightness (luminance)
2. **Maps** brightness levels to appropriate colors
3. **Preserves** all text, dimensions, and details
4. **Enhances** contrast and sharpness for clarity

### Brightness Mapping Logic

```
Brightness > 240  → White (lift cores, rooms)
Brightness > 200  → Cream/Beige (secondary areas)
Brightness > 150  → Light Green (main areas)
Brightness > 80   → Gray (structural/circulation)
Brightness ≤ 80   → Light Gray (borders, text)
```

## Customization

You can adjust colors in two ways:

### 1. **UI Settings Panel** (Easiest)
- Click "⚙️ Settings" button
- Use color pickers to adjust:
  - Primary (Light Green)
  - Secondary (Cream)
  - Structural (Gray)
- Adjust contrast and brightness sliders

### 2. **Backend Configuration** (Advanced)
Edit `backend/server.js`:

```javascript
const COLOR_SCHEME = {
  primary: { r: 200, g: 217, b: 122 },    // Light green
  secondary: { r: 245, g: 237, b: 214 },  // Cream
  structural: { r: 139, g: 139, b: 139 }, // Gray
  white: { r: 255, g: 255, b: 255 },      // White
  border: { r: 180, g: 180, b: 180 }      // Light gray
};
```

## Quality Preservation

The system maintains professional quality through:

- ✅ **Text Clarity**: Sharpening filter preserves all text
- ✅ **Dimension Accuracy**: No distortion or scaling
- ✅ **Detail Preservation**: All facts and measurements intact
- ✅ **High Resolution**: 100% quality PNG output
- ✅ **No Degradation**: Professional Sharp.js processing

## Comparison: Old vs New

### Old System (2-Color)
- Green (#00a651) + White (#ffffff)
- Simple grayscale → green tint
- Less visual hierarchy

### New System (Multi-Color)
- 5-color intelligent mapping
- Brightness-based color assignment
- Better visual hierarchy and clarity
- Matches Amber Student reference design

## Testing

Upload any floor plan and the system will:
1. Analyze brightness levels
2. Apply appropriate colors
3. Preserve all details
4. Output professional-quality result

The result will match the style of your reference image! 🎨
