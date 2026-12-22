import { useState } from 'react'
import { LuDownload, LuExternalLink, LuPlay } from 'react-icons/lu'
import { docs, journey, shots, team, tests, type Shot } from '../data'
import { Img, useLightbox } from './ui'

export function Journey() {
  const open = useLightbox()
  return (
    <section id="journey" className="section border-t border-line bg-char">
      <div className="shell">
        <h2 className="h2">How it was developed.</h2>
        <ol className="mt-14">
          {journey.map((j, i) => {
            const shot: Shot = j.image === 'arch'
              ? { file: '/assets/img/system_architecture.png', title: j.stage, group: 'Diagrams' }
              : { image: j.image, title: j.stage, group: 'Photographs' }
            return (
              <li key={j.stage} data-reveal className="relative grid gap-5 border-l border-line pb-12 pl-8 last:pb-0 sm:grid-cols-[1fr_18rem] sm:gap-10">
                <span aria-hidden className="absolute top-2 -left-[5px] size-[9px] rounded-full bg-petal" />
                <div>
                  <h3 className="text-2xl">{i + 1}. {j.stage}</h3>
                  <p className="mt-1 text-sm text-petal">{j.review}</p>
                  <p className="mt-3 max-w-xl text-mist">{j.text}</p>
                </div>
                <button className="zoom aspect-[16/10] max-sm:order-last" onClick={() => open([shot])} aria-label={`View image for ${j.stage}`}>
                  {j.image === 'arch'
                    ? <img src="/assets/img/system_architecture.png" alt="System architecture diagram" loading="lazy" className="bg-white !object-contain" />
                    : <Img name={j.image} alt={j.stage} sizes="18rem" />}
                </button>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}

export function Testing() {
  return (
    <section id="testing" className="section">
      <div className="shell">
        <h2 className="h2">What has been tested.</h2>
        <div className="mt-10 grid gap-px bg-line md:grid-cols-2">
          <div className="border-t-2 border-petal bg-night py-5 md:pr-8"><h3 className="text-2xl">Bench testing: documented</h3><p className="mt-2 text-mist">Six checks on the X500 V2 test bench, listed below as reported.</p></div>
          <div className="border-t-2 border-mist bg-night py-5 md:pl-8"><h3 className="text-2xl">Flight testing: not documented</h3><p className="mt-2 text-mist">No in-flight petal release is reported. In-flight imagery on this site is a 3D render.</p></div>
        </div>
        <table className="mt-10 w-full text-left max-md:block">
          <thead className="max-md:sr-only"><tr className="border-b border-line text-sm text-mist"><th className="py-3 font-medium">Bench test</th><th className="py-3 font-medium">Procedure</th><th className="py-3 font-medium">Observation</th></tr></thead>
          <tbody className="max-md:block">
            {tests.map(([t, p, o]) => (
              <tr key={t} className="border-b border-line align-top max-md:block max-md:py-4">
                <th scope="row" className="py-4 pr-6 font-semibold max-md:block max-md:py-0">{t}</th>
                <td className="py-4 pr-6 text-mist max-md:block max-md:py-1">{p}</td>
                <td className="py-4 max-md:block max-md:py-0">{o}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}

const filters = ['All', 'Photographs', 'Video', '3D renders', 'Diagrams'] as const

export function Gallery() {
  const [f, setF] = useState<(typeof filters)[number]>('All')
  const open = useLightbox()
  const list = shots.filter((s) => f === 'All' || s.group === f)
  return (
    <section id="gallery" className="section border-t border-line bg-char">
      <div className="shell">
        <h2 className="h2">Gallery.</h2>
        <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Filter gallery">
          {filters.map((x) => <button key={x} aria-pressed={f === x} onClick={() => setF(x)} className={`border px-4 py-2 text-sm font-medium ${f === x ? 'border-petal bg-petal text-night' : 'border-line text-mist'}`}>{x}</button>)}
        </div>
        <ul className="mt-10 columns-1 gap-5 sm:columns-2 lg:columns-3">
          {list.map((s, i) => (
            <li key={s.title} className="mb-6 break-inside-avoid">
              <figure>
                <button className="zoom relative" onClick={() => open(list, i)} aria-label={`${s.video ? 'Play' : 'View'}: ${s.title}`}>
                  {s.file
                    ? <img src={s.file} alt={s.title} loading="lazy" className="bg-white p-2" />
                    : <Img name={s.image!} alt={s.title} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" />}
                  {s.video && <span className="absolute inset-0 grid place-items-center"><span className="grid size-16 place-items-center rounded-full bg-petal text-night"><LuPlay className="ml-1 size-6 fill-current" /></span></span>}
                </button>
                <figcaption className="mt-2 text-sm text-mist">{s.group === '3D renders' ? '3D render: ' : ''}{s.title}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function Documentation() {
  return (
    <section id="documentation" className="section">
      <div className="shell">
        <h2 className="h2">Documentation and downloads.</h2>
        <ul className="mt-12 border-t border-line">
          {docs.map((d) => (
            <li key={d.title} className="grid items-center gap-3 border-b border-line py-5 md:grid-cols-[1fr_1.4fr_8rem_11rem]">
              <h3 className="text-xl">{d.title}</h3>
              <p className="text-mist">{d.text}</p>
              <span className="text-sm text-mist">{d.type}</span>
              <a className="btn btn-line justify-self-start md:justify-self-end" href={d.href} {...(d.download ? { download: true } : { target: '_blank', rel: 'noreferrer' })} aria-label={`${d.download ? 'Download' : 'Open'} ${d.title}`}>
                {d.download ? <><LuDownload aria-hidden /> Download</> : <><LuExternalLink aria-hidden /> Open</>}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function Team() {
  return (
    <section id="team" className="section border-t border-line bg-char">
      <div className="shell">
        <h2 className="h2">Project team.</h2>
        <p className="lead mt-5">B.Tech Computer Science and Engineering (AI and Machine Learning), School of Computer Science and Engineering, VIT Chennai. Course BCSE428L, Fall Semester 2026–27.</p>
        <ul className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {team.map(([n, id]) => <li key={id} className="border-t border-line pt-4"><h3 className="text-xl">{n}</h3><p className="mt-1 text-sm text-mist">{id}</p></li>)}
        </ul>
        <p className="mt-12 text-mist">Project guide: <span className="font-semibold text-ivory">Dr. Maria Anu V.</span></p>
      </div>
    </section>
  )
}
