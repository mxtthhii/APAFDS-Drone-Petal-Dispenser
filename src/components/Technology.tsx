import { useState } from 'react'
import { LuExternalLink } from 'react-icons/lu'
import firmware from '../firmware.ino'
import { FIRMWARE_URL, specs } from '../data'

// Minimal Arduino/C++ highlighter for this one sketch
const TOKEN = /(\/\*[\s\S]*?\*\/|\/\/.*)|(#include.*)|\b(const|int|unsigned|long|void|if|else)\b|\b(\d+|HIGH|LOW|INPUT_PULLUP|INPUT)\b|\b([A-Za-z_]\w*)(?=\()/g
function highlight(code: string) {
  const out: React.ReactNode[] = []
  let last = 0
  for (const m of code.matchAll(TOKEN)) {
    const kind = m[1] ? 'c' : m[2] ? 'p' : m[3] ? 'k' : m[4] ? 'n' : 'f'
    out.push(code.slice(last, m.index), <span key={m.index} className={`tk-${kind}`}>{m[0]}</span>)
    last = m.index + m[0].length
  }
  out.push(code.slice(last))
  return out
}

const source = firmware.replace(/\r/g, '')
const loop = source.slice(source.indexOf('void loop()'))

const notes: [string, string][] = [
  ['Arduino Nano', 'An ATmega328P board that does one job: decide whether the gate is open.'],
  ['PWM measurement', 'pulseIn() times how long D3 stays high, waiting at most 25 ms.'],
  ['CH7 switching logic', 'Above 1500 µs the gate opens. The threshold sits midway between the two switch positions.'],
  ['Servo actuation', 'The Servo library drives D4: 90° is open, 0° is closed.'],
  ['Backup button', 'D2, active low. With the switch down, a press opens the gate for 3 s. RC input is not read during that delay.'],
  ['Separate supplies', 'LM2596 feeds the servo, which can draw over 1 A. L7805 feeds the Nano. Grounds are common.'],
  ['Signal loss', 'If no pulse reaches D3, the reading is 0 and the gate stays closed.'],
]

export function Firmware() {
  const [full, setFull] = useState(false)
  return (
    <section id="technology" className="section border-t border-line bg-char">
      <div className="shell">
        <h2 className="h2">Electronic control and firmware.</h2>
        <p className="lead mt-5">A short sketch with a safe default: unless something asks for the gate to open, it stays shut.</p>
        <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_1.15fr]">
          <dl className="border-t border-line">
            {notes.map(([t, d]) => <div key={t} className="border-b border-line py-4"><dt className="font-semibold">{t}</dt><dd className="mt-1 text-mist">{d}</dd></div>)}
          </dl>
          <div className="min-w-0 self-start">
            <div className="border border-line bg-night">
              <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-3 text-sm">
                <span className="truncate text-mist">APAFDS_Gate_Controller.ino</span>
                <button onClick={() => setFull(!full)} aria-pressed={full} className="shrink-0 font-semibold text-petal">{full ? 'Show main loop' : 'Show full file'}</button>
              </div>
              <pre tabIndex={0} className="max-h-[36rem] overflow-auto p-4 text-[0.8rem] leading-6"><code className="font-mono">{highlight(full ? source : loop)}</code></pre>
            </div>
            <a className="btn btn-line mt-5" href={FIRMWARE_URL} target="_blank" rel="noreferrer">View source on GitHub <LuExternalLink aria-hidden /></a>
          </div>
        </div>
      </div>
    </section>
  )
}

export function Specs() {
  return (
    <section id="specifications" className="section">
      <div className="shell">
        <h2 className="h2">Technical specifications.</h2>
        <div className="mt-12 grid gap-12 lg:grid-cols-3">
          {specs.map(([group, rows]) => (
            <div key={group} data-reveal className="border-t-2 border-petal pt-5">
              <h3 className="text-2xl">{group}</h3>
              <dl className="mt-4">{rows.map(([k, v]) => <div key={k} className="border-b border-line py-4"><dt className="text-sm text-mist">{k}</dt><dd className="font-display text-xl">{v}</dd></div>)}</dl>
            </div>
          ))}
        </div>
        <p className="mt-8 text-sm text-mist">Values come from the project report and repository. Payload capacity is the drone's rating, not a measured result.</p>
      </div>
    </section>
  )
}
