const isFiniteNumber = (value) => typeof value === 'number' && Number.isFinite(value);

export function calculateClamp({
  minWidthPX,
  maxWidthPX,
  minValueSizePX,
  maxValueSizePX,
  pixelsPerRem,
  unitOfMeasurement = 'px',
}) {
  const errors = [];

  if (!isFiniteNumber(minWidthPX) || minWidthPX <= 0) {
    errors.push('minWidthPX must be a finite number greater than 0');
  }
  if (!isFiniteNumber(maxWidthPX) || maxWidthPX <= 0) {
    errors.push('maxWidthPX must be a finite number greater than 0');
  }
  if (!isFiniteNumber(pixelsPerRem) || pixelsPerRem <= 0) {
    errors.push('pixelsPerRem must be a finite number greater than 0');
  }
  if (!isFiniteNumber(minValueSizePX) || minValueSizePX < 0) {
    errors.push('minValueSizePX must be a finite number greater than or equal to 0');
  }
  if (!isFiniteNumber(maxValueSizePX) || maxValueSizePX < 0) {
    errors.push('maxValueSizePX must be a finite number greater than or equal to 0');
  }

  let errorCode = null;
  if (errors.length > 0) {
    errorCode = 'invalidInput';
  } else if (minWidthPX >= maxWidthPX) {
    errorCode = 'minWidthError';
  }

  if (errorCode) {
    return { clampFunc: null, errorCode, isSwap: false };
  }

  const minWidth = minWidthPX / pixelsPerRem;
  const maxWidth = maxWidthPX / pixelsPerRem;
  const isSwap = minValueSizePX > maxValueSizePX;

  const slope = !isSwap
    ? (maxValueSizePX - minValueSizePX) / (maxWidth - minWidth)
    : (minValueSizePX - maxValueSizePX) / (minWidth - maxWidth);
  const yAxisIntersection = !isSwap
    ? -minWidth * slope + minValueSizePX
    : -maxWidth * slope + maxValueSizePX;

  const clampFunc = !isSwap
    ? `clamp(${minValueSizePX}${unitOfMeasurement}, calc(${yAxisIntersection.toFixed(4)}${unitOfMeasurement} + ${(slope * 100).toFixed(4)}vw), ${maxValueSizePX}${unitOfMeasurement})`
    : `clamp(${maxValueSizePX}${unitOfMeasurement}, calc(${(slope * 100).toFixed(4)}vw + ${yAxisIntersection.toFixed(4)}${unitOfMeasurement}), ${minValueSizePX}${unitOfMeasurement})`;

  return { clampFunc, errorCode: null, isSwap };
}
