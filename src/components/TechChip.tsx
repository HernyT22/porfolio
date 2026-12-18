import TechIcon, { hasTechIcon } from './TechIcon'

export default function TechChip({ name }: { name: string }) {
  const icon = hasTechIcon(name)
  return (
    <span className={`chip chip--sm${icon ? ' chip--icon' : ''}`}>
      {icon ? <TechIcon name={name} size={15} /> : null}
      {name}
    </span>
  )
}
