import type { ReactNode } from 'react'
import './Window.css'

type Props = {
  title: string
  children: ReactNode
  className?: string
  titleClassName?: string
  barTone?: 'default' | 'terminal'
}

export default function Window({
  title,
  children,
  className = '',
  titleClassName = '',
  barTone = 'default',
}: Props) {
  return (
    <div className={`window ${className}`.trim()}>
      <div className={`window__bar window__bar--${barTone}`}>
        <span className={`window__title ${titleClassName}`.trim()}>{title}</span>
        <div className="window__controls" aria-hidden="true">
          <span className="window__ctrl" />
          <span className="window__ctrl" />
          <span className="window__ctrl window__ctrl--close" />
        </div>
      </div>
      <div className="window__body">{children}</div>
    </div>
  )
}
