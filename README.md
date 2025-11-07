# Whatshep Service — Regard AI Bot

Whatshep Service is a marketing and demo site for the Regard AI powered automation bot dedicated to WhatsApp-first service teams. Explore product value, pricing, and an interactive bot sandbox that showcases real-time responses.

## 🚀 Tech Stack

- [Next.js 14](https://nextjs.org/) with the App Router
- React 18 + TypeScript
- CSS Modules with handcrafted gradients and glassmorphism styling

## 🧑‍💻 Local Development

```bash
npm install
npm run dev
```

The app runs at `http://localhost:3000`.

## 🧪 Quality

```bash
npm run lint
```

Linting uses `next lint` with the default configuration.

## 🗂️ Project Structure

```
app/
  layout.tsx         # Root metadata and layout
  page.tsx           # Landing page composition
  globals.css        # Global theme + utilities
components/          # UI building blocks
lib/data.ts          # Structured marketing copy + content
```

## ✨ Highlights

- Hero section and sticky navigation themed around the Whatshep identity.
- Feature grid, workflow timeline, testimonials, pricing tiers, and FAQ.
- Live bot simulator that demonstrates Regard AI responses with dynamic prompts.
- Call-to-action module guiding visitors to launch or book a guided onboarding.

## 📦 Deployment

Ready for deployment on [Vercel](https://vercel.com/) via:

```bash
vercel deploy --prod --yes --token $VERCEL_TOKEN --name agentic-6f85c732
```

Verify production availability afterwards:

```bash
curl https://agentic-6f85c732.vercel.app
```

Enjoy building with Whatshep Service!
