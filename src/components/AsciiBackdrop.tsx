import { useEffect, useRef } from 'react';

const glyphs = ' .:-=+*#';

// Rasterize the glyphs only when the viewport changes. CSS moves the finished waves.
function drawWave(canvas: HTMLCanvasElement, second: boolean) {
  const ctx = canvas.getContext('2d');
  const { clientWidth: width, clientHeight: height } = canvas;
  if (!ctx || !width || !height) return;

  // Bound the memory used by both layers on high-density screens.
  const scale = Math.min(devicePixelRatio, 1.5, Math.sqrt(1_600_000 / (width * height)));
  canvas.width = Math.round(width * scale);
  canvas.height = Math.round(height * scale);
  ctx.scale(scale, scale);

  const cell = Math.max(width < 600 ? 10 : 12, Math.ceil(Math.sqrt((width * height) / 11000)));
  const gradient = ctx.createLinearGradient(0, 0, width * 0.35, height);
  gradient.addColorStop(0, '#ad79ee');
  gradient.addColorStop(0.42, '#707aff');
  gradient.addColorStop(0.72, '#539cd9');
  gradient.addColorStop(1, '#aa79f6');
  ctx.fillStyle = gradient;
  ctx.font = '600 ' + cell + 'px monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  for (let left = cell / 2; left < width; left += cell) {
    const x = left / width;
    const edge = Math.abs(x * 2 - 1);
    const fade = 0.07 + 0.93 * Math.pow(edge, width < 900 ? 3 : 2);
    const phase = second ? 2.6 : 0.4;
    const crest = 0.5 + 0.21 * Math.sin(x * 5 + phase) + 0.07 * Math.cos(x * 9 - phase);
    const spread = 0.15 + 0.055 * Math.sin(x * 7 - phase);

    for (let top = cell / 2; top < height; top += cell) {
      const y = top / height;
      const distance = (y - crest) / spread;
      const ripple = Math.cos(distance * 6 + x * 8 - phase);
      const density = (0.71 + 0.29 * ripple) / (1 + distance * distance);
      const index = Math.min(glyphs.length - 1, Math.floor(density * glyphs.length));
      if (!index) continue;
      // Fade the outer rows before they can drift into view.
      ctx.globalAlpha = fade * Math.sqrt(density) * Math.min(1, y * 8, (1 - y) * 8);
      ctx.fillText(glyphs[index], left, top);
    }
  }
}

export function AsciiBackdrop() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = ref.current;
    if (!container || !window.CanvasRenderingContext2D) return;
    const layers = container.querySelectorAll('canvas');
    const observer = new ResizeObserver(() => {
      layers.forEach((layer, index) => drawWave(layer, index === 1));
    });
    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="ascii-backdrop" aria-hidden="true">
      <canvas />
      <canvas />
    </div>
  );
}
