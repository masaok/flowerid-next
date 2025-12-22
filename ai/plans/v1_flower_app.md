# Flower Identifier - Complete Project Plan

## Project Overview
Build a mobile-first web app that lets users take a photo of a flower and identifies it using machine learning. The entire solution must be 100% free to host and run.

## Tech Stack
- **Frontend:** Next.js 14+ (App Router) with TypeScript
- **Styling:** Tailwind CSS
- **ML Inference:** TensorFlow.js (runs in browser, no backend needed)
- **Model:** MobileNetV3 fine-tuned on flowers dataset
- **Hosting:** Vercel (free tier)

---

## Part 1: Model Training Script

### File: `training/train.py`

Create a standalone Python script that:

1. **Downloads the TensorFlow Flowers dataset**
   - Use `tensorflow_datasets` or download from: https://storage.googleapis.com/download.tensorflow.org/example_images/flower_photos.tgz
   - 5 classes: daisy, dandelion, roses, sunflowers, tulips
   - ~3,670 images total

2. **Preprocesses the data**
   - Resize all images to 224x224
   - Normalize pixel values to [0, 1]
   - Apply data augmentation: random horizontal flip, rotation (±15°), brightness adjustment
   - Split: 80% train, 10% validation, 10% test

3. **Creates the model using transfer learning**
   - Use MobileNetV3-Small pretrained on ImageNet
   - Freeze all base layers
   - Remove the original classification head
   - Add new layers:
     - GlobalAveragePooling2D
     - Dropout(0.2)
     - Dense(5, activation='softmax')

4. **Trains the model**
   - Optimizer: Adam with learning rate 0.001
   - Loss: categorical_crossentropy
   - Metrics: accuracy
   - Train for 10 epochs
   - Use early stopping with patience=3 monitoring val_loss

5. **Evaluates and saves**
   - Print test accuracy
   - Save as TensorFlow SavedModel format

6. **Converts to TensorFlow.js format**
   - Use tensorflowjs_converter to convert SavedModel to tfjs_graph_model
   - Output to `training/tfjs_model/` directory

### File: `training/requirements.txt`
```
tensorflow>=2.15.0
tensorflowjs>=4.17.0
numpy
Pillow
```

### File: `training/README.md`
Instructions to run:
```bash
cd training
pip install -r requirements.txt
python train.py
```

---

## Part 2: Next.js Web Application

### Project Structure
```
flower-identifier/
├── training/
│   ├── train.py
│   ├── requirements.txt
│   ├── README.md
│   └── tfjs_model/          # Generated after training
│       ├── model.json
│       └── group1-shard1of1.bin
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx          # Home page
│   │   ├── camera/
│   │   │   └── page.tsx      # Camera capture page
│   │   └── globals.css
│   ├── components/
│   │   ├── CameraView.tsx    # Camera viewfinder component
│   │   ├── CaptureButton.tsx # Large capture button
│   │   ├── ResultCard.tsx    # Shows prediction results
│   │   └── LoadingSpinner.tsx
│   ├── lib/
│   │   ├── model.ts          # TensorFlow.js model loading & inference
│   │   └── flowers.ts        # Flower metadata (names, descriptions)
│   └── hooks/
│       └── useCamera.ts      # Custom hook for camera access
├── public/
│   ├── tfjs_model/           # Copy model files here for production
│   │   ├── model.json
│   │   └── group1-shard1of1.bin
│   ├── icons/                # PWA icons
│   └── manifest.json         # PWA manifest
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
├── package.json
└── README.md
```

---

## Part 3: Component Specifications

### 1. Home Page (`src/app/page.tsx`)
- Full-screen mobile-friendly layout
- App title: "Flower Identifier"
- Subtitle: "Take a photo to identify any flower"
- Large CTA button: "Open Camera" → navigates to /camera
- Brief instructions or feature list
- Footer: "Powered by AI - Works offline"

### 2. Camera Page (`src/app/camera/page.tsx`)
States to manage:
- `idle` - showing live camera feed
- `captured` - showing captured image with options
- `analyzing` - running inference
- `result` - showing prediction

