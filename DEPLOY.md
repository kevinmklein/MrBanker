# Mr. Banker — Deploy Instructions

## 1. Set your API key

Create `.env.local` (already excluded from git):
```
ANTHROPIC_API_KEY=sk-ant-...
```

## 2. Deploy to Netlify (recommended — one command)

```bash
npm install -g netlify-cli
netlify login
netlify init        # create a new site
netlify env:set ANTHROPIC_API_KEY sk-ant-your-key-here
netlify deploy --build --prod
```

## 3. Deploy to Vercel (alternative)

```bash
npm install -g vercel
vercel
vercel env add ANTHROPIC_API_KEY
vercel --prod
```

## 4. Run locally

```bash
npm install
cp .env.example .env.local
# Add your API key to .env.local
npm run dev
# Open http://localhost:3000
```

## Architecture

- `/app/page.tsx` — Full SPA: Landing → Wizard → Loading → Report
- `/app/api/evaluate/route.ts` — Serverless: calls Anthropic, returns scored JSON
- `/app/api/og/route.tsx` — Edge: generates dynamic OG share image at `/api/og?score=74&idea=...&comment=...`
- `/lib/types.ts` — Shared TypeScript types
- `/lib/constants.ts` — Score bands, categories, labels

## Social Share Card

The OG image is generated dynamically at:
```
/api/og?score=74&idea=Your+idea+here&comment=Mr.+Banker+comment
```

To wire up full og:meta tags for the report page, you'd use Next.js dynamic metadata 
or add them in the share modal (already links to a preview).
