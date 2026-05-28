# 🎨 Customization Guide - Amber Student Floor Plans

Complete guide to customize colors, intensity, and aesthetics.

---

## 🎯 3 Levels of Customization

### Level 1: **User Interface** (Easiest)
Use the built-in settings panel

### Level 2: **Configuration Files** (Recommended)
Change default values

### Level 3: **Code Customization** (Advanced)
Modify processing algorithms

---

## 1️⃣ Level 1: User Interface Customization

### Already Built-In! ✅

When you upload a floor plan:

1. Click **"⚙️ Settings"** button
2. Adjust these controls:

#### Available Controls:

**Primary Color (Green)**
- Click color picker
- Choose any shade of green
- Default: `#00a651` (Amber Student green)

**Background Color (White)**
- Click color picker
- Choose background shade
- Default: `#ffffff` (pure white)

**Contrast Slider** (0.5 - 2.0)
- `0.5` = Soft, low contrast
- `1.0` = Normal
- `1.2` = **Default** (recommended)
- `2.0` = Very sharp, high contrast

**Brightness Slider** (0.5 - 1.5)
- `0.5` = Dark
- `1.0` = **Default** (normal)
- `1.5` = Very bright

---

## 2️⃣ Level 2: Configuration Files

### A. Backend Configuration (Recommended)

Edit `backend/.env`:

```env
# Amber Student Brand Colors
AMBER_GREEN=#00a651
AMBER_WHITE=#ffffff

# Processing Defaults
DEFAULT_CONTRAST=1.2
DEFAULT_BRIGHTNESS=1.0
DEFAULT_SHARPNESS=2.0

# Advanced Settings
TINT_INTENSITY=1.0        # 0.0-1.0, how strong the green
SATURATION=1.0            # 0.0-2.0, color saturation
NORMALIZE=true            # Enhance details
```

### B. Frontend Configuration

Edit `index.html` around line 250:

```javascript
// Amber Student Brand Configuration
const AMBER_BRAND = {
  primary: '#00a651',      // Main green color
  background: '#ffffff',   // Background color
  contrast: 1.2,           // Default contrast
  brightness: 1.0,         // Default brightness
  sharpness: 2.0,          // Text sharpness
};
```

---

## 3️⃣ Level 3: Advanced Customization

### A. Modify Processing Algorithm

Edit `backend/server.js` around line 60:

```javascript
const processedBuffer = await sharp(req.file.buffer)
  // 1. Color Space
  .toColorspace('srgb')
  
  // 2. Grayscale Conversion
  .grayscale()
  
  // 3. Apply Green Tint
  .tint(AMBER_GREEN)
  
  // 4. Contrast Enhancement
  .linear(contrast, -(128 * contrast) + 128)
  
  // 5. Brightness Adjustment
  .modulate({
    brightness: brightness,
    saturation: 1.0  // ← Change this for color intensity
  })
  
  // 6. Sharpening (CRITICAL for text)
  .sharpen({
    sigma: sharpness,  // ← Change for sharpness
    m1: 1.0,
    m2: 0.7
  })
  
  // 7. Normalization
  .normalize()
  
  // 8. Output
  .png({ quality: 100 })
  .toBuffer();
```

---

## 🎨 Color Customization Examples

### Example 1: Different Green Shades

```javascript
// Amber Student Official
primary: '#00a651'

// Darker, Professional
primary: '#008c44'

// Lighter, Friendly
primary: '#00bf6f'

// Muted, Subtle
primary: '#1a9e5f'

// Forest Green
primary: '#228b22'
```

### Example 2: Background Variations

```javascript
// Pure White (Default)
background: '#ffffff'

// Off-White (Warmer)
background: '#f8f9fa'

// Light Gray (Subtle)
background: '#fafbfc'

// Cream (Warm)
background: '#fffef7'
```

### Example 3: Two-Tone Schemes

```javascript
// Green & Cream
primary: '#00a651'
background: '#fffef7'

// Dark Green & Off-White
primary: '#008c44'
background: '#f8f9fa'

// Light Green & Pure White
primary: '#00bf6f'
background: '#ffffff'
```

---

## 🎛️ Intensity & Tone Customization

### Contrast Settings

**Low Contrast (Soft Look)**
```javascript
contrast: 0.8
// Result: Softer lines, less harsh
// Use for: Artistic, gentle appearance
```

**Normal Contrast**
```javascript
contrast: 1.2  // Default
// Result: Balanced, professional
// Use for: Standard floor plans
```

**High Contrast (Sharp Look)**
```javascript
contrast: 1.8
// Result: Very sharp, bold lines
// Use for: Technical drawings, clarity
```

### Brightness Settings

**Darker (More Green Visible)**
```javascript
brightness: 0.8
// Result: Darker overall, green more prominent
// Use for: Bold, striking appearance
```

**Normal**
```javascript
brightness: 1.0  // Default
// Result: Balanced brightness
// Use for: Standard use
```

**Brighter (Lighter Look)**
```javascript
brightness: 1.3
// Result: Lighter, airier feel
// Use for: Modern, clean look
```

### Sharpness Settings

**Soft (Gentle)**
```javascript
sharpness: 1.0
// Result: Softer text, less harsh
// Use for: Artistic presentations
```

**Standard**
```javascript
sharpness: 2.0  // Default
// Result: Clear, readable text
// Use for: Professional floor plans
```

**Ultra Sharp**
```javascript
sharpness: 3.5
// Result: Very crisp, technical look
// Use for: Detailed technical drawings
```

---

## 🎨 Preset Configurations

