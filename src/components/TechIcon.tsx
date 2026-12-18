import { iconColor, techIcons } from '../data/techIcons'

export function hasTechIcon(name: string) {
  return name in techIcons
}

export default function TechIcon({ name, size = 15, className }: { name: string; size?: number; className?: string }) {
  const icon = techIcons[name]
  if (!icon) return null
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={iconColor(icon)}
      aria-hidden="true"
      focusable="false"
      style={{ display: 'block', flexShrink: 0 }}
    >
      <path d={icon.path} />
    </svg>
  )
}
