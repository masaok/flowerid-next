/**
 * Flower labels in the order they appear in the model output.
 * This order must match the training data class order.
 */
export const FLOWER_LABELS = ['daisy', 'dandelion', 'roses', 'sunflowers', 'tulips'];

/**
 * Display names mapping (handles plural to singular for roses/sunflowers/tulips)
 */
export const DISPLAY_NAMES: Record<string, string> = {
  daisy: 'Daisy',
  dandelion: 'Dandelion',
  roses: 'Rose',
  sunflowers: 'Sunflower',
  tulips: 'Tulip',
};

/**
 * Detailed information about each flower type
 */
export interface FlowerInfo {
  name: string;
  emoji: string;
  description: string;
  funFact: string;
  colors: string[];
}

export const FLOWER_INFO: Record<string, FlowerInfo> = {
  daisy: {
    name: 'Daisy',
    emoji: '🌼',
    description: 'Daisies symbolize innocence and purity. They belong to the Asteraceae family, one of the largest flowering plant families.',
    funFact: 'The name "daisy" comes from "day\'s eye" because the flower opens at dawn and closes at dusk.',
    colors: ['white', 'yellow', 'pink'],
  },
  dandelion: {
    name: 'Dandelion',
    emoji: '🌻',
    description: 'Dandelions are completely edible and have been used in traditional medicine for centuries. Every part of the plant is useful.',
    funFact: 'A single dandelion can produce up to 2,000 seeds, each capable of traveling miles on the wind.',
    colors: ['yellow', 'white'],
  },
  roses: {
    name: 'Rose',
    emoji: '🌹',
    description: 'Roses are one of the oldest flowers, with fossils dating back 35 million years. They are symbols of love and beauty worldwide.',
    funFact: 'The world\'s oldest living rose is over 1,000 years old and grows on the wall of the Hildesheim Cathedral in Germany.',
    colors: ['red', 'pink', 'white', 'yellow', 'orange'],
  },
  sunflowers: {
    name: 'Sunflower',
    emoji: '🌻',
    description: 'Sunflowers track the sun across the sky, a behavior called heliotropism. They are native to the Americas.',
    funFact: 'A single sunflower head can contain up to 2,000 seeds and can grow up to 12 feet tall!',
    colors: ['yellow', 'orange', 'red'],
  },
  tulips: {
    name: 'Tulip',
    emoji: '🌷',
    description: 'Tulips were once more valuable than gold during the Dutch Golden Age, causing "Tulip Mania" in the 1630s.',
    funFact: 'Tulip bulbs are edible and were eaten during World War II when food was scarce in the Netherlands.',
    colors: ['red', 'yellow', 'pink', 'purple', 'white', 'orange'],
  },
};

/**
 * Get display-friendly flower info
 */
export function getFlowerInfo(label: string): FlowerInfo | null {
  return FLOWER_INFO[label] || null;
}

/**
 * Get the display name for a label
 */
export function getDisplayName(label: string): string {
  return DISPLAY_NAMES[label] || label;
}
