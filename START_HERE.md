# 🚀 START HERE - Quick Guide

## ✅ System Ready!

Your floor plan standardizer is **fully configured** to match your reference image.

## 🎯 What This Does

Converts any floor plan to **Amber Student's multi-color theme**:
- 🟢 Light Green - Main areas
- 🟡 Cream/Beige - Secondary areas  
- ⚫ Gray - Structural areas
- ⚪ White - Lift cores
- ⚫ Light Gray - Borders

## ⚡ Quick Start (3 Steps)

### Step 1: Start System
```bash
./start.sh
```
This automatically:
- Installs dependencies (if needed)
- Starts backend API (port 3000)
- Starts frontend (port 8000)
- Opens browser

### Step 2: Upload & Convert
1. Drag & drop your floor plan
2. Click "🎨 Convert to Amber Theme"
3. Wait 2-3 seconds

### Step 3: Download
Click "⬇️ Download" to save your standardized floor plan!

## 🎨 Your Reference Image

The system is configured to match the **exact colors** from your reference:

```
Reference Floor Plan Colors:
├─ Light Green (#C8D97A) → Bike storage, laundry, refuse areas
├─ Cream (#F5EDD6)       → Power hubs, basement areas
├─ Gray (#8B8B8B)        → Corridors, structural elements
├─ White (#FFFFFF)       → Lift cores, specific rooms
└─ Light Gray (#B4B4B4)  → Building outline, text
```

## 🔧 Adjust Colors (Optional)

If you need to fine-tune:

1. Click "⚙️ Settings" button
2. Use color pickers to adjust:
   - Primary (Light Green)
   - Secondary (Cream)
   - Structural (Gray)
3. Adjust contrast/brightness sliders
4. Changes apply in real-time

## ✨ What Gets Preserved

### ✅ 100% Preserved:
- All text and labels
- All dimensions
- All structural details
- All measurements
- Image quality

### 🎨 What Changes:
- **Colors only** - mapped to Amber theme
- Nothing else!

## 📊 How Color Mapping Works

The system analyzes **brightness** of each pixel:

```
Very Bright Areas    → White (lift cores)
Bright Areas         → Cream (secondary spaces)
Medium-Bright Areas  → Light Green (main areas)
Medium-Dark Areas    → Gray (structural)
Dark Areas           → Light Gray (borders/text)
```

This creates a **professional visual hierarchy** matching your reference.

## 🛑 Stop System

When done:
```bash
./stop.sh
```
Or just press `Ctrl+C`

## 📚 Need More Info?

- **SYSTEM_UPDATED.md** - What was changed
- **COLOR_SCHEME.md** - Color details
- **REFERENCE_IMAGE_NOTES.md** - How we matched your reference
- **README.md** - Complete guide
- **CUSTOMIZATION_GUIDE.md** - Advanced options
- **QUICK_FIX.md** - Troubleshooting

## ❓ Quick FAQ

**Q: Will it change my floor plan details?**  
A: No! Only colors change. All text, dimensions, and details stay exactly the same.

**Q: What file formats work?**  
A: PNG, JPG, JPEG, PDF, WebP, GIF, BMP, TIFF

**Q: How long does conversion take?**  
A: 2-3 seconds per image

**Q: Can I process multiple files?**  
A: Yes! Use the batch API endpoint (see CUSTOMIZATION_GUIDE.md)

**Q: Does it work offline?**  
A: Yes, once dependencies are installed

## 🎯 Perfect For

- ✅ Standardizing all Amber Student floor plans
- ✅ Consistent branding across listings
- ✅ Professional appearance
- ✅ Fast bulk processing
- ✅ Quality preservation

## 🚀 Ready to Go!

```bash
./start.sh
```

**That's it! Start converting your floor plans now.** 🎨

---

*Questions? Check the documentation files or just start testing!*
