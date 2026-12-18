import portrait from '@/assets/images/ganesh-portrait.webp';
import monogram from '../../../docs/logos/iterations/iteration-1.svg?url';
import type { Portfolio } from '@/data/schema';

function surface(width = 800, height = 1125) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  return canvas.getContext('2d')!;
}

async function load(src: string) {
  const image = new Image();
  image.src = src;
  await image.decode();
  return image;
}

export async function printPass(profile: Portfolio['profile']) {
  const [photo, logo] = await Promise.all([
    load(profile.photo || portrait).catch(() => load(portrait)),
    load(monogram),
    document.fonts.load('600 62px Inter'),
    document.fonts.load('500 40px "JetBrains Mono"'),
  ]);
  const strap = surface(192, 300);
  strap.fillStyle = '#15151c';
  strap.fillRect(0, 0, 192, 300);
  strap.drawImage(logo, 17, 71, 158, 158);
  // Bake the weave into the repeat tile instead of shading each thread per frame.
  strap.fillStyle = '#ffffff14';
  for (let y = 0; y < 300; y += 5) strap.fillRect(0, y, 192, 1);
  for (const x of [9, 181]) strap.fillRect(x, 0, 2, 300);

  const paper = '#fcfcfb';
  const ink = '#1b1c32';
  const front = surface();
  front.fillStyle = paper;
  front.fillRect(0, 0, 800, 1125);
  front.save();
  front.beginPath();
  front.roundRect(46, 138, 708, 666, 25);
  front.clip();
  const crop = Math.min(photo.width, photo.height) * (profile.photo ? 1 : 0.72);
  const height = crop * 666 / 708;
  front.drawImage(photo, (photo.width - crop) / 2, (photo.height - height) / 2,
    crop, height, 46, 138, 708, 666);
  front.restore();
  front.fillStyle = '#151519';
  front.font = '600 76px Inter, sans-serif';
  front.fillText(profile.name, 46, 934, 708);
  front.fillStyle = '#444bd7';
  front.font = '500 44px "JetBrains Mono", monospace';
  front.fillText(profile.role, 50, 1022, 606);
  front.fillText('{}', 693, 1022);

  const back = surface();
  back.fillStyle = ink;
  back.fillRect(0, 0, 800, 1125);
  back.fillStyle = '#b8bbff';
  back.font = '500 44px "JetBrains Mono", monospace';
  back.fillText('GET /me', 58, 246);
  back.fillStyle = paper;
  back.font = '600 70px Inter, sans-serif';
  back.fillText(profile.name, 55, 365, 690);
  back.font = '400 48px Inter, sans-serif';
  const lines = profile.focus.split(/,\s*| and /).filter(Boolean);
  (lines.length ? lines : [profile.role]).slice(0, 4).forEach((line, index) => {
    back.fillText(line.charAt(0).toUpperCase() + line.slice(1), 58, 532 + index * 82, 680);
  });
  back.fillStyle = '#ffffff38';
  back.fillRect(58, 898, 684, 2);
  back.fillStyle = '#b8bbff';
  back.font = '500 42px "JetBrains Mono", monospace';
  back.fillText(profile.status || profile.role, 58, 1014, 570);
  back.fillText('{SG}', 639, 1014);
  return { frontImage: front.canvas, backImage: back.canvas, strapImage: strap.canvas };
}
