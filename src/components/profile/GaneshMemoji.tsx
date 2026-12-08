import { useState } from 'react';
import { MemojiAvatar } from 'dapvatar';
import { PROFILE } from '@/data/profile';

const seed = 'young man with thick wavy dark hair glasses and a short full beard';

export function GaneshMemoji({ posture, size }: { posture: 'happy' | 'thinking' | 'like'; size: number }) {
  const [failed, setFailed] = useState(false);
  return (
    <span className="memoji" aria-hidden="true">
      {failed ? <span className="monogram">{PROFILE.initials}</span> : (
        <MemojiAvatar seed={seed} skinTone="white" genderPresentation="male" posture={posture} size={size} shape="square" radius={0}
          baseAssetUrl={`${import.meta.env.BASE_URL}memoji-assets`} style={{ width: '100%', height: '100%' }}
          title="" alt="" draggable={false} onError={() => setFailed(true)} />
      )}
    </span>
  );
}
