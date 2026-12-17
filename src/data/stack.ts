export type StackChip = {
  name: string
  icon: string
  /** Show icon as-is (colored). When false, render as monochrome-friendly. */
  color?: string
}

export type StackGroup = {
  title: string
  color: string
  chips: StackChip[]
}

const si = (slug: string, color = 'FFFFFF') =>
  `https://cdn.simpleicons.org/${slug}/${color}`
const dev = (path: string) =>
  `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${path}`
const fav = (domain: string) =>
  `https://www.google.com/s2/favicons?domain=${encodeURIComponent(domain)}&sz=64`

export const stackGroups: StackGroup[] = [
  {
    title: 'Lenguajes',
    color: '#3D7BFF',
    chips: [
      { name: 'JavaScript', icon: si('javascript', 'F7DF1E') },
      { name: 'TypeScript', icon: si('typescript', '3178C6') },
      { name: 'Java', icon: dev('java/java-original.svg') },
      { name: 'PHP', icon: si('php', '777BB4') },
      { name: 'Python', icon: si('python', '3776AB') },
      { name: 'SQL', icon: si('postgresql', '4169E1') },
      { name: 'HTML', icon: si('html5', 'E34F26') },
      { name: 'CSS', icon: dev('css3/css3-original.svg') },
    ],
  },
  {
    title: 'Frontend',
    color: '#4F8CFF',
    chips: [
      { name: 'Vite', icon: si('vite', '646CFF') },
      { name: 'React', icon: si('react', '61DAFB') },
      { name: 'Next.js', icon: si('nextdotjs', 'FFFFFF') },
      { name: 'Tailwind', icon: si('tailwindcss', '06B6D4') },
      { name: 'react-i18next', icon: si('i18next', '26A69A') },
    ],
  },
  {
    title: 'Backend',
    color: '#2F6BE0',
    chips: [
      { name: 'Node.js', icon: si('nodedotjs', '5FA04E') },
      { name: 'Express', icon: si('express', 'FFFFFF') },
      { name: 'FastAPI', icon: si('fastapi', '009688') },
      { name: 'PHP', icon: si('php', '777BB4') },
      { name: 'REST', icon: si('openapiinitiative', '6BA539') },
      { name: 'JWT', icon: si('jsonwebtokens', 'FFFFFF') },
      { name: 'WebSockets', icon: si('socketdotio', 'FFFFFF') },
    ],
  },
  {
    title: 'Integraciones',
    color: '#22B8A6',
    chips: [
      { name: 'AFIP SDK', icon: fav('afip.gob.ar') },
      { name: 'Nave', icon: fav('navenegocios.ar') },
      { name: 'Narvent', icon: fav('narvent.com') },
      { name: 'Inmoup API', icon: fav('inmoup.com') },
      { name: 'Georef API', icon: fav('datos.gob.ar') },
      { name: 'Google Analytics', icon: si('googleanalytics', 'E37400') },
    ],
  },
  {
    title: 'Bases de datos',
    color: '#9B6CF0',
    chips: [
      { name: 'MySQL', icon: si('mysql', '4479A1') },
      { name: 'PostgreSQL', icon: si('postgresql', '4169E1') },
      { name: 'Supabase', icon: si('supabase', '3FCF8E') },
      { name: 'MongoDB', icon: si('mongodb', '47A248') },
    ],
  },
  {
    title: 'Mobile',
    color: '#2CB5D6',
    chips: [
      { name: 'PWA', icon: si('pwa', '5A0FC8') },
      { name: 'Android Studio', icon: si('androidstudio', '3DDC84') },
      { name: 'Java', icon: dev('java/java-original.svg') },
    ],
  },
  {
    title: 'DevOps e infraestructura',
    color: '#2BA179',
    chips: [
      { name: 'VPS Ubuntu', icon: si('ubuntu', 'E95420') },
      { name: 'Nginx', icon: si('nginx', '009639') },
      { name: 'PM2', icon: si('pm2', '2B037A') },
      { name: 'systemd', icon: si('linux', 'FCC624') },
      { name: 'SSL', icon: si('letsencrypt', '003A70') },
      { name: 'DNS', icon: si('cloudflare', 'F38020') },
      { name: 'GitHub Actions', icon: si('githubactions', '2088FF') },
      { name: 'Git', icon: si('git', 'F05032') },
      { name: 'Vercel', icon: si('vercel', 'FFFFFF') },
      { name: 'AWS', icon: dev('amazonwebservices/amazonwebservices-plain-wordmark.svg') },
      { name: 'Hostinger', icon: si('hostinger', '673DE6') },
    ],
  },
  {
    title: 'Ciberseguridad',
    color: '#E05B5B',
    chips: [
      { name: 'Auth y roles', icon: si('auth0', 'EB5424') },
      { name: 'bcrypt', icon: si('letsencrypt', '003A70') },
      { name: 'Rate limiting', icon: si('cloudflare', 'F38020') },
      { name: 'CORS/Helmet', icon: si('express', 'FFFFFF') },
      { name: 'Validación', icon: si('checkmarx', '54B848') },
      { name: 'Secretos', icon: si('dotenv', 'ECD53F') },
      { name: 'RLS Supabase', icon: si('supabase', '3FCF8E') },
      { name: 'UFW', icon: si('ubuntu', 'E95420') },
      { name: 'SSH con llaves', icon: fav('openssh.com') },
      { name: 'Fail2ban', icon: si('linux', 'FCC624') },
    ],
  },
  {
    title: 'Automatización',
    color: '#E07B3B',
    chips: [
      { name: 'Playwright', icon: fav('playwright.dev') },
      { name: 'Puppeteer', icon: si('puppeteer', '40B5A4') },
      { name: 'Decodo', icon: fav('decodo.com') },
    ],
  },
  {
    title: 'Testing',
    color: '#35D07F',
    chips: [{ name: 'Playwright Test', icon: fav('playwright.dev') }],
  },
  {
    title: 'IA',
    color: '#6C7BF0',
    chips: [
      { name: 'Claude Code', icon: si('anthropic', 'D4A574') },
      { name: 'Agentes de IA', icon: si('anthropic', 'D4A574') },
      { name: 'LLMs', icon: fav('openai.com') },
    ],
  },
  {
    title: 'Diseño',
    color: '#E062A8',
    chips: [
      { name: 'Figma', icon: si('figma', 'F24E1E') },
      { name: 'Claude Design', icon: si('anthropic', 'D4A574') },
      { name: 'UI/UX', icon: si('figma', 'F24E1E') },
    ],
  },
  {
    title: 'Metodologías',
    color: '#D0A23B',
    chips: [
      { name: 'Scrum', icon: si('scrumalliance', '009FDA') },
      { name: 'Kanban', icon: si('trello', '0052CC') },
      { name: 'Agile', icon: si('jira', '0052CC') },
    ],
  },
  {
    title: 'Herramientas',
    color: '#8B909A',
    chips: [
      { name: 'VS Code', icon: dev('vscode/vscode-original.svg') },
      { name: 'Postman', icon: si('postman', 'FF6C37') },
      { name: 'DBeaver', icon: si('dbeaver', '382923') },
    ],
  },
]
