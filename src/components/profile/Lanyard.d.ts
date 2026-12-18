import type { RefObject } from 'react';

export default function Lanyard(props: {
  frontImage: HTMLCanvasElement;
  backImage: HTMLCanvasElement;
  strapImage: HTMLCanvasElement;
  onDismiss: () => void;
  onUnavailable: () => void;
  flipRef: RefObject<(() => void) | null>;
  size: number;
  strapLength: number;
  strapWidth: number;
  breeze: number;
  damping: number;

}): React.ReactElement;
