# Marcus Vale — concept study

A fictional concept site for an invented athlete, **Marcus Vale** (WR, Harbor City Tidewolves, Summit Football Circuit). The project explores scroll-driven storytelling: a lens-distorted hero portrait, animated career statistics, draggable galleries, and a Journal you can navigate by dragging or swiping. Layout and motion were inspired by studying a personal athlete website.

Everything shown is invented: the athlete, team, league, brands, statistics, and quotes. All imagery, video, logos, and audio are procedurally generated for this study. There are no real photographs, trademarks, or contact details; the email address uses the reserved `example` domain.

## Run locally

Use Node.js 22 and npm.

```bash
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000/). No environment variables are required. The site makes no third-party requests.

## Explore the site

| Route | Experience |
| --- | --- |
| `/` | Interactive hero, Signature Moments, partnerships, and a gallery |
| `/on-field` | Career statistics, records, and cleat gallery |
| `/off-field` | Editorial and video features |
| `/foundation` | Foundation programs, community imagery, and films |
| `/partnerships` | Expandable partner profiles and media galleries |
| `/journal` | Draggable collection with video and item details |
| `/inquiries` | Placeholder email links |
| `/privacy`, `/terms` | Short concept-study notices |

Journal items can be opened directly. Try [`/journal?item=cleat-gold`](http://localhost:3000/journal?item=cleat-gold).

## Check and build

```bash
npm run typecheck
npm run build
npm start
```
