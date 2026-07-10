export type TechItem = {
  name: string;
  icon: string;
};

/** Canonical stack used across portfolio projects + this site */
export const techStack: TechItem[] = [
  { name: 'Next.js', icon: '/tech/nextjs.svg' },
  { name: 'React', icon: '/tech/react.svg' },
  { name: 'TypeScript', icon: '/tech/typescript.svg' },
  { name: 'Astro', icon: '/tech/astro.svg' },
  { name: 'Vite', icon: '/tech/vite.svg' },
  { name: 'Tailwind', icon: '/tech/tailwind.svg' },
  { name: 'Firebase', icon: '/tech/firebase.svg' },
  { name: 'Supabase', icon: '/tech/supabase.svg' },
  { name: 'Cursor', icon: '/tech/cursor.svg' },
  { name: 'Framer Motion', icon: '/tech/framer.svg' },
  { name: 'Python', icon: '/tech/python.svg' },
  { name: 'Django', icon: '/tech/django.svg' },
  { name: 'Docker', icon: '/tech/docker.svg' },
  { name: 'PostgreSQL', icon: '/tech/postgresql.svg' },
  { name: 'Prisma', icon: '/tech/prisma.svg' },
  { name: 'Node.js', icon: '/tech/nodejs.svg' },
  { name: 'Vercel', icon: '/tech/vercel.svg' },
];

const iconByKey: Record<string, string> = Object.fromEntries(
  techStack.map((t) => [t.name.toLowerCase(), t.icon]),
);

/** Extra aliases used in project frontmatter */
const aliases: Record<string, string> = {
  'next.js 14': '/tech/nextjs.svg',
  nextjs: '/tech/nextjs.svg',
  'next.js': '/tech/nextjs.svg',
  tailwindcss: '/tech/tailwind.svg',
  'framer-motion': '/tech/framer.svg',
  framer: '/tech/framer.svg',
  postgres: '/tech/postgresql.svg',
  ts: '/tech/typescript.svg',
  zustand: '/tech/zustand.svg',
};

export function resolveTechIcon(name: string): string | undefined {
  const key = name.trim().toLowerCase();
  return aliases[key] ?? iconByKey[key];
}

export function withTechIcons(names: string[]): Array<{ name: string; icon?: string }> {
  return names.map((name) => ({ name, icon: resolveTechIcon(name) }));
}
