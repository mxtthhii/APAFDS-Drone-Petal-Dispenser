import { useState } from 'react'
import { Img } from './ui'

type Mode = 'up' | 'down' | 'lost'
const modes: [Mode, string][] = [['down', 'Switch down'], ['up', 'Switch up'], ['lost', 'No pulse']]

export default function SignalChain() {
  const [mode, setMode] = useState<Mode>('down')
  const up = mode === 'up'
  const live = mode !== 'lost'
  const pulse = up ? 'about 2000 µs' : 'about 1000 µs'
  const stages: [string, string, string, string, boolean][] = [
    ['Operator', 'Skydroid T12 transmitter', 'The pilot flips a two-position switch assigned to channel 7.', live ? (up ? 'Switch up' : 'Switch down') : 'Not considered', live],
    ['Receiver', 'Skydroid R12', 'Picks up all channels over 2.4 GHz and sends them on a single SBUS wire.', live ? 'SBUS' : 'Not considered', live],
    ['Flight controller', 'CUAV Pixhawk V6X', 'Flies the drone. One auxiliary output is set to copy channel 7.', live ? 'CH7' : 'Not considered', live],
    ['PWM pass-through', 'Channel 7, 50 Hz', 'A servo-style pulse, repeated every 20 ms. Its width carries the switch position.', live ? pulse : 'No pulse on D3', live],
    ['Microcontroller', 'Arduino Nano', 'Times the pulse on pin D3 and compares it with 1500 µs.', live ? (up ? 'Above 1500 µs' : 'Below 1500 µs') : 'Reads 0', true],
    ['Actuator', 'MG995 servo', 'Turns the gate plate fixed to its horn.', up ? 'Open, 90°' : 'Closed, 0°', true],
    ['Release', 'Acrylic hopper', 'With the hopper mounted gate down, gravity drops the petals.', up ? 'Petals released' : 'Petals held', up],
  ]
  return (
    <section id="how-it-works" className="section">
      <div className="shell">
        <h2 className="h2">From a thumb on a switch to petals in the air.</h2>
        <p className="lead mt-5">Flip the switch below and follow the command through the system. It is a model of the real signal path and does not control any hardware.</p>
        <div className="mt-10 inline-flex flex-wrap border border-line p-1" role="group" aria-label="Simulate the transmitter signal">
          {modes.map(([m, label]) => <button key={m} aria-pressed={mode === m} onClick={() => setMode(m)} className={`px-5 py-2.5 font-medium ${mode === m ? 'bg-petal text-night' : 'text-mist'}`}>{label}</button>)}
        </div>
        <div className="mt-10 grid gap-12 lg:grid-cols-[1.3fr_1fr]">
          <ol>
            {stages.map(([role, name, text, value, on], i) => (
              <li key={role} className="grid grid-cols-[2.5rem_1fr] gap-4">
                <div className="flex flex-col items-center">
                  <span className={`grid size-9 shrink-0 place-items-center rounded-full border text-sm ${on ? 'border-petal text-petal' : 'border-line text-mist'}`}>{i + 1}</span>
                  {i < stages.length - 1 && <span aria-hidden className={`w-0.5 flex-1 ${on && stages[i + 1][4] ? 'wire-live' : 'bg-line'}`} />}
                </div>
                <div className="pb-7">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                    <h3 className="text-xl">{role}: <span className="text-mist">{name}</span></h3>
                    <span className={`text-sm font-semibold tabular-nums ${on ? 'text-petal' : 'text-mist'}`}>{value}</span>
                  </div>
                  <p className="mt-1 max-w-xl text-mist">{text}</p>
                </div>
              </li>
            ))}
          </ol>
          <figure className="mx-auto w-full max-w-sm self-start lg:sticky lg:top-28">
            <div className="relative">
              <Img name="bench-closed" sizes="384px" alt={up ? '' : 'Real hopper with the gate closed'} className={`w-full transition-opacity duration-500 ${up ? 'opacity-0' : ''}`} />
              <Img name="bench-open" sizes="384px" alt={up ? 'Real hopper with the gate open' : ''} className={`absolute inset-0 w-full transition-opacity duration-500 ${up ? '' : 'opacity-0'}`} />
            </div>
            <figcaption aria-live="polite" className="mt-3 text-sm text-mist">Gate {up ? 'open' : 'closed'}. Stills from the bench video, where the push button was the trigger.</figcaption>
          </figure>
        </div>
      </div>
    </section>
  )
}
