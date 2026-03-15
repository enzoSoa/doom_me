export function angleToVector(degree, length) {
  const rad = degree * Math.PI / 180;

  return {
    x: Math.cos(rad) * length,
    y: Math.sin(rad) * length,
  };
}
