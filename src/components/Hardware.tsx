import { useState } from 'react'
import { parts, shots, type Shot } from '../data'
import { Img, useLightbox } from './ui'

export function Hardware() {
  const open = useLightbox()
  const items: Shot[] = parts.filter((p) => p.image).map((p) => ({ image: p.image, title: p.name, group: 'Photographs' }))
  return (
    <section id="hardware" className="section border-t border-line bg-char">
      <div className="shell">
        <h2 className="h2">The hardware, part by part.</h2>
        <p className="lead mt-5">Pictures are crops of the project's own photographs and video. Select one to view it full size.</p>
        <ul className="mt-14 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {parts.map((p) => (
            <li key={p.name} data-reveal>
              {p.image ? (
                <button className="zoom aspect-[4/3]" onClick={() => open(items, items.findIndex((i) => i.image === p.image))} aria-label={`View ${p.name} full size`}>
                  <Img name={p.image} alt={p.name} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" />
                </button>
              ) : (
                <div className="grid aspect-[4/3] place-items-center border border-dashed border-line p-6 text-center text-sm text-mist">No close-up photograph yet</div>
              )}
              <h3 className="mt-5 text-xl">{p.name}</h3>
              <p className="mt-1 text-sm text-petal">{p.spec}</p>
              <p className="mt-2 text-mist">{p.purpose}</p>
              {p.note && <p className="mt-2 text-sm text-mist/80">{p.note}.</p>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function Mechanism() {
  const [isOpen, setOpen] = useState(false)
  const open = useLightbox()
  const pair: Shot[] = shots.filter((s) => ['bench-closed', 'bench-open', 'render-closed', 'render-open'].includes(s.image ?? '') && !s.video)
  const show = (name: string) => open(pair, pair.findIndex((s) => s.image === name))
  return (
    <section id="mechanism" className="section">
      <div className="shell">
        <h2 className="h2">One plate, one pivot, a quarter turn.</h2>
        <div className="mt-10 grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:items-center">
          <div className="space-y-4 text-mist">
            <p className="text-lg text-ivory">The hopper is a clear acrylic box with a 4 × 4 inch base. The MG995 stands inside it on a spacer stack, and a flat acrylic gate plate is screwed straight to the servo horn.</p>
            <p>The servo shaft is the hinge. Turning about 90° swings the plate sideways and uncovers the opening. There are no rails or linkages for petals to jam in.</p>
            <p>On the drone the box is mounted gate down, so petals fall by gravity and the propeller downwash spreads them. On the bench, as photographed below, the box sits with the gate on top.</p>
          </div>
          <div className="mx-auto w-full max-w-sm">
            <svg viewBox="0 0 340 340" role="img" aria-label={`Top view schematic: gate ${isOpen ? 'open' : 'closed'}`} className="w-full">
              <rect x="40" y="40" width="200" height="200" fill="none" stroke="#a7b0c6" strokeWidth="3" />
              <rect className="plate" style={{ transform: `rotate(${isOpen ? 90 : 0}deg)` }} x="40" y="40" width="200" height="200" fill="rgb(242 162 58 / .22)" stroke="#f2a23a" strokeWidth="2" />
              <circle cx="165" cy="215" r="11" fill="#0a1022" stroke="#f1ede6" strokeWidth="3" />
              <text x="40" y="28" fill="#a7b0c6" fontSize="13">Top view, schematic, not to scale</text>
            </svg>
            <button className="btn btn-gold w-full" aria-pressed={isOpen} onClick={() => setOpen(!isOpen)}>{isOpen ? 'Close the gate' : 'Open the gate'}</button>
          </div>
        </div>
        {([['Photographs from the bench video', 'bench', 'aspect-[4/5]'], ['3D design renders', 'render', 'aspect-video']] as const).map(([title, kind, ratio]) => (
          <div key={kind} data-reveal className="mt-16">
            <h3 className="mb-5 text-2xl">{title}</h3>
            <div className="grid grid-cols-2 gap-3 sm:gap-6">
              {(['closed', 'open'] as const).map((s) => (
                <figure key={s}>
                  <button className={`zoom ${ratio}`} onClick={() => show(`${kind}-${s}`)} aria-label={`View gate ${s} full size`}>
                    <Img name={`${kind}-${s}`} alt={`Hopper with gate ${s}`} />
                  </button>
                  <figcaption className="mt-3 font-medium">{s === 'closed' ? 'Gate closed, 0°' : 'Gate open, 90°'}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
