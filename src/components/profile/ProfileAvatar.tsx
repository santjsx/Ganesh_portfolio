import { useEffect, useRef, useState } from 'react';
import portraitFull from '@/assets/images/ganesh-portrait.webp';
import { PROFILE } from '@/data/profile';

export function ProfileAvatar() {
  const [failed, setFailed] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const img = imgRef.current;
    if (img?.complete && img.naturalWidth === 0) setFailed(true);
  }, []);

  return (
    <span className="profile-avatar-img">
      {failed ? PROFILE.initials : (
        <img
          ref={imgRef}
          src={portraitFull}
          alt={`Portrait of ${PROFILE.name}`}
          width={1448}
          height={1086}
          decoding="async"
          draggable={false}
          onError={() => setFailed(true)}
          className="portrait-crop"
        />
      )}
    </span>
  );
}
