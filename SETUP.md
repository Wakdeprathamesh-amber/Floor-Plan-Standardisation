# 🚀 Amber Student Floor Plan Standardizer - Setup Guide

Production-ready solution with Sharp.js backend for professional quality.

## 📋 Prerequisites

- **Node.js 18+** (Check: `node --version`)
- **npm** (Check: `npm --version`)
- **Web browser** (Chrome, Firefox, Safari, Edge)

## ⚡ Quick Setup (5 Minutes)

### Step 1: Install Backend Dependencies

```bash
cd backend
npm install
```

This installs:
- `express` - Web server
- `sharp` - Professional image processing
- `multer` - File upload handling
- `cors` - Cross-origin support

### Step 2: Start Backend Server

```bash
npm start
```

You should see:
```
╔══════════════════════════════════════════════════════════╗
║                                                          ║
║     Amber Student Floor Plan API - RUNNING ✓            ║
║                                                          ║
╚══════════════════════════════════════════════════════════╝

🚀 Server: http://localhost:3000
📊 Health: http://localhost:3000/api/health
🎨 Convert: POST http://localhost:3000/api/convert

Ready to process floor plans! 🏗️
```

### Step 3: Open Frontend

In a **new terminal** (keep backend running):

```bash
# Option 1: Double-click
open index.html

# Option 2: Use Python server
python3 -m http.server 8000
# Then open: http://localhost:8000

# Option 3: Use Node server
npx http-server -p 8000
# Then open: http://localhost:8000
```

### Step 4: Test It!

1. Open `index.html` in browser
2. Upload a floor plan image
3. Click "Convert to Green & White"
4. Download the result

**Done!** ✅

---

## 📁 Project Structure

```
Floor plan/
├── index.html                      ← Frontend (open this)
├── README.md                       ← Main documentation
├── SETUP.md                        ← This file
├── PRODUCTION_SOLUTION.md          ← Technical details
├── AMBER_STUDENT_SOLUTION.md       ← Solution analysis
│
└── backend/                        ← Backend API
    ├── server.js                   ← Main server
    ├── package.json                ← Dependencies
    ├── .env.example                ← Config template
    └── README.md                   ← API documentation
```

---

## 🔧 Detailed Setup

### 1. Backend Setup

```bash
# Navigate to backend
cd backend

# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Start server (development mode with auto-reload)
npm run dev

# Or start in production mode
npm start
```

**Verify backend is running:**
```bash
curl http://localhost:3000/api/health
```

Should return:
```json
{
  "status": "ok",
  "service": "Amber Student Floor Plan API",
  "version": "1.0.0"
}
```

### 2. Frontend Setup

The frontend is a single HTML file - no build needed!

**Option A: Direct Open**
```bash
open index.html  # Mac
start index.html # Windows
xdg-open index.html # Linux
```

**Option B: Local Server (Recommended)**
```bash
# Python 3
python3 -m http.server 8000

# Node.js
npx http-server -p 8000

# PHP
php -S localhost:8000
```

Then open: `http://localhost:8000`

---

## 🧪 Testing

### Test Backend API

```bash
# Health check
curl http://localhost:3000/api/health

# Convert a floor plan
curl -X POST http://localhost:3000/api/convert \
  -F "floorplan=@test-image.jpg" \
  --output converted.png

# Get image info
curl -X POST http://localhost:3000/api/info \
  -F "floorplan=@test-image.jpg"
```

### Test Frontend

1. Open `index.html`
2. Upload test floor plan
3. Click "Convert to Green & White"
4. Verify:
   - ✅ Text is clear and readable
   - ✅ Colors are Amber Student green & white
   - ✅ Quality is maintained
   - ✅ Download works

---

## 🎨 How It Works

### Architecture

```
┌─────────────┐         ┌─────────────┐         ┌─────────────┐
│   Browser   │────────▶│  Backend    │────────▶│   Sharp.js  │
│  (Frontend) │  Upload │   API       │ Process │  (Quality)  │
│             │◀────────│             │◀────────│             │
└─────────────┘ Download└─────────────┘  Result └─────────────┘
```

### Processing Pipeline

1. **Upload** - User uploads floor plan
2. **API Call** - Frontend sends to backend
3. **Sharp.js Processing**:
   - Convert to grayscale
   - Apply Amber green tint
   - Enhance contrast
   - Sharpen text
   - Normalize
4. **Download** - User gets high-quality result

