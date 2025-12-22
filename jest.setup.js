// Jest setup file
import '@testing-library/jest-dom';

// Mock TensorFlow.js for tests
jest.mock('@tensorflow/tfjs', () => ({
  loadGraphModel: jest.fn(),
  browser: {
    fromPixels: jest.fn(),
  },
  image: {
    resizeBilinear: jest.fn(),
  },
  tidy: jest.fn((fn) => fn()),
  zeros: jest.fn(),
}));
