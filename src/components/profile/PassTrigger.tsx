import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { MoveHorizontal, RotateCw, X } from 'lucide-react';
import type { Portfolio } from '@/data/schema';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import './pass.css';

type Props = { profile: Portfolio['profile'] };
type Artwork = Awaited<ReturnType<typeof import('./printPass').printPass>>;
type Scene = typeof import('./Lanyard.jsx').default;

export function PassTrigger({ profile }: Props) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" className="pass-trigger" data-tip="Developer pass"
        aria-label="View developer pass" aria-haspopup="dialog" onClick={() => setOpen(true)}>
        <span aria-hidden="true">{'{'}</span>View<span aria-hidden="true">{'}'}</span>
      </button>
      {open && createPortal(<Pass profile={profile} dismiss={() => setOpen(false)} />, document.body)}
    </>
  );
}

function Pass({ profile, dismiss }: Props & { dismiss: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const flip = useRef<(() => void) | null>(null);
  const reduced = useReducedMotion();
  const [art, setArt] = useState<Artwork>();
  const [Lanyard, setLanyard] = useState<Scene>();
  const [unavailable, setUnavailable] = useState(false);
  const flat = reduced || !window.WebGL2RenderingContext || unavailable;
  const [back, setBack] = useState(false);
  const [failed, setFailed] = useState(false);
  const close = () => dialog.current?.close();

  useEffect(() => {
    const modal = dialog.current!;
    modal.showModal();
    let active = true;
    import('./printPass').then(({ printPass }) => printPass(profile))
      .then((images) => { if (active) setArt(images); })
      .catch(() => { if (active) setFailed(true); });
    if (!reduced && window.WebGL2RenderingContext) {
      import('./Lanyard.jsx').then(({ default: scene }) => {
        if (active) setLanyard(() => scene);
      }).catch(() => setUnavailable(true));
    }
    return () => {
      active = false;
      modal.close();
    };
  }, [profile, reduced]);

  function turn() {
    if (flat) setBack(value => !value);
    else flip.current?.();
  }

  return (
    <dialog className="pass-dialog" ref={dialog} data-lenis-prevent
      aria-label={`${profile.name}, ${profile.role}. ${profile.focus}. ${profile.status}`}
      onClose={event => { if (!event.currentTarget.open) dismiss(); }}
      onClick={event => { if (event.target === event.currentTarget) close(); }}>
      <button type="button" className="pass-close" aria-label="Close developer pass" onClick={close}>
        <X size={20} />
      </button>
      {failed ? <p role="alert">Couldn’t load the pass. Please try again.</p>
        : !art || (!flat && !Lanyard) ? <p role="status">Printing pass…</p>
        : <>
          {flat ? (
            <button className="pass-still" type="button" onClick={turn} aria-label="Turn pass over"
              ref={node => { node?.replaceChildren(art.strapImage, back ? art.backImage : art.frontImage); }} />
          ) : Lanyard && (
            <Lanyard {...art} flipRef={flip} onUnavailable={() => setUnavailable(true)} onDismiss={close}
              size={0.57} strapLength={0.34} strapWidth={0.72} damping={0.68} breeze={0} />
          )}
          <div className="pass-hints">
            {!flat && <span><MoveHorizontal aria-hidden="true" />Drag to swing</span>}
            <button type="button" onClick={turn}>
              <RotateCw aria-hidden="true" />{flat ? 'Flip pass' : 'Tap to flip'}
            </button>
          </div>
        </>}
    </dialog>
  );
}