---

## ⚙️ Configuration

### Backend Configuration

Edit `backend/.env`:

```env
# Server port
PORT=3000

# Environment
NODE_ENV=development

# File upload limit (20MB)
MAX_FILE_SIZE=20971520

# Amber Student brand color
AMBER_GREEN=#00a651

# Processing defaults
DEFAULT_CONTRAST=1.2
DEFAULT_BRIGHTNESS=1.0
DEFAULT_SHARPNESS=2.0
```

### Frontend Configuration

Edit `index.html` line ~250:

```javascript
// API Configuration
const API_URL = 'http://localhost:3000/api';
```

For production, change to your deployed API URL:
```javascript
const API_URL = 'https://api.amber-student.com/api';
```

---

## 🚨 Troubleshooting

### Backend Issues

**Problem:** `npm install` fails
```bash
# Solution: Clear cache and retry
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

**Problem:** Port 3000 already in use
```bash
# Solution: Use different port
PORT=3001 npm start

# Or kill existing process
lsof -i :3000
kill -9 <PID>
```

**Problem:** Sharp installation fails
```bash
# Solution: Rebuild Sharp
npm rebuild sharp

# Or reinstall
npm uninstall sharp
npm install sharp
```

### Frontend Issues

**Problem:** "Failed to fetch" error
```bash
# Solution: Make sure backend is running
cd backend
npm start

# Verify it's running
curl http://localhost:3000/api/health
```

**Problem:** CORS error
```bash
# Solution: Backend already has CORS enabled
# If still issues, check browser console for details
```

**Problem:** Image not converting
```bash
# Solution: Check backend logs
# Look for error messages in terminal where backend is running
```

---

## 📊 Quality Comparison

### Before (Browser-only):
- ⚠️ Text may blur
- ⚠️ Quality degradation
- ⚠️ Limited processing

### After (Sharp.js Backend):
- ✅ Text stays sharp
- ✅ Professional quality
- ✅ Advanced processing
- ✅ Production-ready

---

## 🚀 Deployment

### Development
```bash
# Backend
cd backend && npm start

# Frontend
open index.html
```

### Production

See `backend/README.md` for deployment options:
- DigitalOcean App Platform
- AWS EC2
- Docker
- Heroku

---

## 📈 Next Steps

### For Development:
1. ✅ Test with various floor plans
2. ✅ Adjust settings if needed
3. ✅ Verify quality meets requirements

### For Production:
1. Deploy backend to cloud
2. Update frontend API URL
3. Add authentication (if needed)
4. Set up monitoring
5. Configure backups

---

## 🎯 Usage Workflow

### For Amber Student Team:

1. **Start Backend**
   ```bash
   cd backend && npm start
   ```

2. **Open Frontend**
   ```bash
   open index.html
   ```

3. **Process Floor Plans**
   - Upload floor plan
   - Click "Convert to Green & White"
   - Verify quality
   - Download result

4. **Batch Processing**
   - Use API directly for bulk conversion
   - See `backend/README.md` for batch endpoint

---

## 💡 Tips

### For Best Results:
- Use high-resolution floor plans (min 1200px width)
- Ensure text is clear in original
- Test with sample images first
- Adjust contrast/brightness if needed

### Performance:
- Backend processes images in < 2 seconds
- Can handle files up to 20MB
- Batch processing available for multiple files

---

## 📞 Support

### Common Questions:

**Q: Do I need to install anything?**
A: Yes, Node.js 18+ and npm. Then run `npm install` in backend folder.

**Q: Can I use this offline?**
A: Backend needs to run locally, but no internet required.

**Q: How do I change the green color?**
A: Edit `AMBER_GREEN` in `backend/.env` or use custom color API endpoint.

**Q: Can I process multiple files?**
A: Yes! Use the batch API endpoint. See `backend/README.md`.

---

## ✅ Checklist

Before using in production:

- [ ] Backend installed and running
- [ ] Frontend can connect to backend
- [ ] Test conversion works
- [ ] Quality meets requirements
- [ ] Text is clear and readable
- [ ] Colors match Amber Student brand
- [ ] Download functionality works

---

## 🎉 You're Ready!

Your production-grade floor plan standardizer is set up and ready to use!

**Start converting:**
```bash
# Terminal 1: Backend
cd backend && npm start

# Terminal 2: Frontend
open index.html
```

**Happy converting!** 🏗️✨
