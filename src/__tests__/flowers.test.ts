import {
  FLOWER_LABELS,
  FLOWER_INFO,
  getFlowerInfo,
  getDisplayName,
} from '@/lib/flowers';

describe('flowers.ts', () => {
  describe('FLOWER_LABELS', () => {
    it('should contain exactly 5 flower types', () => {
      expect(FLOWER_LABELS).toHaveLength(5);
    });

    it('should contain all expected flower labels', () => {
      expect(FLOWER_LABELS).toContain('daisy');
      expect(FLOWER_LABELS).toContain('dandelion');
      expect(FLOWER_LABELS).toContain('roses');
      expect(FLOWER_LABELS).toContain('sunflowers');
      expect(FLOWER_LABELS).toContain('tulips');
    });
  });

  describe('FLOWER_INFO', () => {
    it('should have info for all flower labels', () => {
      FLOWER_LABELS.forEach((label) => {
        expect(FLOWER_INFO[label]).toBeDefined();
      });
    });

    it('should have required properties for each flower', () => {
      Object.values(FLOWER_INFO).forEach((info) => {
        expect(info).toHaveProperty('name');
        expect(info).toHaveProperty('emoji');
        expect(info).toHaveProperty('description');
        expect(info).toHaveProperty('funFact');
        expect(info).toHaveProperty('colors');
        expect(Array.isArray(info.colors)).toBe(true);
      });
    });
  });

  describe('getFlowerInfo', () => {
    it('should return flower info for valid label', () => {
      const info = getFlowerInfo('daisy');
      expect(info).not.toBeNull();
      expect(info?.name).toBe('Daisy');
    });

    it('should return null for invalid label', () => {
      const info = getFlowerInfo('cactus');
      expect(info).toBeNull();
    });
  });

  describe('getDisplayName', () => {
    it('should return display name for valid label', () => {
      expect(getDisplayName('daisy')).toBe('Daisy');
      expect(getDisplayName('roses')).toBe('Rose');
      expect(getDisplayName('sunflowers')).toBe('Sunflower');
    });

    it('should return original label for unknown label', () => {
      expect(getDisplayName('unknown')).toBe('unknown');
    });
  });
});
