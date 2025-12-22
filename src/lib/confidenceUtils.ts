/**
 * Centralized thresholds and utilities for confidence/uncertainty metrics.
 * Used to determine if a flower detection is valid.
 */

// Detection thresholds - ALL must be met for a valid detection
export const THRESHOLDS = {
  /** Top prediction must be >= this value */
  confidence: 0.30,
  /** Normalized entropy must be < this value (model must be fairly certain) */
  maxEntropy: 0.80,
  /** Gap between top-2 predictions must be >= this value */
  minMargin: 0.08,
} as const;

// Display thresholds for color coding
export const CONFIDENCE_LEVELS = {
  high: 0.8,
  medium: 0.5,
} as const;

export const ENTROPY_LEVELS = {
  confident: 0.3,
  uncertain: 0.6,
} as const;

export const MARGIN_LEVELS = {
  clear: 0.5,
  weak: 0.2,
} as const;

/**
 * Get the background color class for a confidence value
 */
export function getConfidenceColor(confidence: number): string {
  if (confidence >= CONFIDENCE_LEVELS.high) return 'bg-green-500';
  if (confidence >= CONFIDENCE_LEVELS.medium) return 'bg-yellow-500';
  return 'bg-orange-500';
}

/**
 * Get the text color class for a confidence value
 */
export function getConfidenceTextColor(confidence: number): string {
  if (confidence >= CONFIDENCE_LEVELS.high) return 'text-green-600';
  if (confidence >= CONFIDENCE_LEVELS.medium) return 'text-yellow-600';
  return 'text-orange-600';
}

/**
 * Get human-readable confidence level text
 */
export function getConfidenceText(confidence: number): string {
  if (confidence >= CONFIDENCE_LEVELS.high) return 'High confidence';
  if (confidence >= CONFIDENCE_LEVELS.medium) return 'Medium confidence';
  return 'Low confidence';
}

/**
 * Get the color class for entropy-based certainty (inverse relationship)
 */
export function getCertaintyColor(normalizedEntropy: number): string {
  if (normalizedEntropy < ENTROPY_LEVELS.confident) return 'bg-green-500';
  if (normalizedEntropy < ENTROPY_LEVELS.uncertain) return 'bg-yellow-500';
  return 'bg-red-500';
}

/**
 * Get the text color class for entropy-based certainty
 */
export function getCertaintyTextColor(normalizedEntropy: number): string {
  if (normalizedEntropy < ENTROPY_LEVELS.confident) return 'text-green-600';
  if (normalizedEntropy < ENTROPY_LEVELS.uncertain) return 'text-yellow-600';
  return 'text-red-600';
}

/**
 * Get human-readable certainty text based on entropy
 */
export function getCertaintyText(normalizedEntropy: number): string {
  if (normalizedEntropy < ENTROPY_LEVELS.confident) return 'Model is confident in its prediction';
  if (normalizedEntropy < ENTROPY_LEVELS.uncertain) return 'Model has some uncertainty';
  return 'Model is guessing';
}

/**
 * Get the color class for decision margin
 */
export function getMarginColor(margin: number): string {
  if (margin > MARGIN_LEVELS.clear) return 'bg-green-500';
  if (margin > MARGIN_LEVELS.weak) return 'bg-yellow-500';
  return 'bg-red-500';
}

/**
 * Get the text color class for decision margin
 */
export function getMarginTextColor(margin: number): string {
  if (margin > MARGIN_LEVELS.clear) return 'text-green-600';
  if (margin > MARGIN_LEVELS.weak) return 'text-yellow-600';
  return 'text-red-600';
}

/**
 * Check if a detection passes all confidence criteria
 */
export function isValidDetection(
  confidence: number,
  normalizedEntropy: number,
  margin: number
): boolean {
  return (
    confidence >= THRESHOLDS.confidence &&
    normalizedEntropy < THRESHOLDS.maxEntropy &&
    margin >= THRESHOLDS.minMargin
  );
}

/**
 * Get detection criteria status for display
 */
export function getDetectionCriteria(
  confidence: number,
  normalizedEntropy: number,
  margin: number
): { confidence: boolean; certainty: boolean; margin: boolean } {
  return {
    confidence: confidence >= THRESHOLDS.confidence,
    certainty: normalizedEntropy < THRESHOLDS.maxEntropy,
    margin: margin >= THRESHOLDS.minMargin,
  };
}
