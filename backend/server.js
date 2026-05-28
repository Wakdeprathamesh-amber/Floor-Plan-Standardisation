/**
 * Amber Student Floor Plan Standardizer API
 * Production-grade image processing with Sharp.js
 */

const express = require('express');
const sharp = require('sharp');
const multer = require('multer');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();

// Configuration
const PORT = process.env.PORT || 3000;
const MAX_FILE_SIZE = 20 * 1024 * 1024; // 20MB

// Amber Student Fixed 7-Color Palette for Room Types
// Maximum 7 room types supported with distinct colors
const COLOR_SCHEME = {
  // Room type colors (7 distinct Amber-branded colors)
  roomType1: { r: 126, g: 161, b: 101 },  // #7EA165 - Sage Green
  roomType2: { r: 42, g: 91, b: 55 },     // #2A5B37 - Dark Green
  roomType3: { r: 212, g: 221, b: 177 },  // #D4DDB1 - Light Beige
  roomType4: { r: 251, g: 215, b: 100 },  // #FBD764 - Yellow
  roomType5: { r: 163, g: 209, b: 198 },  // #A3D1C6 - Mint/Aqua
  roomType6: { r: 39, g: 185, b: 168 },   // #27B9A8 - Teal
  roomType7: { r: 242, g: 174, b: 144 },  // #F2AE90 - Coral/Peach
  
  // Structural colors
  structural: { r: 150, g: 150, b: 150 }, // Gray - Circulation/structure
  white: { r: 255, g: 255, b: 255 },      // White - Lift cores
  border: { r: 80, g: 80, b: 80 }         // Dark gray - Borders/text
};

// Middleware
app.use(cors());
app.use(express.json());

// File upload configuration
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: MAX_FILE_SIZE,
  },
  fileFilter: (req, file, cb) => {
    // Accept common image types and be more lenient
    const allowedTypes = [
      'image/jpeg', 
      'image/jpg', 
      'image/png', 
      'image/webp',
      'image/gif',
      'image/bmp',
      'image/tiff',
      'application/pdf' // PDFs are common for floor plans
    ];
    
    // Also check file extension as fallback
    const ext = file.originalname.toLowerCase().split('.').pop();
    const allowedExts = ['jpg', 'jpeg', 'png', 'webp', 'gif', 'bmp', 'tiff', 'pdf'];
    
    if (allowedTypes.includes(file.mimetype) || allowedExts.includes(ext)) {
      cb(null, true);
    } else {
      cb(new Error(`Invalid file type: ${file.mimetype}. Allowed: JPEG, PNG, WebP, PDF, GIF, BMP, TIFF`));
    }
  },
});

/**
 * Main conversion endpoint
 * Converts floor plan to Amber Student green & white theme
 * Preserves quality, text, and all details
 */
