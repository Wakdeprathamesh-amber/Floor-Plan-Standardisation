# Amber Student Floor Plan API - Backend

Production-grade image processing API using Sharp.js for professional quality floor plan standardization.

## 🚀 Quick Start

### 1. Install Dependencies

```bash
cd backend
npm install
```

### 2. Configure Environment

```bash
# Copy example environment file
cp .env.example .env

# Edit .env if needed (defaults are fine for development)
```

### 3. Start Server

```bash
# Development (with auto-reload)
npm run dev

# Production
npm start
```

Server will start on `http://localhost:3000`

## 📡 API Endpoints

### 1. Convert Floor Plan (Main Endpoint)

**POST** `/api/convert`

Convert floor plan to Amber Student green & white theme.

**Request:**
- Method: `POST`
- Content-Type: `multipart/form-data`
- Body:
  - `floorplan` (file, required): Floor plan image
  - `contrast` (number, optional): Contrast level (default: 1.2)
  - `brightness` (number, optional): Brightness level (default: 1.0)
  - `sharpness` (number, optional): Sharpness level (default: 2.0)

**Response:**
- Content-Type: `image/png`
- Body: Processed image file

**Example (curl):**
```bash
curl -X POST http://localhost:3000/api/convert \
  -F "floorplan=@floor-plan.jpg" \
  -F "contrast=1.2" \
  -F "brightness=1.0" \
  --output converted.png
```

**Example (JavaScript):**
```javascript
const formData = new FormData();
formData.append('floorplan', fileInput.files[0]);
formData.append('contrast', '1.2');
formData.append('brightness', '1.0');

const response = await fetch('http://localhost:3000/api/convert', {
  method: 'POST',
  body: formData
});

const blob = await response.blob();
const url = URL.createObjectURL(blob);
```

---

### 2. Custom Color Conversion

**POST** `/api/convert/custom`

Convert with custom colors instead of Amber Student defaults.

