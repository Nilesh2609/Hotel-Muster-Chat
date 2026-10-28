# Rennschuh Chat

Prototype AI guest chatbot for Hotel Rennschuh, Göttingen: answers guest questions in German or English from the hotel's own knowledge base.

## Local setup

Needs Node.js 20 or newer.

```bash
npm install
cp .env.example .env.local   # then paste your two API keys into .env.local
npm run dev                  # open http://localhost:3000
```

Other commands:

- `npm run build`: production build (checks for TypeScript errors)
- `npm run lint`: lint

## Environment variables

| Name | Where | Notes |
|---|---|---|
| `GOOGLE_GENERATIVE_AI_API_KEY` | `.env.local`, Vercel | From Google AI Studio, free tier |
| `GROQ_API_KEY` | `.env.local`, Vercel | From console.groq.com, free tier, fallback on 429 or 5xx |

Both keys are server-only. Never prefix them with `NEXT_PUBLIC_` and never commit `.env.local`.

## Editing the knowledge base

Everything the bot knows about the hotel is in `content/*.md` (one file per topic, see `CLAUDE.md` section 5).

- To change a fact, edit the Markdown file only. No code changes needed.
- Anything the bot must not guess goes in `content/unknowns.md`. When the hotel confirms one of those facts, move it into the right topic file.
- Keep the "Source: … collected <date>" line at the top of each file up to date.

See `CLAUDE.md` for the project rules and roadmap, and `build-plan.md` for the build steps and test questions.

## Troubleshooting

- **Chat answers "something went wrong" and the Vercel log says `AI_LoadAPIKeyError`:** the live site can't see the API keys. Check both names in Vercel (Settings → Environment Variables), then rebuild. Vercel only reads new keys when it builds; pushing any commit to GitHub triggers a build.
