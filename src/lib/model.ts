import * as tf from '@tensorflow/tfjs';
import { FLOWER_LABELS } from './flowers';

const MODEL_PATH = '/tfjs_model/model.json';
const IMG_SIZE = 224;

/**
 * Prediction result with label and confidence score
 */
export interface Prediction {
  label: string;
  confidence: number;
}

/**
 * Extended prediction results with uncertainty metrics
 */
export interface PredictionResults {
  predictions: Prediction[];
  /** Shannon entropy - higher means more uncertain (max ~1.6 for 5 classes) */
  entropy: number;
  /** Normalized entropy (0-1 scale, 1 = maximum uncertainty) */
  normalizedEntropy: number;
  /** Difference between top-1 and top-2 confidence */
  margin: number;
}

/**
 * Model loading state
 */
export interface ModelState {
  isLoading: boolean;
  isLoaded: boolean;
  error: string | null;
  progress: number;
}

// Singleton model instance
let modelInstance: tf.GraphModel | null = null;
let loadingPromise: Promise<tf.GraphModel> | null = null;

/**
 * Load the TensorFlow.js model from the public directory.
 * Uses singleton pattern to avoid loading multiple times.
 *
 * @returns Promise resolving to the loaded model
 */
export async function loadModel(
  onProgress?: (progress: number) => void
): Promise<tf.GraphModel> {
  // Return existing instance if already loaded
  if (modelInstance) {
    return modelInstance;
  }

  // Return existing loading promise if in progress
  if (loadingPromise) {
    return loadingPromise;
  }

  // Start loading
  loadingPromise = (async () => {
    try {
      console.log('Loading flower classification model...');

      const model = await tf.loadGraphModel(MODEL_PATH, {
        onProgress: (fraction) => {
          console.log(`Loading: ${(fraction * 100).toFixed(0)}%`);
          onProgress?.(fraction);
        },
      });

      // Warm up the model with a dummy prediction
      // This helps reduce latency on the first real prediction
      const warmupTensor = tf.zeros([1, IMG_SIZE, IMG_SIZE, 3]);
      await model.predict(warmupTensor);
      warmupTensor.dispose();

      console.log('Model loaded successfully!');
      modelInstance = model;
      return model;
    } catch (error) {
      loadingPromise = null;
      throw error;
    }
  })();

  return loadingPromise;
}

/**
 * Check if the model is loaded
 */
export function isModelLoaded(): boolean {
  return modelInstance !== null;
}

/**
 * Calculate Shannon entropy from probability distribution.
 * Higher entropy = more uncertainty (model is confused).
 * For 5 classes: max entropy = log2(5) ≈ 2.32
 */
function calculateEntropy(probabilities: number[]): number {
  let entropy = 0;
  for (const p of probabilities) {
    if (p > 0) {
      entropy -= p * Math.log2(p);
    }
  }
  return entropy;
}

/**
 * Preprocess an image element for model input.
 *
 * @param imageElement - HTML image element or canvas with the flower image
 * @returns Preprocessed tensor ready for model input
 */
function preprocessImage(
  imageElement: HTMLImageElement | HTMLCanvasElement
): tf.Tensor4D {
  return tf.tidy(() => {
    // Convert to tensor
    let tensor = tf.browser.fromPixels(imageElement);

    // Resize to model input size (224x224)
    tensor = tf.image.resizeBilinear(tensor, [IMG_SIZE, IMG_SIZE]);

    // Keep values in [0, 255] range as float32
    // The model has a Rescaling layer that converts to [-1, 1] for MobileNetV2
    tensor = tensor.toFloat();

    // Add batch dimension: [224, 224, 3] -> [1, 224, 224, 3]
    return tensor.expandDims(0) as tf.Tensor4D;
  });
}

/**
 * Run inference on an image and get flower predictions with uncertainty metrics.
 *
 * @param imageElement - HTML image element with the flower photo
 * @returns Extended prediction results with entropy and margin
 */
export async function predict(
  imageElement: HTMLImageElement | HTMLCanvasElement
): Promise<PredictionResults> {
  // Ensure model is loaded
  const model = await loadModel();

  // Preprocess and run inference
  const rawPredictions = tf.tidy(() => {
    const inputTensor = preprocessImage(imageElement);
    const outputTensor = model.predict(inputTensor) as tf.Tensor;

    // Get probabilities (already softmax from model)
    return outputTensor.dataSync();
  });

  // Calculate uncertainty metrics
  const probabilities = Array.from(rawPredictions);
  const entropy = calculateEntropy(probabilities);
  const maxEntropy = Math.log2(FLOWER_LABELS.length); // ~2.32 for 5 classes
  const normalizedEntropy = entropy / maxEntropy;

  // Map to labels and sort by confidence
  const predictions: Prediction[] = FLOWER_LABELS.map((label, index) => ({
    label,
    confidence: rawPredictions[index],
  }));

  // Sort descending by confidence
  predictions.sort((a, b) => b.confidence - a.confidence);

  // Calculate margin between top-1 and top-2
  const margin = predictions.length >= 2
    ? predictions[0].confidence - predictions[1].confidence
    : predictions[0]?.confidence ?? 0;

  return {
    predictions,
    entropy,
    normalizedEntropy,
    margin,
  };
}

/**
 * Get the top N predictions
 */
export async function getTopPredictions(
  imageElement: HTMLImageElement | HTMLCanvasElement,
  n: number = 3
): Promise<Prediction[]> {
  const results = await predict(imageElement);
  return results.predictions.slice(0, n);
}

/**
 * Dispose of the model to free memory
 */
export function disposeModel(): void {
  if (modelInstance) {
    modelInstance.dispose();
    modelInstance = null;
    loadingPromise = null;
    console.log('Model disposed');
  }
}