**Request:**
- `floorplan` (file, required)
- `primaryColor` (string, optional): Hex color (default: #00a651)
- `backgroundColor` (string, optional): Hex color (default: #ffffff)
- `contrast` (number, optional)
- `brightness` (number, optional)

**Example:**
```bash
curl -X POST http://localhost:3000/api/convert/custom \
  -F "floorplan=@floor-plan.jpg" \
  -F "primaryColor=#00a651" \
  -F "backgroundColor=#ffffff" \
  --output converted.png
```

---

### 3. Batch Conversion

**POST** `/api/convert/batch`

Convert multiple floor plans at once (max 10 files).

**Request:**
- `floorplans` (files, required): Array of floor plan images

**Response:**
```json
{
  "total": 5,
  "successful": 5,
  "failed": 0,
  "results": [
    {
      "index": 0,
      "filename": "floor-plan-1.jpg",
      "success": true,
      "size": 245678,
      "data": "base64_encoded_image..."
    }
  ]
}
```

**Example:**
```bash
curl -X POST http://localhost:3000/api/convert/batch \
  -F "floorplans=@plan1.jpg" \
  -F "floorplans=@plan2.jpg" \
  -F "floorplans=@plan3.jpg"
```

---

### 4. Get Image Info

**POST** `/api/info`

Get image metadata without conversion.

**Request:**
- `floorplan` (file, required)

**Response:**
```json
{
  "filename": "floor-plan.jpg",
  "format": "jpeg",
  "width": 2000,
  "height": 1500,
  "space": "srgb",
  "channels": 3,
  "depth": "uchar",
  "density": 72,
  "hasAlpha": false,
  "size": 456789,
  "sizeKB": "446.08",
  "sizeMB": "0.44"
}
```

---

### 5. Health Check

**GET** `/api/health`

Check if API is running.

**Response:**
```json
{
  "status": "ok",
  "service": "Amber Student Floor Plan API",
  "version": "1.0.0",
  "timestamp": "2024-05-27T12:00:00.000Z",
  "sharp": {
    "sharp": "0.33.2",
    "libvips": "8.14.5"
  }
}
```

## 🔧 Configuration

### Environment Variables

Create `.env` file:

```env
PORT=3000
NODE_ENV=development
MAX_FILE_SIZE=20971520
AMBER_GREEN=#00a651
DEFAULT_CONTRAST=1.2
DEFAULT_BRIGHTNESS=1.0
DEFAULT_SHARPNESS=2.0
```

### File Upload Limits

- **Max file size:** 20MB (configurable)
- **Allowed formats:** JPEG, PNG, WebP
- **Batch limit:** 10 files per request

## 🎨 Image Processing Pipeline

The API uses Sharp.js with the following pipeline:

1. **Color Space Conversion** → sRGB
2. **Grayscale Conversion** → Preserves luminance
3. **Green Tint Application** → Amber Student brand color
4. **Contrast Enhancement** → Better text visibility
5. **Brightness Adjustment** → Optimal viewing
6. **Sharpening** → Text clarity (CRITICAL)
7. **Normalization** → Enhanced details
8. **PNG Output** → High quality, lossless

## 📊 Quality Features

### Text Preservation
- Perceptual luminance calculation
- Adaptive sharpening
- High-quality rendering
- Lossless PNG output

### Performance
- Efficient memory usage
- Fast processing (< 2 seconds per image)
- Batch processing support
- Automatic cleanup

## 🚨 Error Handling

### Common Errors

**400 Bad Request**
- No file uploaded
- Invalid file type
- File too large

**500 Internal Server Error**
- Image processing failed
- Invalid image format
- Corrupted file

### Error Response Format

```json
{
  "error": "Error type",
  "message": "Detailed error message",
  "details": "Stack trace (development only)"
}
```

## 🧪 Testing

### Test with curl

```bash
# Basic conversion
curl -X POST http://localhost:3000/api/convert \
  -F "floorplan=@test-floor-plan.jpg" \
  --output result.png

# Health check
curl http://localhost:3000/api/health

# Image info
curl -X POST http://localhost:3000/api/info \
  -F "floorplan=@test-floor-plan.jpg"
```

### Test with Postman

1. Create new POST request
2. URL: `http://localhost:3000/api/convert`
3. Body → form-data
4. Add key `floorplan` (type: File)
5. Select floor plan image
6. Send
7. Save response as PNG

## 📦 Deployment

### Option 1: DigitalOcean App Platform

```bash
# Push to GitHub
git push origin main

# Deploy via DigitalOcean dashboard
# Select Node.js app
# Set build command: npm install
# Set run command: npm start
```

### Option 2: AWS EC2

```bash
# SSH to EC2 instance
ssh -i key.pem ubuntu@your-ec2-ip

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Clone and setup
git clone your-repo
cd backend
npm install
npm start
```

### Option 3: Docker

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install --production
COPY . .
EXPOSE 3000
CMD ["npm", "start"]
```

```bash
docker build -t amber-floor-plan-api .
docker run -p 3000:3000 amber-floor-plan-api
```

## 🔒 Security

### Production Checklist

- [ ] Set `NODE_ENV=production`
- [ ] Configure CORS properly
- [ ] Add rate limiting
- [ ] Enable HTTPS
- [ ] Set up authentication (if needed)
- [ ] Configure firewall
- [ ] Regular security updates

### CORS Configuration

```javascript
app.use(cors({
  origin: ['https://amber-student.com'],
  methods: ['POST', 'GET'],
  credentials: true
}));
```

## 📈 Monitoring

### Logs

```bash
# View logs
npm start | tee logs/app.log

# Monitor in real-time
tail -f logs/app.log
```

### Metrics to Track

- Request count
- Processing time
- Error rate
- File sizes
- Success rate

## 🆘 Troubleshooting

### Server won't start

```bash
# Check if port is in use
lsof -i :3000

# Kill process
kill -9 <PID>

# Try different port
PORT=3001 npm start
```

### Sharp installation issues

```bash
# Rebuild Sharp
npm rebuild sharp

# Or reinstall
npm uninstall sharp
npm install sharp
```

### Memory issues

```bash
# Increase Node.js memory
NODE_OPTIONS="--max-old-space-size=4096" npm start
```

## 📞 Support

For issues or questions:
1. Check logs for errors
2. Verify image format is supported
3. Test with sample images
4. Check Sharp.js documentation

## 🎉 Ready!

Your production-grade floor plan API is ready to use!

```bash
npm start
```

Then open the frontend and start converting! 🚀
