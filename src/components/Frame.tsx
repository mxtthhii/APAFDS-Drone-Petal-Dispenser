import { useEffect, useState } from 'react'
import { LuMenu, LuPlay, LuX } from 'react-icons/lu'
import { nav, REPO } from '../data'
import { Img } from './ui'

export function Nav() {
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    addEventListener('keydown', esc)
    return () => removeEventListener('keydown', esc)
  }, [])
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-line/70 bg-night/95">
      <div className="shell flex h-18 items-center justify-between gap-4">
        <a href="#top" className="font-display text-xl tracking-wide">APAFDS</a>
        <nav aria-label="Main" className="hidden gap-6 text-[0.95rem] text-mist xl:flex">
          {nav.map(([label, id]) => <a key={id} href={`#${id}`} className="hover:text-ivory">{label}</a>)}
        </nav>
        <div className="flex items-center gap-2">
          <a href="#demonstration" className="btn btn-gold !min-h-10 !px-4 text-sm"><LuPlay aria-hidden /> <span className="max-sm:sr-only">Watch Demonstration</span></a>
          <button className="grid size-10 place-items-center border border-line xl:hidden" aria-expanded={open} aria-controls="mobile-nav" aria-label="Menu" onClick={() => setOpen(!open)}>
            {open ? <LuX /> : <LuMenu />}
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="max-h-[calc(100dvh-4.5rem)] overflow-auto border-t border-line bg-night xl:hidden">
          <div className="shell flex flex-col py-3">
            {nav.map(([label, id]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)} className="border-b border-line/50 py-3 text-lg">{label}</a>)}
          </div>
        </nav>
      )}
    </header>
  )
}

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-18">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_55%_at_78%_55%,rgb(242_162_58/0.13),transparent)]" />
      <div className="shell relative grid items-center gap-10 py-12 lg:min-h-[min(100dvh-4.5rem,54rem)] lg:grid-cols-[1.15fr_1fr] lg:py-10">
        <div>
          <p className="mb-6 text-sm font-medium tracking-wide text-petal">AUTONOMOUS AERIAL SYSTEMS / HARDWARE ENGINEERING</p>
          <h1 className="text-[clamp(1.95rem,4.25vw,3.85rem)] leading-[1.05] font-light tracking-[-0.025em]">
            <span className="block">Precision in the Air.</span><span className="block">Petals on the Ground.</span>
          </h1>
          <p className="lead mt-7">An autonomous aerial floral dispensing system engineered to deliver controlled petal release through a remotely operated drone-mounted mechanism.</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#overview" className="btn btn-gold">Explore the Project</a>
            <a href="#demonstration" className="btn btn-line"><LuPlay aria-hidden /> Watch the Demonstration</a>
          </div>
          <p className="mt-10 border-t border-line pt-4 text-sm text-mist">Physical prototype, bench tested. Holybro X500 V2 with an acrylic payload of about 500 g without petals.</p>
        </div>
        <figure className="mx-auto w-full max-w-[34rem]">
          <Img name="t12-gate-open" eager alt="Hands holding the Skydroid T12 transmitter in front of the X500 V2 drone while the acrylic hopper's gate stands open" className="w-full shadow-[0_40px_90px_-30px_rgb(242_162_58/0.3)]" />
          <figcaption className="mt-3 text-sm text-mist">Bench photograph: transmitter switch up, gate open.</figcaption>
        </figure>
      </div>
    </section>
  )
}

export function Overview() {
  return (
    <section id="overview" className="section border-t border-line bg-char">
      <div className="shell grid gap-12 lg:grid-cols-2 lg:gap-20">
        <div data-reveal>
          <h2 className="h2">Engineering a Different Way to Deliver.</h2>
          <div className="mt-8 space-y-5 text-mist">
            <p className="text-lg text-ivory">Flower-petal showers mark weddings, temple festivals, inaugurations and memorial events. They are usually thrown by hand from a stage or balcony, which is uneven and limited in reach, or dropped from a hired helicopter, which is very expensive, needs special permission and cannot target a small area.</p>
            <p>APAFDS explores a third option: a lightweight, remotely controlled dispensing mechanism mounted beneath a multirotor drone. The aim is to release a measured load of petals over a chosen spot, on command from the pilot's own transmitter.</p>
            <p>The engineering rule throughout was separation. The payload has its own battery, regulators and microcontroller, and only listens to a signal from the flight controller. It does not draw flight power, so a payload fault is kept away from flight control.</p>
          </div>
        </div>
        <figure data-reveal className="self-center">
          <Img name="t12-gate-closed" alt="Acrylic petal hopper with closed gate held above the X500 V2 on a workbench, transmitter switch down" className="w-full" />
          <figcaption className="mt-3 text-sm text-mist">The hopper with its electronics, the X500 V2 and the T12 transmitter.</figcaption>
        </figure>
      </div>
    </section>
  )
}

export function Footer() {
  const links = [['GitHub Repository', REPO], ['Project Documentation', '#documentation'], ['Demonstration', '#demonstration'], ['Team', '#team']]
  return (
    <footer className="border-t border-line bg-char py-16">
      <div className="shell grid gap-10 md:grid-cols-[2fr_1fr]">
        <div>
          <p className="font-display text-5xl font-light">APAFDS</p>
          <p className="mt-2 text-lg">Autonomous Precision Aerial Floral Dispensing System.</p>
          <p className="lead mt-4 !text-base">A hardware prototype that releases flower petals from a drone-mounted acrylic hopper, controlled by a switch on the pilot's transmitter.</p>
        </div>
        <ul className="space-y-3 md:justify-self-end">
          {links.map(([l, h]) => <li key={l}><a className="text-mist hover:text-petal" href={h} {...(h.startsWith('http') && { target: '_blank', rel: 'noreferrer' })}>{l}</a></li>)}
        </ul>
      </div>
    </footer>
  )
}