Flow:
1. On mount, request camera permission and start video stream
2. Show live viewfinder (full screen)
3. User taps capture button → freeze frame, extract image
4. Show preview with "Identify" and "Retake" buttons
5. User taps Identify → run TensorFlow.js inference
6. Show results with confidence scores
7. "Try Another" button to restart

### 3. CameraView Component (`src/components/CameraView.tsx`)
Props:
- `onCapture: (imageData: string) => void`

Features:
- Uses `navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } })`
- Prefer back camera on mobile
- Full-screen video element
- Hidden canvas element for frame capture
- Handle permission denied gracefully with error message

### 4. CaptureButton Component (`src/components/CaptureButton.tsx`)
- Large circular button (72px diameter)
- Positioned at bottom center
- White with subtle shadow
- Press animation (scale down)
- Props: `onClick: () => void`, `disabled?: boolean`

### 5. ResultCard Component (`src/components/ResultCard.tsx`)
Props:
```typescript
interface ResultCardProps {
  imageSrc: string;
  predictions: Array<{
    label: string;
    confidence: number;
  }>;
  onTryAgain: () => void;
}
```

Display:
- Captured image thumbnail
- Primary prediction with large text
- Confidence bar (visual percentage)
- Top 3 predictions list with confidence percentages
- Fun fact or description about the identified flower
- "Try Another Flower" button

### 6. LoadingSpinner Component
- Animated spinner
- Text: "Analyzing flower..."

---

## Part 4: TensorFlow.js Integration

### File: `src/lib/model.ts`

```typescript
// Type definitions
interface Prediction {
  label: string;
  confidence: number;
}

// Functions to implement:

// 1. loadModel()
// - Load model from /tfjs_model/model.json
// - Cache the model instance (singleton pattern)
// - Show loading progress if possible
// - Return the loaded model

// 2. preprocessImage(imageElement: HTMLImageElement): tf.Tensor
// - Resize to 224x224
// - Convert to tensor
// - Normalize to [0, 1]
// - Expand dims to create batch dimension [1, 224, 224, 3]

// 3. predict(imageElement: HTMLImageElement): Promise<Prediction[]>
// - Load model if not loaded
// - Preprocess image
// - Run inference
// - Get top 5 predictions with softmax probabilities
// - Map indices to flower labels
// - Return sorted by confidence descending
// - Dispose tensors to prevent memory leaks
```

### File: `src/lib/flowers.ts`

```typescript
export const FLOWER_LABELS = ['daisy', 'dandelion', 'rose', 'sunflower', 'tulip'];

export const FLOWER_INFO: Record<string, { name: string; emoji: string; description: string }> = {
  daisy: {
    name: 'Daisy',
    emoji: '🌼',
    description: 'Daisies symbolize innocence and purity. They belong to the Asteraceae family.'
  },
  dandelion: {
    name: 'Dandelion',
    emoji: '🌻',
    description: 'Dandelions are completely edible and have been used in medicine for centuries.'
  },
  rose: {
    name: 'Rose',
    emoji: '🌹',
    description: 'Roses are one of the oldest flowers, with fossils dating back 35 million years.'
  },
  sunflower: {
    name: 'Sunflower',
    emoji: '🌻',
    description: 'Sunflowers track the sun across the sky, a behavior called heliotropism.'
  },
  tulip: {
    name: 'Tulip',
    emoji: '🌷',
    description: 'Tulip bulbs were once more valuable than gold during the Dutch Golden Age.'
  }
};
```

---

## Part 5: Custom Hook

### File: `src/hooks/useCamera.ts`

```typescript
interface UseCameraReturn {
  videoRef: RefObject<HTMLVideoElement>;
  canvasRef: RefObject<HTMLCanvasElement>;
  isReady: boolean;
  error: string | null;
  startCamera: () => Promise<void>;
  stopCamera: () => void;
  captureImage: () => string | null; // Returns base64 data URL
}
```