app.post('/api/convert', upload.single('floorplan'), async (req, res) => {
  try {
    if (!req.file) {
      console.error('❌ No file uploaded');
      return res.status(400).json({ 
        error: 'No file uploaded',
        message: 'Please upload a floor plan image' 
      });
    }

    console.log(`📥 Processing: ${req.file.originalname}`);
    console.log(`   Size: ${(req.file.size / 1024).toFixed(2)} KB`);
    console.log(`   Type: ${req.file.mimetype}`);

    // Get optional parameters
    const contrast = parseFloat(req.body.contrast) || 1.2;
    const brightness = parseFloat(req.body.brightness) || 0.95;  // Slightly darker to match reference
    const sharpness = parseFloat(req.body.sharpness) || 2.0;
    const saturation = parseFloat(req.body.saturation) || 0.7;

    console.log(`   Settings: contrast=${contrast}, brightness=${brightness}, sharpness=${sharpness}, saturation=${saturation}`);

    // Process image with Sharp - Smart 7-color room type detection
    const processedBuffer = await sharp(req.file.buffer)
      .metadata()
      .then(async metadata => {
        console.log(`Image: ${metadata.width}x${metadata.height}, format: ${metadata.format}`);
        
        // Get raw pixel data for intelligent color mapping
        const { data, info } = await sharp(req.file.buffer)
          .raw()
          .toBuffer({ resolveWithObject: true });
        
        // Step 1: Detect distinct color regions in original image
        console.log('   Detecting distinct room colors...');
        const distinctColors = detectDistinctRoomColors(data, info.width, info.height);
        console.log(`   Found ${distinctColors.length} distinct room types`);
        
        // Step 2: Map each detected color to one of 7 Amber colors
        const colorMapping = mapToAmber7Colors(distinctColors);
        
        // Step 3: Apply color mapping to preserve room differentiation
        const mappedData = Buffer.alloc(data.length);
        
        for (let i = 0; i < data.length; i += 3) {
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];
          
          // Calculate brightness (luminance)
          const pixelBrightness = (r * 0.299 + g * 0.587 + b * 0.114);
          
          let targetColor;
          
          // Classify pixel type
          if (pixelBrightness > 250) {
            // Very bright -> White (lift cores, empty spaces)
            targetColor = COLOR_SCHEME.white;
          } else if (pixelBrightness < 50) {
            // Very dark -> Border (text, lines, outlines)
            targetColor = COLOR_SCHEME.border;
          } else if (pixelBrightness < 100) {
            // Dark -> Structural (corridors, walls)
            targetColor = COLOR_SCHEME.structural;
          } else {
            // Room areas -> Find closest detected color and map to Amber
            const closestColorIndex = findClosestColor(r, g, b, distinctColors);
            targetColor = colorMapping[closestColorIndex];
          }
          
          mappedData[i] = targetColor.r;
          mappedData[i + 1] = targetColor.g;
          mappedData[i + 2] = targetColor.b;
        }
        
        // Create image from mapped data
        return sharp(mappedData, {
          raw: {
            width: info.width,
            height: info.height,
            channels: 3
          }
        })
          // Reduce saturation for softer, more muted colors
          .modulate({
            brightness: brightness,
            saturation: saturation
          })
          
          // Enhance contrast for text visibility
          .linear(contrast, -(128 * contrast) + 128)
          
          // Sharpen for text clarity (CRITICAL for quality)
          .sharpen({
            sigma: sharpness,
            m1: 1.0,
            m2: 0.7
          })
          
          // Output as high-quality PNG
          .png({
            quality: 100,
            compressionLevel: 6,
            adaptiveFiltering: true
          })
          
          .toBuffer();
      });

/**
 * Detect distinct room colors in the original image
 * Returns up to 7 distinct colors representing different room types
 */
function detectDistinctRoomColors(data, width, height) {
  const colorSamples = [];
  const sampleRate = 100; // Sample every 100th pixel for performance
  
  // Sample pixels from room areas (medium brightness)
  for (let i = 0; i < data.length; i += sampleRate * 3) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    const brightness = (r * 0.299 + g * 0.587 + b * 0.114);
    
    // Only sample room area pixels (not too bright, not too dark)
    if (brightness > 100 && brightness < 250) {
      colorSamples.push({ r, g, b, count: 1 });
    }
  }
  
  if (colorSamples.length === 0) {
    // Fallback to default color
    return [{ r: 126, g: 161, b: 101 }];
  }
  
  // Cluster similar colors together (simplified k-means)
  const clusters = [];
  const maxClusters = 7; // Maximum 7 room types
  const colorThreshold = 60; // How different colors need to be
  
  for (const sample of colorSamples) {
    let addedToCluster = false;
    
    // Try to add to existing cluster
    for (const cluster of clusters) {
      const distance = colorDistance(sample, cluster);
      if (distance < colorThreshold) {
        // Update cluster average
        const totalCount = cluster.count + 1;
        cluster.r = (cluster.r * cluster.count + sample.r) / totalCount;
        cluster.g = (cluster.g * cluster.count + sample.g) / totalCount;
        cluster.b = (cluster.b * cluster.count + sample.b) / totalCount;
        cluster.count = totalCount;
        addedToCluster = true;
        break;
      }
    }
    
    // Create new cluster if needed
    if (!addedToCluster && clusters.length < maxClusters) {
      clusters.push({ ...sample });
    }
  }
  
  // Sort by frequency (most common first)
  clusters.sort((a, b) => b.count - a.count);
  
  return clusters.map(c => ({ r: Math.round(c.r), g: Math.round(c.g), b: Math.round(c.b) }));
}

/**
 * Map detected colors to Amber 7-color palette
 * Preserves differentiation while applying brand colors
 */
function mapToAmber7Colors(detectedColors) {
  const amberPalette = [
    COLOR_SCHEME.roomType1, // Sage Green
    COLOR_SCHEME.roomType2, // Dark Green
    COLOR_SCHEME.roomType3, // Light Beige
    COLOR_SCHEME.roomType4, // Yellow
    COLOR_SCHEME.roomType5, // Mint/Aqua
    COLOR_SCHEME.roomType6, // Teal
    COLOR_SCHEME.roomType7  // Coral/Peach
  ];
  
  const mapping = {};
  
  detectedColors.forEach((color, index) => {
    // Map based on original color characteristics
    const hue = rgbToHue(color.r, color.g, color.b);
    const saturation = rgbToSaturation(color.r, color.g, color.b);
    const brightness = (color.r * 0.299 + color.g * 0.587 + color.b * 0.114);
    
    // Assign Amber color based on hue and characteristics
    if (hue >= 0 && hue < 30) {
      // Red/Orange -> Coral
      mapping[index] = COLOR_SCHEME.roomType7;
    } else if (hue >= 30 && hue < 70) {
      // Yellow/Orange -> Yellow
      mapping[index] = COLOR_SCHEME.roomType4;
    } else if (hue >= 70 && hue < 150) {
      // Green/Yellow-Green
      if (brightness > 180) {
        mapping[index] = COLOR_SCHEME.roomType3; // Light Beige
      } else if (saturation > 0.3) {
        mapping[index] = COLOR_SCHEME.roomType1; // Sage Green
      } else {
        mapping[index] = COLOR_SCHEME.roomType2; // Dark Green
      }
    } else if (hue >= 150 && hue < 200) {
      // Cyan/Aqua -> Mint or Teal
      if (brightness > 180) {
        mapping[index] = COLOR_SCHEME.roomType5; // Mint/Aqua
      } else {
        mapping[index] = COLOR_SCHEME.roomType6; // Teal
      }
    } else if (hue >= 200 && hue < 280) {
      // Blue -> Teal
      mapping[index] = COLOR_SCHEME.roomType6;
    } else {
      // Purple/Magenta -> Coral
      mapping[index] = COLOR_SCHEME.roomType7;
    }
  });
  
  return mapping;
}

/**
 * Find closest detected color for a pixel
 */
function findClosestColor(r, g, b, detectedColors) {
  let minDistance = Infinity;
  let closestIndex = 0;
  
  detectedColors.forEach((color, index) => {
    const distance = colorDistance({ r, g, b }, color);
    if (distance < minDistance) {
      minDistance = distance;
      closestIndex = index;
    }
  });
  
  return closestIndex;
}

/**
 * Calculate Euclidean distance between two colors
 */
function colorDistance(c1, c2) {
  const dr = c1.r - c2.r;
  const dg = c1.g - c2.g;
  const db = c1.b - c2.b;
  return Math.sqrt(dr * dr + dg * dg + db * db);
}

/**
 * Convert RGB to Hue (0-360 degrees)
 */
function rgbToHue(r, g, b) {
  r /= 255;
  g /= 255;
  b /= 255;
  
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const delta = max - min;
  
  if (delta === 0) return 0;
  
  let hue;
  if (max === r) {
    hue = ((g - b) / delta) % 6;
  } else if (max === g) {
    hue = (b - r) / delta + 2;
  } else {
    hue = (r - g) / delta + 4;
  }
  
  hue = Math.round(hue * 60);
  if (hue < 0) hue += 360;
  
  return hue;
}

/**
 * Calculate saturation from RGB
 */
function rgbToSaturation(r, g, b) {
  r /= 255;
  g /= 255;
  b /= 255;
  
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  
  if (max === 0) return 0;
  
  return (max - min) / max;
}

    // Set response headers
    res.set({
      'Content-Type': 'image/png',
      'Content-Disposition': `attachment; filename="amber-${Date.now()}.png"`,
      'X-Processing-Time': Date.now(),
    });

    console.log(`✓ Conversion successful: ${(processedBuffer.length / 1024).toFixed(2)} KB`);
    
    res.send(processedBuffer);

  } catch (error) {
    console.error('Conversion error:', error);
    
    res.status(500).json({
      error: 'Conversion failed',
      message: error.message,
      details: process.env.NODE_ENV === 'development' ? error.stack : undefined
    });
  }
});

