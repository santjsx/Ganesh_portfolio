import { useEffect, useRef, useState } from 'react';
import portraitFull from '@/assets/images/ganesh-portrait.webp';
import { PROFILE } from '@/data/profile';

export function ProfileAvatar({
  profile = { ...PROFILE, photo: '' },
}: {
  profile?: { name: string; initials: string; photo: string };
}) {
  const [failed, setFailed] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const img = imgRef.current;
    if (img?.complete && img.naturalWidth === 0) setFailed(true);
  }, []);

  return (
    <span className="profile-avatar-img">
      {failed ? (
        profile.initials
      ) : (
        <img
          ref={imgRef}
          src={profile.photo || portraitFull}
          alt={`Portrait of ${profile.name}`}
          width={1448}
          height={1086}
          decoding="async"
          draggable={false}
          onError={() => setFailed(true)}
          className={profile.photo ? 'size-full object-cover' : 'portrait-crop'}
        />
      )}
    </span>
  );
}
