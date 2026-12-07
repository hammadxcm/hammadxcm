/**
 * Shared project icon resolver — used by Projects section and ProjectsListing.
 */

export const langIcons: Record<string, string> = {
  Ruby: '/icons/skills/ruby.svg',
  JavaScript:
    'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg',
  TypeScript:
    'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg',
  Python: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg',
  Go: '/icons/skills/go.svg',
  Rust: '/icons/skills/rust.svg',
  Java: '/icons/skills/java.svg',
  Swift: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/swift/swift-original.svg',
  HTML: '/icons/skills/html.svg',
  CSS: '/icons/skills/css.svg',
  Shell: '/icons/skills/bash.svg',
  PHP: '/icons/skills/php.svg',
  'C++': '/icons/skills/cpp.svg',
  'C#': '/icons/skills/cs.svg',
};

export const keywordIcons: [string, string][] = [
  ['discord', '/icons/skills/discord.svg'],
  ['react', 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg'],
  ['rails', '/icons/skills/rails.svg'],
  ['vue', '/icons/skills/vue.svg'],
  [
    'docker',
    'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg',
  ],
];

export function resolveRepoIcon(
  repo: { name: string; language?: string | null; topics: string[]; [key: string]: unknown },
  base: string,
): string {
  const haystack = [...repo.topics, repo.name].map((s) => s.toLowerCase());
  for (const [keyword, url] of keywordIcons) {
    if (haystack.some((h) => h.includes(keyword))) return url;
  }
  if (repo.language && langIcons[repo.language]) return langIcons[repo.language];
  return `${base}default-project-icon.svg`;
}