/**
 * Advanced conversion with custom colors
 */
app.post('/api/convert/custom', upload.single('floorplan'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    // Parse custom colors (hex format)
    const primaryHex = req.body.primaryColor || '#C8D97A';
    const secondaryHex = req.body.secondaryColor || '#F5EDD6';
    const structuralHex = req.body.structuralColor || '#8B8B8B';
    
    // Convert hex to RGB
    const hexToRgb = (hex) => {
      const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
      return result ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16)
      } : COLOR_SCHEME.primary;
    };

    const customScheme = {
      primary: hexToRgb(primaryHex),
      secondary: hexToRgb(secondaryHex),
      structural: hexToRgb(structuralHex),
      white: { r: 255, g: 255, b: 255 },
      border: { r: 180, g: 180, b: 180 }
    };

    const contrast = parseFloat(req.body.contrast) || 1.2;
    const brightness = parseFloat(req.body.brightness) || 1.0;

    // Get raw pixel data for intelligent color mapping
    const { data, info } = await sharp(req.file.buffer)
      .raw()
      .toBuffer({ resolveWithObject: true });
    
    // Map colors based on brightness levels
    const mappedData = Buffer.alloc(data.length);
    
    for (let i = 0; i < data.length; i += 3) {
      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];
      
      const brightnessVal = (r * 0.299 + g * 0.587 + b * 0.114);
      
      let targetColor;
      if (brightnessVal > 240) targetColor = customScheme.white;
      else if (brightnessVal > 200) targetColor = customScheme.secondary;
      else if (brightnessVal > 150) targetColor = customScheme.primary;
      else if (brightnessVal > 80) targetColor = customScheme.structural;
      else targetColor = customScheme.border;
      
      mappedData[i] = targetColor.r;
      mappedData[i + 1] = targetColor.g;
      mappedData[i + 2] = targetColor.b;
    }

    const processedBuffer = await sharp(mappedData, {
      raw: { width: info.width, height: info.height, channels: 3 }
    })
      .linear(contrast, -(128 * contrast) + 128)
      .modulate({ brightness })
      .sharpen({ sigma: 2, m1: 1.0, m2: 0.7 })
      .png({ quality: 100 })
      .toBuffer();

    res.set('Content-Type', 'image/png');
    res.send(processedBuffer);

  } catch (error) {
    console.error('Custom conversion error:', error);
    res.status(500).json({ error: 'Conversion failed', message: error.message });
  }
});

