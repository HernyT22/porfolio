import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import WindowFrame from './WindowFrame'
import { tabPath, type ProjectMedia } from '../data/projectMedia'
import './MediaGallery.css'

type View = 'desktop' | 'mobile'

export default function MediaGallery({ media }: { media: ProjectMedia }) {
  const [tabId, setTabId] = useState(media.tabs[0].id)
  const [view, setView] = useState<View>('desktop')
  const [zoom, setZoom] = useState<number | null>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const lastFocus = useRef<HTMLElement | null>(null)

  const tab = media.tabs.find((t) => t.id === tabId)!
  const close = useCallback(() => {
    setZoom(null)
    lastFocus.current?.focus()
  }, [])

  const count = tab.shots.length
  const step = useCallback(
    (d: number) => setZoom((i) => (i === null ? i : (i + d + count) % count)),
    [count],
  )

  useEffect(() => {
    if (zoom === null) return
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
      else if (e.key === 'ArrowRight') step(1)
      else if (e.key === 'ArrowLeft') step(-1)
    }
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [zoom, close, step])

  const onTabKey = (e: React.KeyboardEvent) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
    const d = e.key === 'ArrowRight' ? 1 : -1
    const i = media.tabs.findIndex((t) => t.id === tabId)
    setTabId(media.tabs[(i + d + media.tabs.length) % media.tabs.length].id)
  }

  return (
    <div className="zgal">
      <div className="zgal__bar">
        <div className="zgal__tabs" role="tablist" aria-label="Producto" onKeyDown={onTabKey}>
          {media.tabs.map((t) => (
            <button
              key={t.id}
              role="tab"
              id={`zgal-tab-${t.id}`}
              aria-selected={tabId === t.id}
              aria-controls="zgal-panel"
              tabIndex={tabId === t.id ? 0 : -1}
              className={`zgal__tab${tabId === t.id ? ' is-active' : ''}`}
              onClick={() => setTabId(t.id)}
            >
              {t.label}
            </button>
          ))}
        </div>
        <div className="zgal__views" role="group" aria-label="Vista">
          {(['desktop', 'mobile'] as const).map((v) => (
            <button
              key={v}
              aria-pressed={view === v}
              className={`zgal__view${view === v ? ' is-active' : ''}`}
              onClick={() => setView(v)}
            >
              {v === 'desktop' ? 'Desktop' : 'Mobile'}
            </button>
          ))}
        </div>
      </div>

      <div id="zgal-panel" role="tabpanel" aria-labelledby={`zgal-tab-${tabId}`} className="zgal__panel">
        <figure className={`zgal__video zgal__video--${view}`}>
          <video
            key={`${tabId}-${view}`}
            src={tabPath(media, tabId, view, tab.videoFile ?? 'demo.mp4')}
            controls
            muted
            playsInline
            preload="none"
            poster={tabPath(media, tabId, view, tab.shots[0].file)}
            aria-label={tab.videoCaption}
          />
          {tab.showVideoCaption === false ? null : <figcaption>{tab.videoCaption}</figcaption>}
        </figure>

        <ul className={`zgal__shots zgal__shots--${view}${tab.columns === 2 ? ' zgal__shots--two' : ''}`}>
          {tab.shots.map((s, i) => {
            const src = tabPath(media, tabId, view, s.file)
            return (
              <li key={`${tabId}-${view}-${s.file}`}>
                <figure>
                  <button
                    className="zgal__shot"
                    aria-label={`Ampliar: ${s.caption}`}
                    onClick={(e) => {
                      lastFocus.current = e.currentTarget
                      setZoom(i)
                    }}
                  >
                    <img
                      src={src}
                      alt={s.alt[view]}
                      loading="lazy"
                      decoding="async"
                      width={view === 'desktop' ? 1920 : 824}
                      height={view === 'desktop' ? 1080 : 1678}
                    />
                  </button>
                  {tab.showCaptions ? <figcaption>{s.caption}</figcaption> : null}
                </figure>
              </li>
            )
          })}
        </ul>
      </div>

      {zoom !== null
        ? createPortal(
            <div className="zlb" onClick={(e) => e.target === e.currentTarget && close()}>
              <WindowFrame
                className={`zlb__frame zlb__frame--${view}`}
                title={`${media.slug} — ${tab.label}`}
                onClose={close}
                closeRef={closeRef}
              >
                <div className="zlb__scroll" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true" aria-label={tab.shots[zoom].caption}>
                  <img
                    key={`${tabId}-${view}-${zoom}`}
                    src={tabPath(media, tabId, view, tab.shots[zoom].file)}
                    alt={tab.shots[zoom].alt[view]}
                  />
                </div>
              </WindowFrame>
              <p className="zlb__caption" onClick={(e) => e.stopPropagation()}>
                {tab.shots[zoom].caption}
                <span className="zlb__count">
                  {zoom + 1} / {count}
                </span>
              </p>
              {count > 1 ? (
                <>
                  <button
                    type="button"
                    className="zlb__nav zlb__nav--prev"
                    aria-label="Captura anterior"
                    onClick={(e) => {
                      e.stopPropagation()
                      step(-1)
                    }}
                  >
                    ‹
                  </button>
                  <button
                    type="button"
                    className="zlb__nav zlb__nav--next"
                    aria-label="Captura siguiente"
                    onClick={(e) => {
                      e.stopPropagation()
                      step(1)
                    }}
                  >
                    ›
                  </button>
                </>
              ) : null}
            </div>,
            document.body,
          )
        : null}
    </div>
  )
}
