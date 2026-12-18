import type { ReactNode, Ref } from 'react'
import './WindowFrame.css'

type Props = {
  /** Título centrado en la headerbar (estilo GNOME / Yaru). */
  title: string
  children: ReactNode
  className?: string
  /** 'terminal' usa la headerbar morada de la terminal de Ubuntu. */
  variant?: 'default' | 'terminal'
  /** Slot opcional bajo la headerbar (p. ej. barra de URL de un navegador). */
  toolbar?: ReactNode
  /** Si se pasa, el × de la headerbar pasa a ser un botón real que cierra la ventana. */
  onClose?: () => void
  closeRef?: Ref<HTMLButtonElement>
}

const stroke = {
  width: 12,
  height: 12,
  viewBox: '0 0 12 12',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.4,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
  focusable: false,
}

export default function WindowFrame({ title, children, className = '', variant = 'default', toolbar, onClose, closeRef }: Props) {
  return (
    <div className={`wf wf--${variant} ${className}`.trim()}>
      <div className="wf__bar">
        <span className="wf__title">{title}</span>
        <div className="wf__controls" aria-hidden={onClose ? undefined : true}>
          <span className="wf__ctrl" aria-hidden="true">
            <svg {...stroke}>
              <path d="M2.5 6h7" />
            </svg>
          </span>
          <span className="wf__ctrl" aria-hidden="true">
            <svg {...stroke}>
              <rect x="2.5" y="2.5" width="7" height="7" rx="0.8" />
            </svg>
          </span>
          {onClose ? (
            <button type="button" ref={closeRef} className="wf__ctrl wf__ctrl--close wf__ctrl--btn" aria-label="Cerrar" onClick={onClose}>
              <svg {...stroke}>
                <path d="m3 3 6 6M9 3 3 9" />
              </svg>
            </button>
          ) : (
            <span className="wf__ctrl wf__ctrl--close">
              <svg {...stroke}>
                <path d="m3 3 6 6M9 3 3 9" />
              </svg>
            </span>
          )}
        </div>
      </div>
      {toolbar ? <div className="wf__toolbar">{toolbar}</div> : null}
      <div className="wf__body">{children}</div>
    </div>
  )
}
