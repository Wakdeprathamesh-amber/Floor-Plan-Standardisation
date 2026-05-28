# 🏗️ Amber Student Floor Plan Standardizer

## What This Does

**Converts any floor plan image to Amber Student's standardized multi-color theme.**

✅ **Preserves Quality** - No degradation  
✅ **Maintains Accuracy** - All facts intact  
✅ **Keeps Text Clear** - Labels & dimensions readable  
✅ **Professional Output** - Ready for Amber Student platform  
✅ **Multi-Color Theme** - Light green, cream, gray, white (matches reference)

## ⚡ Quick Start

### Easiest Way (Automatic)

**Mac/Linux:**
```bash
./start.sh
```

**Windows:**
```bash
start.bat
```

This will automatically:
1. Install dependencies
2. Start backend API
3. Start frontend server
4. Open browser

### Manual Way

**Terminal 1 - Backend:**
```bash
cd backend
npm install
npm start
```

**Terminal 2 - Frontend:**
```bash
python3 -m http.server 8000
# Then open: http://localhost:8000
```

## 📖 How to Use

1. **Open** browser at `http://localhost:8000` (after running start.sh)
2. **Upload** your floor plan (drag & drop or click)
3. **Click** "Convert to Amber Theme"
4. **Download** the standardized version

## 🎨 Color Scheme (From Reference Image)

The system uses **intelligent multi-color mapping**:

| Color | Hex | Usage |
|-------|-----|-------|
| **Light Green** | `#C8D97A` | Main areas (bike storage, laundry) |
| **Cream/Beige** | `#F5EDD6` | Secondary areas (power hubs) |
| **Gray** | `#8B8B8B` | Structural/circulation |
| **White** | `#FFFFFF` | Lift cores, rooms |
| **Light Gray** | `#B4B4B4` | Borders, text |

### Customize Colors

Click "Settings" button to adjust:
- **Primary (Light Green)** - Main functional areas
- **Secondary (Cream)** - Secondary areas
- **Structural (Gray)** - Circulation areas
- **Contrast** - Make lines sharper or softer
- **Brightness** - Adjust overall brightness

## ✨ Key Features for Amber Student

- ✅ **Quality Preserved** - Sharp.js professional image processing
- ✅ **Text Clarity** - All labels, dimensions, and annotations stay readable
- ✅ **Accuracy Maintained** - No facts or details lost
- ✅ **Multi-Color Theme** - Intelligent brightness-based color mapping
- ✅ **Sharpening Filter** - Enhances text clarity after conversion
- ✅ **Professional Output** - Ready for student accommodation listings
- ✅ **Batch Processing** - Convert multiple floor plans at once

## 📁 Files

```
index.html                  ← Frontend interface
backend/server.js           ← Sharp.js processing API
start.sh / start.bat        ← Auto-start scripts
stop.sh                     ← Stop all services
README.md                   ← This file
COLOR_SCHEME.md             ← Color scheme documentation
REFERENCE_IMAGE_NOTES.md    ← Implementation notes
CUSTOMIZATION_GUIDE.md      ← Customization options
```

## 🎯 What Gets Preserved (100%)

### ✅ All Facts & Details Maintained:
- **Text & Labels** - Room names, dimensions, annotations
- **Numbers** - All measurements and specifications
- **Lines & Walls** - Structural details
- **Symbols** - Doors, windows, fixtures
- **Fine Details** - Small annotations and notes
- **Image Quality** - No pixelation or blur

### 🎨 What Changes:
- **Colors Only** - Converts to Amber Student multi-color theme
- **Intelligent Mapping** - Brightness-based color assignment
- **Nothing Else** - All information stays intact

## 🔧 Technical Details

### Quality Preservation Features:
- **Sharp.js Processing** - Professional image library
- **Brightness-Based Mapping** - Intelligent color assignment
- **Multi-Color Scheme** - 5 colors for visual hierarchy
- **Gamma Correction** - Preserves text intensity
- **Sharpening Filter** - Enhances text clarity post-conversion
- **High-Quality PNG** - 100% quality output
- **No Degradation** - Professional production quality

### Technology:
- **Backend**: Node.js + Express + Sharp.js
- **Frontend**: HTML/CSS/JavaScript + Canvas API
- **Processing**: Server-side for production quality
- **API**: RESTful endpoints for conversion

## 💡 Use Case - Amber Student

**Perfect for standardizing student accommodation floor plans:**

- **Consistent Branding** - All floor plans in Amber Student multi-color theme
- **Professional Look** - Uniform appearance across all listings
- **Visual Hierarchy** - Different colors for different area types
- **Quality Maintained** - Students can read all details clearly
- **Fast Processing** - Standardize hundreds of floor plans quickly
- **No Quality Loss** - Text and dimensions stay crisp and clear
- **Batch Support** - Process multiple files at once

## ❓ FAQ

**Q: Do I need to install anything?**  
A: Yes, Node.js. Run `./start.sh` and it handles the rest.

**Q: Does it work offline?**  
A: Yes, once dependencies are installed.

**Q: Will it change my floor plan details?**  
A: No! Only colors change, everything else stays the same.

**Q: Can I change the colors?**  
A: Yes! Click "Settings" to customize all colors.

**Q: What image formats work?**  
A: PNG, JPG, JPEG, PDF, WebP, GIF, BMP, TIFF

**Q: Is there a file size limit?**  
A: 20MB per file (configurable in backend)

**Q: How does the color mapping work?**  
A: System analyzes brightness and assigns colors intelligently. See `COLOR_SCHEME.md` for details.

## 📚 Documentation

- **COLOR_SCHEME.md** - Complete color scheme explanation
- **REFERENCE_IMAGE_NOTES.md** - How we matched your reference
- **CUSTOMIZATION_GUIDE.md** - Advanced customization options
- **QUICK_FIX.md** - Troubleshooting guide

## 🚀 That's It!

Simple, fast, professional quality.

**Run `./start.sh` and start converting!**

---

*Production-grade floor plan standardization with Sharp.js* ✨
