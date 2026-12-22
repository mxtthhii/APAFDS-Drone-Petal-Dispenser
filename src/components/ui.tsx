import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react'
import { LuChevronLeft, LuChevronRight, LuX } from 'react-icons/lu'
import { size, src, type ImageName, type Shot } from '../data'

export function Img({ name, alt, className, sizes = '(min-width: 1024px) 50vw, 100vw', eager }: { name: ImageName; alt: string; className?: string; sizes?: string; eager?: boolean }) {
  const [w, h] = size(name)
  return (
    <img src={src(name)} srcSet={w > 640 ? `${src(name, true)} 640w, ${src(name)} ${w}w` : undefined} sizes={w > 640 ? sizes : undefined}
      width={w} height={h} alt={alt} className={className} loading={eager ? 'eager' : 'lazy'} decoding="async" />
  )
}

type Open = (items: Shot[], index?: number) => void
const Ctx = createContext<Open>(() => {})
export const useLightbox = () => useContext(Ctx)

export function LightboxProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<{ items: Shot[]; i: number } | null>(null)
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => { if (state && !ref.current?.open) ref.current?.showModal() }, [state])
  const step = (d: number) => setState((s) => s && { ...s, i: (s.i + d + s.items.length) % s.items.length })
  const item = state?.items[state.i]
  const many = (state?.items.length ?? 0) > 1
  const round = 'grid size-11 shrink-0 place-items-center rounded-full border border-line bg-night hover:border-petal'
  return (
    <Ctx.Provider value={(items, i = 0) => setState({ items, i })}>
      {children}
      <dialog ref={ref} className="lightbox" aria-label={item?.title ?? 'Image viewer'} onClose={() => setState(null)}
        onKeyDown={(e) => { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1) }}>
        {item && (
          <div className="flex h-full flex-col gap-3 p-4">
            <div className="flex justify-end"><button autoFocus className={round} onClick={() => ref.current?.close()} aria-label="Close"><LuX /></button></div>
            <div className="grid min-h-0 flex-1 place-items-center" onClick={(e) => e.target === e.currentTarget && ref.current?.close()}>
              {item.video
                ? <video key={item.video} src={item.video} controls autoPlay playsInline className="max-h-full min-h-0 max-w-full" />
                : <img src={item.file ?? src(item.image!)} alt={item.title} className={`max-h-full min-h-0 max-w-full object-contain ${item.group === 'Diagrams' ? 'bg-white' : ''}`} />}
            </div>
            <div className="flex items-center justify-center gap-4">
              {many && <button className={round} onClick={() => step(-1)} aria-label="Previous"><LuChevronLeft /></button>}
              <p className="text-center text-sm text-mist">{item.title}</p>
              {many && <button className={round} onClick={() => step(1)} aria-label="Next"><LuChevronRight /></button>}
            </div>
          </div>
        )}
      </dialog>
    </Ctx.Provider>
  )
}
