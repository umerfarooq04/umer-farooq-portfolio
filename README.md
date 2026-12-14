# Muhammad Umer Farooq — Portfolio

Personal portfolio for Muhammad Umer Farooq: UI/UX designer, software engineer and AI explorer.

Built with Vite, React, TypeScript and Framer Motion. The hero "AI core" is a lightweight Canvas 2D neural graph (no WebGL/Three.js), and it pauses under `prefers-reduced-motion`.

## Scripts

```bash
npm install
npm run dev      # local dev server
npx netlify-cli dev # local dev server with the /api/assistant function
npm run build    # type-check + production build to dist/
npm run lint
npm run preview  # serve the production build
```

## Editing content

All copy lives in `src/data/content.ts`. Any string starting with `TODO:` is rendered on the page as a visible dashed "Placeholder" chip, so nothing unverified is presented as fact. Replace them with real details:

- `profile.linkedin` — LinkedIn URL
- `profile.resume` — add your PDF at `public/cv/Muhammad-Umer-Farooq-CV.pdf`
- `experience` — Pentavio start date, previous roles/education
- `projects` — tools, roles, links and case-study sections for EasyBilty, CodeSync, Lucky Draw, Kasb-e-Hunar

### Project screenshots

Each project renders an illustrative CSS/SVG preview. To use a real screenshot, put the image in `public/projects/` and set `image: '/projects/easybilty.png'` on the project.

## Theme

Day/Night mode follows the system preference on first visit, then persists in `localStorage` (`umer-theme`). Tokens for both themes are in `src/styles/tokens.css`.

## Ask Umer's AI

The assistant endpoint supports Vercel (`api/assistant.ts`) and Netlify (`netlify/functions/assistant.ts`). To deploy directly from this folder without GitHub, run `npx netlify-cli login`, then `npx netlify-cli deploy --prod`; follow the prompts to create or select a Netlify site. The Netlify configuration builds the Vite app and publishes its serverless function.

The assistant backend uses OpenAI. Set `OPENAI_API_KEY` as a server-side environment variable in your hosting provider (for Netlify, give it Functions access). Set `VITE_ASSISTANT_API_URL` to `/api/assistant` for the site build. When running `npx netlify-cli dev`, make sure `OPENAI_API_KEY` is available to the Netlify CLI process. For local Vercel development, make sure it is available to `vercel dev`; if the project is linked, `vercel env pull .env.local` can pull its configured variables. Restart the dev server after changing environment variables. Keep the API key server-side and never commit `.env.local`.

The endpoint accepts:

```json
POST { "messages": [{ "role": "user", "content": "..." }], "context": "<site content summary>" }
```

and returns `{ "reply": "..." }`. Without an endpoint, the panel says it is offline and links visitors to the relevant section. See `src/lib/assistant.ts`.
