# Ryan Juergens — UF International Scholars Program ePortfolio

Editorial 5-page ePortfolio documenting my global learning journey through the University of Florida International Scholars Program (ISP), including **UF in Brazil: Developing Innovative Housing Solutions with AI** (São Paulo & Recanto dos Humildes, Dec 2026) and the **OndaClara** water reporting and community advocacy platform.

## Live Site
- **Custom URL**: https://ryan-global-gator.cloud.run
- **Default Cloud Run URL**: https://ryan-juergens-isp-eportfolio-820955134541.us-east1.run.app

## Quick Content Edits

Almost all portfolio text, social links, coursework, skills, essay paragraphs, and gallery metadata live in a single typed file:

- **`src/data/portfolioContent.ts`** — Look for `// TODO:` markers to update:
  - Your direct LinkedIn profile URL (`https://www.linkedin.com/in/...`)
  - Your Instagram handle
  - Exact UF course codes when available
  - Optional Experience #2 slot (`visible: true`)
  - Additional gallery photos or short video clips
- **`public/resume.pdf`** — Drop your resume PDF here; the **View / Download Resume** button on `/about` automatically detects `/resume.pdf` and enables viewing/downloading.
- **`public/media/`** — Add new photos or `.mp4` clips here and reference them as `/media/<filename>` in `src/data/portfolioContent.ts`.

## Local Development

```bash
npm install
npm run dev
```

## Production Build & Start

```bash
npm run build
npm start
```
