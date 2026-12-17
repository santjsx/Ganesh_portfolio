import { useEffect, useRef, useState } from 'react';
import Cropper, { type Area } from 'react-easy-crop';
import { ImagePlus, RotateCcw, ZoomIn, ZoomOut, X } from 'lucide-react';
import { ProfileAvatar } from '@/components/profile/ProfileAvatar';
import type { Portfolio } from '@/data/schema';
import { message } from './api';

async function decode(file: File) {
  if (!['image/jpeg', 'image/webp', 'image/png'].includes(file.type) || !file.size)
    throw new Error('Choose a JPEG, PNG or WebP image.');
  if (file.size > 12 * 1024 * 1024) throw new Error('Choose a file under 12 MB.');
  const image = new Image();
  const url = URL.createObjectURL(file);
  image.src = url;
  try {
    await image.decode();
    if (Math.min(image.naturalWidth, image.naturalHeight) < 128)
      throw new Error('Use an image at least 128 pixels on each side.');
    if (image.naturalWidth * image.naturalHeight > 40000000)
      throw new Error('Choose an image under 40 megapixels.');
    return image;
  } catch (err) {
    URL.revokeObjectURL(url);
    throw err instanceof DOMException
      ? new Error('Cannot open this image. Try a different file.')
      : err;
  }
}

export function cropPhoto(image: HTMLImageElement, area: Area) {
  const size = Math.min(area.width, area.height, image.naturalWidth, image.naturalHeight);
  if (!Number.isFinite(size) || size < 1) throw new Error('Reset the crop and try again.');
  const x = Math.max(0, Math.min(area.x, image.naturalWidth - size));
  const y = Math.max(0, Math.min(area.y, image.naturalHeight - size));
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('This browser cannot crop the image.');
  ctx.fillStyle = '#f1f0ec';
  ctx.fillRect(0, 0, 512, 512);
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(image, x, y, size, size, 0, 0, 512, 512);
  for (const quality of [0.93, 0.84, 0.72]) {
    const value = canvas.toDataURL('image/jpeg', quality);
    if (value.startsWith('data:image/jpeg;base64,') && value.length < 390000) return value;
  }
  throw new Error('Unable to export this image. Choose another photo.');
}

export function PhotoEditor({
  profile,
  onChange,
}: {
  profile: Portfolio['profile'];
  onChange: (photo: string) => void;
}) {
  const input = useRef<HTMLInputElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [image, setImage] = useState<HTMLImageElement | null>(null);
  const [loading, setLoading] = useState(false);
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [area, setArea] = useState<Area | null>(null);
  const [error, setError] = useState('');
  const generation = useRef(0);
  useEffect(
    () => () => {
      generation.current++;
    },
    [],
  );
  useEffect(() => {
    if (!image) return;
    const modal = dialog.current!;
    modal.showModal();
    return () => {
      modal.close();
      URL.revokeObjectURL(image.src);
    };
  }, [image]);
  function reset() {
    setZoom(1);
    setCrop({ x: 0, y: 0 });
  }
  function close() {
    setError('');
    setImage(null);
    setArea(null);
    reset();
  }
  async function choose(file: File) {
    const request = ++generation.current;
    setError('');
    setLoading(true);
    try {
      const next = await decode(file);
      if (request !== generation.current) {
        URL.revokeObjectURL(next.src);
        return;
      }
      setImage(next);
    } catch (err) {
      setError(message(err));
    } finally {
      setLoading(false);
    }
  }
  return (
    <>
      <div className="photo-field">
        <ProfileAvatar key={profile.photo.slice(-30)} profile={profile} />
        <div>
          <input
            hidden
            ref={input}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            aria-label="Portrait file"
            onChange={(e) => {
              const file = e.target.files?.[0];
              e.target.value = '';
              if (file) void choose(file);
            }}
          />
          <div className="studio-actions">
            <button className="secondary" disabled={loading} onClick={() => input.current?.click()}>
              <ImagePlus size={16} />
              {loading ? 'Opening…' : 'Change photo'}
            </button>
            {profile.photo && <button onClick={() => onChange('')}>Restore original</button>}
          </div>
          <small>JPG, PNG or WebP · 12 MB max</small>
        </div>
      </div>
      {!image && error && <p role="alert">{error}</p>}
      {image && (
        <dialog ref={dialog} className="crop-dialog" aria-labelledby="crop-title" onCancel={close}>
          <div className="studio-line">
            <h2 id="crop-title">Frame your portrait</h2>
            <button aria-label="Close crop" onClick={close}>
              <X size={18} />
            </button>
          </div>
          <p>Drag to position. Pinch or use the slider to zoom.</p>
          <div className="crop-canvas">
            <Cropper
              image={image.src}
              crop={crop}
              zoom={zoom}
              aspect={1}
              minZoom={1}
              maxZoom={4}
              restrictPosition
              onCropChange={setCrop}
              onZoomChange={setZoom}
              onCropAreaChange={(_, pixels) => setArea(pixels)}
            />
          </div>
          <div className="zoom-line">
            <ZoomOut size={17} />
            <input
              aria-label="Zoom"
              type="range"
              min={1}
              max={4}
              step={0.01}
              value={zoom}
              onChange={(e) => setZoom(Number(e.target.value))}
            />
            <ZoomIn size={17} />
            <output>{Math.round(zoom * 100)}%</output>
          </div>
          {error && <p role="alert">{error}</p>}
          <div className="studio-line">
            <button onClick={reset}>
              <RotateCcw size={15} />
              Reset
            </button>
            <button
              className="primary"
              disabled={!area}
              onClick={() => {
                try {
                  onChange(cropPhoto(image, area!));
                  close();
                } catch (err) {
                  setError(message(err));
                }
              }}
            >
              Use photo
            </button>
          </div>
        </dialog>
      )}
    </>
  );
}