/**
 * Batch conversion endpoint
 */
app.post('/api/convert/batch', upload.array('floorplans', 10), async (req, res) => {
  try {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ error: 'No files uploaded' });
    }

    console.log(`Batch processing ${req.files.length} files...`);

    const results = await Promise.all(
      req.files.map(async (file, index) => {
        try {
          // Get raw pixel data
          const { data, info } = await sharp(file.buffer)
            .raw()
            .toBuffer({ resolveWithObject: true });
          
          // Map colors
          const mappedData = Buffer.alloc(data.length);
          for (let i = 0; i < data.length; i += 3) {
            const brightness = (data[i] * 0.299 + data[i + 1] * 0.587 + data[i + 2] * 0.114);
            let targetColor;
            if (brightness > 240) targetColor = COLOR_SCHEME.white;
            else if (brightness > 200) targetColor = COLOR_SCHEME.secondary;
            else if (brightness > 150) targetColor = COLOR_SCHEME.primary;
            else if (brightness > 80) targetColor = COLOR_SCHEME.structural;
            else targetColor = COLOR_SCHEME.border;
            
            mappedData[i] = targetColor.r;
            mappedData[i + 1] = targetColor.g;
            mappedData[i + 2] = targetColor.b;
          }

          const buffer = await sharp(mappedData, {
            raw: { width: info.width, height: info.height, channels: 3 }
          })
            .linear(1.2, -(128 * 1.2) + 128)
            .sharpen({ sigma: 2, m1: 1.0, m2: 0.7 })
            .png({ quality: 100 })
            .toBuffer();

          return {
            index,
            filename: file.originalname,
            success: true,
            size: buffer.length,
            data: buffer.toString('base64')
          };
        } catch (error) {
          return {
            index,
            filename: file.originalname,
            success: false,
            error: error.message
          };
        }
      })
    );

    const successful = results.filter(r => r.success).length;
    console.log(`✓ Batch complete: ${successful}/${req.files.length} successful`);

    res.json({
      total: req.files.length,
      successful,
      failed: req.files.length - successful,
      results
    });

  } catch (error) {
    console.error('Batch conversion error:', error);
    res.status(500).json({ error: 'Batch conversion failed', message: error.message });
  }
});

