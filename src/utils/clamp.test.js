import { describe, it, expect } from 'vitest';
import { calculateClamp } from './clamp';

describe('calculateClamp', () => {
  const base = {
    minWidthPX: 320,
    maxWidthPX: 1920,
    minValueSizePX: 16,
    maxValueSizePX: 32,
    pixelsPerRem: 1,
  };

  it('returns a valid clamp string for default values', () => {
    const { clampFunc, errorCode, isSwap } = calculateClamp(base);
    expect(errorCode).toBeNull();
    expect(isSwap).toBe(false);
    expect(clampFunc).toBe('clamp(16px, calc(12.8000px + 1.0000vw), 32px)');
  });

  it('handles swap when min value > max value', () => {
    const { clampFunc, errorCode, isSwap } = calculateClamp({
      ...base,
      minValueSizePX: 32,
      maxValueSizePX: 16,
    });
    expect(errorCode).toBeNull();
    expect(isSwap).toBe(true);
    expect(clampFunc).toBe('clamp(16px, calc(-1.0000vw + 35.2000px), 32px)');
  });

  it('applies pixelsPerRem conversion', () => {
    const { clampFunc } = calculateClamp({
      ...base,
      pixelsPerRem: 16,
      unitOfMeasurement: 'rem',
    });
    expect(clampFunc).toContain('rem');
    expect(clampFunc).not.toBeNull();
  });

  it('returns null clampFunc and minWidthError when min >= max width', () => {
    const { clampFunc, errorCode } = calculateClamp({
      ...base,
      maxWidthPX: 320,
    });
    expect(clampFunc).toBeNull();
    expect(errorCode).toBe('minWidthError');
  });

  it('returns null clampFunc when pixelsPerRem is zero', () => {
    const { clampFunc, errorCode } = calculateClamp({
      ...base,
      pixelsPerRem: 0,
    });
    expect(clampFunc).toBeNull();
    expect(errorCode).toBe('invalidInput');
  });

  it('returns null clampFunc for non-finite inputs', () => {
    const { clampFunc, errorCode } = calculateClamp({
      ...base,
      minWidthPX: NaN,
    });
    expect(clampFunc).toBeNull();
    expect(errorCode).toBe('invalidInput');
  });

  it('returns null clampFunc for negative sizes', () => {
    const { clampFunc, errorCode } = calculateClamp({
      ...base,
      minValueSizePX: -5,
    });
    expect(clampFunc).toBeNull();
    expect(errorCode).toBe('invalidInput');
  });
});
