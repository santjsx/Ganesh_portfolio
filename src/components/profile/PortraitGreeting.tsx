import { useEffect, useRef, useState, type MouseEvent } from 'react';
import type { Portfolio } from '@/data/schema';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { ProfileAvatar } from './ProfileAvatar';

const topics = {
  ledger: ['The tricky bit? Making retries safe.', 'One transfer, even if you hit send twice.'],
  movies: ['Got a series I should watch?', 'Okay, just one more episode.'],
  signature: ['Gannu’s my nickname.', 'You found my signature!'],
  email: ['Drop me a line anytime.', 'I’d love to hear what you’re building.'],
};

export type PortraitTopic = keyof typeof topics | { tech: string };

function greetings(hour: number, name: string) {
  if (hour < 5) return ['Still up too?', 'Late night or early start?'];
  if (hour < 12) return [`Morning! I’m ${name}.`, 'Good morning! Chai?'];
  if (hour < 17) return ['Hey, how’s your day going?', `Hey! I’m ${name}.`];
  if (hour < 21) return ['Evening! Time for chai?', 'Hey, how was your day?'];
  return ['Movie night?', 'Hey, winding down too?'];
}

const smallTalk = [
  'Call me Gannu.',
  'What are you building?',
  'Pick a stack icon to see where I use it.',
  'Have you tried the clapperboard?',
  'I can talk about APIs for hours.',
  'Know a good biryani spot?',
  'What’s the last movie you loved?',
];

function readingTime(line: string) {
  return 2500 + line.length * 45;
}

function chooseReply(options: string[], recent: string[]) {
  const fresh = options.filter((line) => !recent.includes(line));
  const pool = fresh.length ? fresh : smallTalk.filter((line) => !recent.includes(line));
  return pool[Math.floor(Math.random() * pool.length)];
}

export function PortraitGreeting({
  profile,
  takeTopic,
}: {
  profile: Portfolio['profile'];
  takeTopic: () => PortraitTopic | null;
}) {
  const reduced = useReducedMotion();
  const [reply, setReply] = useState<string | null>(null);
  const timer = useRef<number | undefined>(undefined);
  const conversation = useRef({ lastTap: 0, recent: [] as string[] });

  useEffect(() => () => window.clearTimeout(timer.current), []);

  function sayHello(event: MouseEvent<HTMLButtonElement>) {
    const now = Date.now();
    const chat = conversation.current;
    const gap = now - chat.lastTap;
    // Coalesce a burst of taps so a pending response always gets a chance to appear.
    if (reply === '' || (chat.lastTap && gap < 180)) return;
    window.clearTimeout(timer.current);

    const context = takeTopic();
    const localTime = new Date(now);
    let options: string[];
    if (context) {
      options =
        typeof context === 'string'
          ? topics[context]
          : [`Into ${context.tech} too?`, `What are you building with ${context.tech}?`];
    } else if (!chat.lastTap) {
      options = greetings(localTime.getHours(), profile.name.split(' ')[0]);
    } else if (gap < 850) {
      options = [
        'You’re quick!',
        'Knock, knock!',
        'Okay, I’m listening.',
        'Testing my response time?',
      ];
    } else if (gap > 45000) {
      options = [
        'Welcome back!',
        'Find anything interesting?',
        ...greetings(localTime.getHours(), profile.name.split(' ')[0]),
      ];
    } else if ([0, 6].includes(localTime.getDay())) {
      options = ['Any weekend plans?', 'Weekend movie pick?', ...smallTalk];
    } else {
      options = smallTalk;
    }

    const line = chooseReply(options, chat.recent);
    chat.lastTap = now;
    const deliver = () => {
      chat.recent = [line, ...chat.recent.slice(0, 5)];
      setReply(line);
      timer.current = window.setTimeout(() => setReply(null), readingTime(line));
    };
    if (reduced) return deliver();
    const button = event.currentTarget;
    const rect = button.getBoundingClientRect();
    const side = event.detail && rect.width ? (event.clientX - rect.left) / rect.width - 0.5 : 0;
    const tilt = Math.round(side * 10);
    const portrait = button.querySelector('.profile-avatar-img');
    portrait?.animate?.(
      [
        { transform: 'none' },
        { transform: `translateY(3px) rotate(${tilt}deg) scale(.97)`, offset: 0.28 },
        { transform: `translateY(-2px) rotate(${-tilt / 2}deg) scale(1.03)`, offset: 0.65 },
        { transform: 'none' },
      ],
      { duration: gap < 850 ? 260 : 430, easing: 'ease-in-out' },
    );
    setReply('');
    const delay = gap < 850 ? 160 : 180 + line.length * 7 + Math.random() * 120;
    timer.current = window.setTimeout(deliver, delay);
  }

  return (
    <div className="profile-avatar-wrap">
      <span className="profile-avatar-aura" aria-hidden="true" />
      <button
        type="button"
        onClick={sayHello}
        data-acknowledged={reply !== null}
        aria-description="Tap to say hello"
        aria-label={profile.name}
        className="profile-avatar-btn"
      >
        <ProfileAvatar profile={profile} />
      </button>
      <span role="status" aria-atomic="true" className="portrait-response">
        {reply !== null && (
          <span
            key={reply}
            className="portrait-bubble"
            style={reply ? { animationDelay: `0ms, ${readingTime(reply) - 220}ms` } : undefined}
          >
            {reply || (
              <span className="portrait-typing" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
            )}
          </span>
        )}
      </span>
    </div>
  );
}
