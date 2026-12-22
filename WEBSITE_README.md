# APAFDS project website

React + TypeScript + Tailwind CSS, Lucide icons (via `react-icons/lu`). Prerendered to static files.

## Run
    npm install
    npm run dev        # http://localhost:5173 (restart after edits)
    npm run build      # output in dist/

## Deploy on Vercel
Push this folder to a GitHub repository, import it in Vercel and click Deploy. `vercel.json` sets the build command and output folder.
After the first deploy, change `og:image` in `index.html` to the full URL (https://your-domain/assets/img/og.jpg).

## Edit
| What | Where |
|---|---|
| Parts, specs, tests, timeline, gallery, documents, team, videos | `src/data.ts` |
| Page sections | `src/components/` |
| Colours and fonts | `src/styles.css` |
| Images, video, downloads | `public/assets/` |

A new image needs `name.webp`, `name-sm.webp` (640 px wide) in `public/assets/img/` and an entry in `src/dims.json`.
A new video: add an entry to `videos` in `src/data.ts` (`file`, `youtube`, `vimeo` or `drive`).
