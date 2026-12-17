// Ordered dithering separates neighboring pixels along the moving edge.
const BAYER = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
];

export function pixelReveal(width: number, height: number, x: number, y: number): Keyframe[] {
  const size = Math.max(11, Math.ceil(Math.max(width, height) / 88));
  const rows = Math.ceil(height / size);
  const columns = Math.ceil(width / size);
  const steps = 38;
  const spread = Math.min(10, Math.min(rows, columns) * 0.2);
  const order = new Float32Array(rows * columns);
  let reach = 0;

  // Each tile switches exactly once, with the nearest pixels changing first.
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < columns; col++) {
      const distance = Math.hypot(col + 0.5 - x / size, row + 0.5 - y / size);
      const delay = BAYER[row % 4][col % 4] / 16;
      const threshold = distance + delay * Math.min(distance, spread);
      order[row * columns + col] = threshold;
      reach = Math.max(reach, threshold);
    }
  }

  return Array.from({ length: steps + 1 }, (_, frame) => {
    if (frame === steps) return { clipPath: 'none' };
    const t = frame / steps;
    const radius = reach * t * (1.28 - 0.28 * t);
    let path = '';

    // Combine adjacent pixels into runs on a single snapshot.
    for (let row = 0; row < rows; row++) {
      const offset = row * columns;
      let col = 0;
      while (col < columns) {
        if (order[offset + col] >= radius) {
          col++;
          continue;
        }
        const start = col++;
        while (col < columns && order[offset + col] < radius) col++;
        path += `M${start * size} ${row * size}H${col * size}v${size}H${start * size}Z`;
      }
    }

    return { clipPath: `path("${path || 'M0 0Z'}")`, easing: 'steps(1, end)' };
  });
}
