import { useEffect, useState } from 'react'
import { site } from '../data/site'
import { ArrowRight, DownloadIcon } from './Icons'
import WindowFrame from './WindowFrame'
import './Hero.css'

const chips = [
  'apps',
  'webs',
  'automatizaciones',
  'agentes de IA',
  'APIs',
  'bases de datos',
  'VPS',
  'diseño',
]

const terminalLines = [
  { kind: 'cmd' as const, prompt: 'hernan@ubuntu', path: '~', text: 'whoami' },
  { kind: 'out' as const, text: 'Hernán Guevara - desarrollador full stack' },
  { kind: 'cmd' as const, prompt: 'hernan@ubuntu', path: '~', text: 'cat stack.txt' },
  { kind: 'out' as const, text: 'React - Node - Python - Vite - FastAPI' },
  { kind: 'cmd' as const, prompt: 'hernan@ubuntu', path: '~', text: './desplegar.sh' },
  { kind: 'ok' as const, text: 'en producción' },
]

type RenderLine =
  | { kind: 'cmd'; prompt: string; path: string; text: string; typing?: boolean }
  | { kind: 'out'; text: string }
  | { kind: 'ok'; text: string }

export default function Hero() {
  const [mounted, setMounted] = useState(false)
  const [visibleLines, setVisibleLines] = useState<RenderLine[]>([])
  const [typingText, setTypingText] = useState('')
  const [showFinalPrompt, setShowFinalPrompt] = useState(false)
  const [typingLineIndex, setTypingLineIndex] = useState<number | null>(null)

  useEffect(() => {
    const raf = requestAnimationFrame(() => setMounted(true))
    return () => cancelAnimationFrame(raf)
  }, [])

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      setVisibleLines(terminalLines.map((l) => ({ ...l })))
      setTypingText('')
      setTypingLineIndex(null)
      setShowFinalPrompt(true)
      return
    }

    let cancelled = false
    const timers: number[] = []
    const wait = (ms: number) => new Promise<void>((resolve) => {
      const t = window.setTimeout(resolve, ms)
      timers.push(t)
    })

    const run = async () => {
      await wait(700)
      for (let i = 0; i < terminalLines.length; i++) {
        if (cancelled) return
        const line = terminalLines[i]
        if (line.kind === 'cmd') {
          setTypingLineIndex(i)
          setTypingText('')
          for (let c = 1; c <= line.text.length; c++) {
            if (cancelled) return
            setTypingText(line.text.slice(0, c))
            await wait(36 + (c % 3 === 0 ? 18 : 0))
          }
          await wait(160)
          if (cancelled) return
          setVisibleLines((prev) => [...prev, { kind: 'cmd', prompt: line.prompt, path: line.path, text: line.text }])
          setTypingText('')
          setTypingLineIndex(null)
          await wait(140)
        } else if (line.kind === 'out') {
          await wait(140)
          if (cancelled) return
          setVisibleLines((prev) => [...prev, { kind: 'out', text: line.text }])
          await wait(260)
        } else {
          await wait(220)
          if (cancelled) return
          setVisibleLines((prev) => [...prev, { kind: 'ok', text: line.text }])
          await wait(260)
        }
      }
      if (!cancelled) setShowFinalPrompt(true)
    }

    run()
    return () => {
      cancelled = true
      timers.forEach((t) => window.clearTimeout(t))
    }
  }, [])

  return (
    <section className={`hero section ${mounted ? 'is-mounted' : ''}`} id="inicio">
      <div className="hero__inner container">
        <div className="hero__copy">
          <p className="hero__status hero__reveal" style={{ ['--delay' as string]: '80ms' }}>
            <span className="hero__status-dot" aria-hidden="true" />
            <span>{site.availability}</span>
          </p>

          <h1 className="hero__title hero__reveal" style={{ ['--delay' as string]: '160ms' }}>
            Entiendo tu negocio y lo convierto en <span className="hero__title-accent">software.</span>
          </h1>

          <p className="hero__lead hero__reveal" style={{ ['--delay' as string]: '260ms' }}>
            Desarrollador full stack. Relevo el nicho y los procesos de cada cliente y construyo apps,
            webs, automatizaciones y agentes de IA que resuelven problemas reales.
          </p>

          <div className="hero__actions hero__reveal" style={{ ['--delay' as string]: '360ms' }}>
            <a className="btn btn--primary" href="#proyectos">
              <span>Ver proyectos</span>
              <ArrowRight size={18} />
            </a>
            <a
              className="btn btn--ghost"
              href={site.cvPath}
              download="CV_Hernan_Guevara.pdf"
              target="_blank"
              rel="noopener noreferrer"
            >
              <DownloadIcon size={18} />
              <span>Descargar CV</span>
            </a>
          </div>
        </div>

        <div className="hero__visual hero__reveal" style={{ ['--delay' as string]: '280ms' }}>
          <WindowFrame title="hernan@ubuntu: ~" variant="terminal" className="hero__terminal-window">
            <div className="terminal" aria-label="Terminal decorativa mostrando habilidades">
              {visibleLines.map((line, i) => {
                if (line.kind === 'cmd') {
                  return (
                    <div className="terminal__line" key={`cmd-${i}`}>
                      <span className="terminal__prompt">{line.prompt}</span>
                      <span className="terminal__sep">:</span>
                      <span className="terminal__path">{line.path}</span>
                      <span className="terminal__dollar">$</span>
                      <span className="terminal__cmd">{line.text}</span>
                    </div>
                  )
                }
                if (line.kind === 'ok') {
                  return (
                    <div className="terminal__out terminal__out--ok" key={`ok-${i}`}>
                      <span className="terminal__ok">✓</span> {line.text}
                    </div>
                  )
                }
                return (
                  <div className="terminal__out" key={`out-${i}`}>
                    {line.text}
                  </div>
                )
              })}

              {typingLineIndex !== null && (
                <div className="terminal__line">
                  <span className="terminal__prompt">hernan@ubuntu</span>
                  <span className="terminal__sep">:</span>
                  <span className="terminal__path">~</span>
                  <span className="terminal__dollar">$</span>
                  <span className="terminal__cmd">{typingText}</span>
                  <span className="terminal__cursor" aria-hidden="true">▮</span>
                </div>
              )}

              {showFinalPrompt && typingLineIndex === null && (
                <div className="terminal__line">
                  <span className="terminal__prompt">hernan@ubuntu</span>
                  <span className="terminal__sep">:</span>
                  <span className="terminal__path">~</span>
                  <span className="terminal__dollar">$</span>
                  <span className="terminal__cursor" aria-hidden="true">▮</span>
                </div>
              )}
            </div>
          </WindowFrame>
        </div>
      </div>

      <div className="hero__chips container hero__reveal" aria-label="Áreas de trabajo" style={{ ['--delay' as string]: '480ms' }}>
        {chips.map((c) => (
          <span className="chip" key={c}>
            {c}
          </span>
        ))}
      </div>
    </section>
  )
}