/**
 * Health check endpoint
 */
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    service: 'Amber Student Floor Plan API',
    version: '1.0.0',
    timestamp: new Date().toISOString(),
    sharp: sharp.versions
  });
});

/**
 * Get image info without conversion
 */
app.post('/api/info', upload.single('floorplan'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    const metadata = await sharp(req.file.buffer).metadata();
    
    res.json({
      filename: req.file.originalname,
      format: metadata.format,
      width: metadata.width,
      height: metadata.height,
      space: metadata.space,
      channels: metadata.channels,
      depth: metadata.depth,
      density: metadata.density,
      hasAlpha: metadata.hasAlpha,
      size: req.file.size,
      sizeKB: (req.file.size / 1024).toFixed(2),
      sizeMB: (req.file.size / (1024 * 1024)).toFixed(2)
    });

  } catch (error) {
    console.error('Info error:', error);
    res.status(500).json({ error: 'Failed to get image info', message: error.message });
  }
});

/**
 * Error handling middleware
 */
app.use((error, req, res, next) => {
  if (error instanceof multer.MulterError) {
    if (error.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).json({
        error: 'File too large',
        message: `Maximum file size is ${MAX_FILE_SIZE / (1024 * 1024)}MB`
      });
    }
  }
  
  console.error('Unhandled error:', error);
  res.status(500).json({
    error: 'Internal server error',
    message: error.message
  });
});

/**
 * 404 handler
 */
app.use((req, res) => {
  res.status(404).json({
    error: 'Not found',
    message: 'Endpoint not found',
    availableEndpoints: [
      'POST /api/convert',
      'POST /api/convert/custom',
      'POST /api/convert/batch',
      'POST /api/info',
      'GET /api/health'
    ]
  });
});

/**
 * Start server
 */
app.listen(PORT, () => {
  console.log('╔══════════════════════════════════════════════════════════╗');
  console.log('║                                                          ║');
  console.log('║     Amber Student Floor Plan API - RUNNING ✓            ║');
  console.log('║                                                          ║');
  console.log('╚══════════════════════════════════════════════════════════╝');
  console.log('');
  console.log(`🚀 Server: http://localhost:${PORT}`);
  console.log(`📊 Health: http://localhost:${PORT}/api/health`);
  console.log(`🎨 Convert: POST http://localhost:${PORT}/api/convert`);
  console.log('');
  console.log('Ready to process floor plans! 🏗️');
  console.log('');
});

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('SIGTERM received, shutting down gracefully...');
  process.exit(0);
});

module.exports = app;
