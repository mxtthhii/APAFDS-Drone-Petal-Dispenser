import { useRef, useState } from 'react'
import { LuExternalLink, LuPlay } from 'react-icons/lu'
import { videos, type Video } from '../data'

const embedUrl = (v: Extract<Video, { id: string }>) => ({
  youtube: `https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1`,
  vimeo: `https://player.vimeo.com/video/${v.id}?autoplay=1`,
  drive: `https://drive.google.com/file/d/${v.id}/preview`,
}[v.kind])

export default function Demo() {
  const [n, setN] = useState(0)
  const [started, setStarted] = useState(false)
  const ref = useRef<HTMLVideoElement>(null)
  const v = videos[n]
  const play = (t?: number) => {
    setStarted(true)
    const el = ref.current
    if (!el) return
    if (t !== undefined) el.currentTime = t
    void el.play()
  }
  return (
    <section id="demonstration" className="section bg-[#060a17]">
      <div className="shell">
        <h2 className="h2">See the hardware move.</h2>
        {videos.length > 1 && (
          <div className="mt-8 flex flex-wrap gap-x-8 gap-y-2 border-b border-line" role="group" aria-label="Choose a video">
            {videos.map((x, i) => (
              <button key={x.tab} aria-pressed={i === n} onClick={() => { setN(i); setStarted(false) }} className={`-mb-px border-b-2 py-3 font-medium ${i === n ? 'border-petal' : 'border-transparent text-mist'}`}>{x.tab}</button>
            ))}
          </div>
        )}
        <div className="mt-8 grid items-center gap-10 lg:grid-cols-[1.5fr_1fr]">
          <div className="relative flex h-[min(78dvh,44rem)] items-center justify-center overflow-hidden bg-black">
            <img src={v.poster} alt="" aria-hidden className="absolute inset-0 size-full scale-110 object-cover opacity-30 blur-2xl" />
            <div className={`relative h-full max-w-full ${v.kind === 'file' ? 'aspect-[478/850]' : 'w-full'}`}>
              {v.kind === 'file' ? (
                <video ref={ref} key={v.src} src={v.src} poster={v.poster} controls={started} playsInline preload="metadata" onPlay={() => setStarted(true)} className="size-full object-contain" aria-label={v.title} />
              ) : started ? (
                <iframe src={embedUrl(v)} title={v.title} allow="autoplay; fullscreen; picture-in-picture" allowFullScreen className="size-full border-0" />
              ) : (
                <img src={v.poster} alt="" className="size-full object-contain" />
              )}
              {!started && (
                <button onClick={() => play()} aria-label={`Play: ${v.title}`} className="group absolute inset-0 grid place-items-center bg-black/25">
                  <span className="grid size-20 place-items-center rounded-full bg-petal text-night transition-transform group-hover:scale-110"><LuPlay className="ml-1 size-8 fill-current" /></span>
                </button>
              )}
            </div>
          </div>
          <div>
            <h3 className="text-2xl">{v.title}</h3>
            <p className="mt-3 text-mist">{v.text}</p>
            {v.kind === 'file' && (
              <ul className="mt-7 border-t border-line">
                {v.chapters.map(([t, label]) => (
                  <li key={label}><button onClick={() => play(t)} className="flex w-full justify-between border-b border-line py-3 text-left hover:text-petal">
                    <span>{label}</span><span className="text-mist tabular-nums">0:{String(Math.floor(t)).padStart(2, '0')}</span>
                  </button></li>
                ))}
              </ul>
            )}
            {v.kind === 'drive' && (
              <a className="btn btn-line mt-7" href={`https://drive.google.com/file/d/${v.id}/view`} target="_blank" rel="noreferrer">Open in Google Drive <LuExternalLink aria-hidden /></a>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