### Preset 1: Standard (Default)
```javascript
{
  primary: '#00a651',
  background: '#ffffff',
  contrast: 1.2,
  brightness: 1.0,
  sharpness: 2.0
}
// Use for: General purpose, professional
```

### Preset 2: Vibrant (Bold)
```javascript
{
  primary: '#00bf6f',
  background: '#ffffff',
  contrast: 1.5,
  brightness: 1.1,
  sharpness: 2.5
}
// Use for: Marketing materials, eye-catching
```

### Preset 3: Subtle (Elegant)
```javascript
{
  primary: '#1a9e5f',
  background: '#f8f9fa',
  contrast: 1.0,
  brightness: 1.2,
  sharpness: 1.5
}
// Use for: Elegant presentations, soft look
```

### Preset 4: High Contrast (Technical)
```javascript
{
  primary: '#008c44',
  background: '#ffffff',
  contrast: 1.8,
  brightness: 0.9,
  sharpness: 3.0
}
// Use for: Technical documents, maximum clarity
```

### Preset 5: Light & Airy
```javascript
{
  primary: '#00bf6f',
  background: '#fafbfc',
  contrast: 1.0,
  brightness: 1.3,
  sharpness: 1.8
}
// Use for: Modern, minimalist look
```

---

## 🔧 How to Apply Customizations

### Method 1: Via Settings Panel (Easiest)

1. Start system: `./start.sh`
2. Upload floor plan
3. Click "⚙️ Settings"
4. Adjust sliders
5. Click "Convert"
6. See results instantly

### Method 2: Via Configuration Files

1. Edit `backend/.env`:
   ```env
   AMBER_GREEN=#00a651
   DEFAULT_CONTRAST=1.2
   DEFAULT_BRIGHTNESS=1.0
   ```

2. Restart backend:
   ```bash
   cd backend
   npm start
   ```

3. Changes apply to all conversions

### Method 3: Via Code (Advanced)

1. Edit `backend/server.js`
2. Modify processing pipeline
3. Restart backend
4. Test with sample images

---

## 📊 Customization Matrix

| Setting | Range | Default | Effect |
|---------|-------|---------|--------|
| **Contrast** | 0.5-2.0 | 1.2 | Line sharpness |
| **Brightness** | 0.5-1.5 | 1.0 | Overall lightness |
| **Sharpness** | 0.5-4.0 | 2.0 | Text clarity |
| **Saturation** | 0.0-2.0 | 1.0 | Color intensity |
| **Tint** | 0.0-1.0 | 1.0 | Green strength |

---

## 🎯 Recommendations for Amber Student

### For Property Listings:
```javascript
{
  primary: '#00a651',      // Official Amber green
  background: '#ffffff',   // Clean white
  contrast: 1.2,           // Professional
  brightness: 1.0,         // Balanced
  sharpness: 2.0          // Clear text
}
```

### For Marketing Materials:
```javascript
{
  primary: '#00bf6f',      // Brighter green
  background: '#ffffff',   // Pure white
  contrast: 1.5,           // Bold
  brightness: 1.1,         // Slightly bright
  sharpness: 2.5          // Very clear
}
```

### For Technical Documents:
```javascript
{
  primary: '#008c44',      // Darker green
  background: '#ffffff',   // Pure white
  contrast: 1.8,           // High contrast
  brightness: 0.9,         // Slightly darker
  sharpness: 3.0          // Maximum clarity
}
```

---

## 🧪 Testing Different Styles

### Quick Test Process:

1. **Start system**
   ```bash
   ./start.sh
   ```

2. **Upload same floor plan multiple times**

3. **Try different settings each time:**
   - Standard (default)
   - Vibrant (bright)
   - Subtle (soft)
   - High contrast (sharp)

4. **Compare results**

5. **Choose best for Amber Student brand**

---

## 💡 Pro Tips

### For Best Results:

1. **Start with defaults** - They're optimized for most cases

2. **Adjust incrementally** - Small changes make big differences

3. **Test with real floor plans** - Different images may need different settings

4. **Consider use case**:
   - Website listings → Standard
   - Print brochures → High contrast
   - Social media → Vibrant

5. **Maintain consistency** - Use same settings for all floor plans

---

## 🎨 Color Psychology

### Green Shades & Their Impact:

**Dark Green (#008c44)**
- Professional, trustworthy
- Serious, established
- Use for: Corporate materials

**Amber Green (#00a651)**
- Balanced, friendly
- Modern, approachable
- Use for: General purpose

**Light Green (#00bf6f)**
- Fresh, energetic
- Youthful, vibrant
- Use for: Student-focused materials

---

## 📞 Need Help?

### Common Questions:

**Q: Which settings should I use?**
A: Start with defaults, adjust based on your preference

**Q: Can I save presets?**
A: Yes! Save settings in `backend/.env` file

**Q: How do I reset to defaults?**
A: Delete custom settings, restart backend

**Q: Can I use different colors for different properties?**
A: Yes! Use the settings panel for each conversion

---

## ✅ Summary

**Easy Customization:**
- Use settings panel in UI
- Adjust sliders in real-time
- See results instantly

**Professional Customization:**
- Edit `backend/.env` file
- Set defaults for all conversions
- Maintain brand consistency

**Advanced Customization:**
- Modify `backend/server.js`
- Full control over processing
- Create custom algorithms

**Recommended for Amber Student:**
- Use default settings (already optimized!)
- Adjust only if needed for specific use cases
- Test with real floor plans first

---

*Ready to customize? Start with the settings panel and experiment!* 🎨✨
