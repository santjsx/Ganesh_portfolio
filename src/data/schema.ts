import { z } from 'zod';

const text = (max: number) => z.string().trim().max(max);
const required = (max: number) => text(max).min(1, 'Required');
const id = required(80).regex(/^[a-z0-9_-]+$/i);
const webLink = z
  .url({ protocol: /^https?$/ })
  .max(1024)
  .refine((value) => {
    const url = URL.parse(value);
    if (!url || !/^https?:\/\//i.test(value)) return false;
    return !url.username && !url.password;
  }, 'Use a link without embedded credentials');
const tags = z
  .array(required(64))
  .max(50)
  .refine((items) => new Set(items).size === items.length, 'Remove duplicate entries');
const photo = text(390000).refine(
  (value) =>
    !value ||
    (/^data:image\/jpeg;base64,\/9j\/[A-Za-z0-9+/]+=*$/.test(value) && value.length > 100),
  'Use a cropped JPEG portrait',
);
const project = z.strictObject({
  slug: id,
  title: required(100),
  description: required(700),
  features: z.array(required(180)).max(20),
  stack: tags,
  liveUrl: webLink.or(z.literal('')),
  repoUrl: webLink.or(z.literal('')),
  details: z.strictObject({ architecture: text(2000) }),
  hidden: z.boolean(),
});
const contact = z
  .strictObject({
    id,
    label: required(32),
    kind: z.enum(['link', 'email']),
    value: required(1024),
    hidden: z.boolean(),
  })
  .refine(
    (c) =>
      c.kind === 'email'
        ? z.email().safeParse(c.value).success
        : webLink.safeParse(c.value).success,
    { path: ['value'], message: 'Enter a valid email or HTTP(S) URL for this contact type' },
  );
export const schema = z
  .strictObject({
    profile: z.strictObject({
      name: required(70),
      role: required(90),
      initials: required(4),
      photo,
      status: text(50),
      availability: text(120),
      headline: text(280),
      about: text(1200),
      focus: text(300),
      targetRole: text(180),
      stack: tags,
    }),
    projects: z
      .array(project)
      .max(40)
      .refine(
        (items) => new Set(items.map((p) => p.slug)).size === items.length,
        'Duplicate project',
      ),
    contacts: z
      .array(contact)
      .max(24)
      .refine(
        (items) => new Set(items.map((c) => c.id)).size === items.length,
        'Duplicate contact',
      ),
    hidden: z.array(z.enum(['profile', 'stack', 'projects', 'about', 'contact', 'likes'])).max(6),
  })
  .refine(
    (data) =>
      !data.hidden.includes('profile') ||
      !data.hidden.includes('likes') ||
      (!data.hidden.includes('stack') && data.profile.stack.length > 0) ||
      (!data.hidden.includes('about') &&
        !!(data.profile.about || data.profile.focus || data.profile.targetRole)) ||
      (!data.hidden.includes('projects') && data.projects.some((p) => !p.hidden)) ||
      (!data.hidden.includes('contact') && data.contacts.some((c) => !c.hidden)),
    'Keep at least one populated section visible',
  );

export type Portfolio = z.infer<typeof schema>;
export type Snapshot = { revision: number; content: Portfolio | null };

export function published(data: Portfolio): Portfolio {
  const hide = data.hidden;
  const profile = { ...data.profile };
  if (hide.includes('profile'))
    Object.assign(profile, {
      name: '',
      initials: '',
      photo: '',
      role: '',
      availability: '',
      status: '',
      headline: '',
    });
  if (hide.includes('about')) Object.assign(profile, { about: '', targetRole: '', focus: '' });
  if (hide.includes('stack')) profile.stack = [];
  return {
    profile,
    hidden: hide,
    projects: hide.includes('projects') ? [] : data.projects.filter((p) => !p.hidden),
    contacts: hide.includes('contact') ? [] : data.contacts.filter((c) => !c.hidden),
  };
}
