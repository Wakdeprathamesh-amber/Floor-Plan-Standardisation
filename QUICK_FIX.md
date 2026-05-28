# 🔧 Quick Fix Guide

## Issues Fixed

### ✅ Issue 1: File Type Error
**Problem:** "Invalid file type. Only JPEG, PNG, and WebP are allowed"

**Fixed:** Backend now accepts:
- JPEG, JPG, PNG, WebP
- GIF, BMP, TIFF
- PDF (common for floor plans)

### ✅ Issue 2: CORS Error
**Problem:** "file:// URLs are treated as unique security origins"

**Fixed:** Use HTTP server instead of opening file directly

---

## 🚀 New Easy Start Method

### Option 1: Automatic Start (Easiest)

**Mac/Linux:**
```bash
./start.sh
```

**Windows:**
```bash
start.bat
```

This will:
1. ✅ Install dependencies
2. ✅ Start backend
3. ✅ Start frontend server
4. ✅ Open browser automatically

---

### Option 2: Manual Start (If automatic doesn't work)

**Terminal 1 - Backend:**
```bash
cd backend
npm install
npm start
```

**Terminal 2 - Frontend:**
```bash
# Mac/Linux
python3 -m http.server 8000

# Windows
python -m http.server 8000

# Or use Node.js
npx http-server -p 8000
```

**Then open:** http://localhost:8000

---

## 🧪 Test Now

1. **Start the system:**
   ```bash
   ./start.sh  # Mac/Linux
   # or
   start.bat   # Windows
   ```

2. **Open browser:** http://localhost:8000

3. **Upload a floor plan** (any format: JPG, PNG, PDF, etc.)

4. **Click "Convert to Green & White"**

5. **Download result**

---

## ⚠️ Troubleshooting

### Backend won't start

```bash
# Check if port 3000 is in use
lsof -i :3000  # Mac/Linux
netstat -ano | findstr :3000  # Windows

# Kill the process or use different port
PORT=3001 npm start
```

### Frontend won't start

```bash
# Try different port
python3 -m http.server 8001

# Then update index.html if needed
```

### Still getting file type error

**Check backend logs** - Look for the actual file type being sent:
```
📥 Processing: floor-plan.jpg
   Size: 456.78 KB
   Type: image/jpeg  ← This should show the actual type
```

If type shows as `application/octet-stream` or something unexpected:
- Try a different image
- Convert image to PNG first
- Check if file is corrupted

---

## ✅ Verification Checklist

After starting:

- [ ] Backend running on http://localhost:3000
- [ ] Frontend running on http://localhost:8000
- [ ] Can access http://localhost:3000/api/health
- [ ] Can open http://localhost:8000 in browser
- [ ] Can upload image without errors
- [ ] Can convert image successfully
- [ ] Can download result

---

## 🎯 What Changed

### Backend (server.js)
- ✅ More lenient file type checking
- ✅ Better error messages
- ✅ More logging for debugging
- ✅ Accepts PDF files

### Frontend (index.html)
- ✅ Better error handling
- ✅ Shows actual error messages
- ✅ Loading states

### New Files
- ✅ `start.sh` - Auto-start for Mac/Linux
- ✅ `start.bat` - Auto-start for Windows
- ✅ This guide!

---

## 🚀 Ready to Test!

```bash
# Just run this:
./start.sh

# Then upload your floor plans!
```

---

## 📞 Still Having Issues?

Check the backend terminal for detailed error messages. They will show:
- File name
- File size
- File type (MIME type)
- Processing settings
- Any errors

This helps identify exactly what's wrong!