Implementation notes:
- Request permission on `startCamera()`
- Use `facingMode: 'environment'` for back camera
- Fall back to any camera if environment not available
- Handle errors: NotAllowedError, NotFoundError, etc.
- `captureImage()` draws current video frame to canvas and returns data URL
- `stopCamera()` stops all tracks to release camera

---

## Part 6: Styling Guidelines

Use Tailwind CSS with these design principles:

- **Mobile-first:** Design for 375px width, scale up
- **Colors:** 
  - Primary: green-600 (#16a34a)
  - Background: white and gray-50
  - Text: gray-900, gray-600
- **Full-screen camera:** No header/footer during capture
- **Large touch targets:** Minimum 44px for buttons
- **Rounded corners:** Use rounded-2xl for cards
- **Shadows:** Subtle shadows for depth (shadow-lg)
- **Safe areas:** Account for notches with `env(safe-area-inset-*)`

---

## Part 7: PWA Configuration

### File: `public/manifest.json`
```json
{
  "name": "Flower Identifier",
  "short_name": "FlowerID",
  "description": "Identify flowers using AI",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#ffffff",
  "theme_color": "#16a34a",
  "icons": [
    {
      "src": "/icons/icon-192.png",
      "sizes": "192x192",
      "type": "image/png"
    },
    {
      "src": "/icons/icon-512.png",
      "sizes": "512x512",
      "type": "image/png"
    }
  ]
}
```

### Add to layout.tsx head:
- Link to manifest
- Meta tags for theme-color
- Apple touch icon

---

## Part 8: Package Dependencies

```json
{
  "dependencies": {
    "next": "^14.0.0",
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "@tensorflow/tfjs": "^4.17.0"
  },
  "devDependencies": {
    "typescript": "^5.0.0",
    "@types/node": "^20.0.0",
    "@types/react": "^18.2.0",
    "tailwindcss": "^3.4.0",
    "postcss": "^8.4.0",
    "autoprefixer": "^10.4.0"
  }
}
```

---

## Part 9: Development Steps (In Order)

1. **Create Next.js project**
   ```bash
   npx create-next-app@latest flower-identifier --typescript --tailwind --app --src-dir
   ```

2. **Set up project structure** - Create all folders and placeholder files

3. **Install TensorFlow.js** - `npm install @tensorflow/tfjs`

4. **Build the training script** - `training/train.py`

5. **Create the flower metadata** - `src/lib/flowers.ts`

6. **Build the TensorFlow.js integration** - `src/lib/model.ts`

7. **Create the camera hook** - `src/hooks/useCamera.ts`

8. **Build UI components** in this order:
   - LoadingSpinner
   - CaptureButton
   - CameraView
   - ResultCard

9. **Build pages:**
   - Home page
   - Camera page

10. **Add PWA support** - manifest.json, icons

11. **Test on mobile** - Use ngrok or similar for local HTTPS testing

12. **Deploy to Vercel**

---

## Part 10: Testing Checklist

- [ ] Camera permission request works
- [ ] Back camera is preferred on mobile
- [ ] Image capture produces correct dimensions
- [ ] Model loads successfully
- [ ] Inference returns valid predictions
- [ ] Results display correctly
- [ ] "Try Again" flow works
- [ ] Works offline after first load (model cached)
- [ ] PWA installs correctly on mobile
- [ ] No memory leaks (tensors disposed)

---

## Notes for Development

1. **For testing without training:** You can use a pre-trained MobileNetV3 and classify general ImageNet categories first, then swap in the flower model later.

2. **Model file size:** The TensorFlow.js model will be ~5-10MB. Consider adding a loading progress indicator.

3. **HTTPS required:** Camera access requires HTTPS. Use Vercel preview deployments for testing, or localhost (which is exempt).

4. **Memory management:** Always call `tf.dispose()` on tensors after inference to prevent memory leaks.

5. **Error handling:** Gracefully handle:
   - Camera permission denied
   - Model failed to load
   - Inference error
   - No camera available (desktop without webcam)