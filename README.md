<div align="center">

# BuildMe AI

### Resume Builder & Portfolio Generator — powered by AI

[![Next.js](https://img.shields.io/badge/Next.js-16-000?logo=next.js)](https://nextjs.org)
[![Prisma](https://img.shields.io/badge/Prisma-ORM-2D3748?logo=prisma)](https://prisma.io)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-38bdf8?logo=tailwindcss)](https://tailwindcss.com)
[![License](https://img.shields.io/badge/license-MIT-green)](#license)

Build professional resumes and stunning portfolios in minutes — not hours.

[Live Demo](#) · [Report Bug](https://github.com/satyamkumarr/BuildmeAi/issues) · [Request Feature](https://github.com/satyamkumarr/BuildmeAi/issues)

</div>

---

## What is BuildMe AI?

BuildMe AI is a modern SaaS web app that helps job seekers create ATS-optimized resumes and developer portfolios using AI tools. Everything runs in browser — no downloads, no installs.

**Who is this for?**
- Students building their first resume
- Developers who need a portfolio site without writing HTML
- Job seekers who want their resume to pass ATS scans
- Anyone tired of formatting resumes in Word

---

## Features

| Feature | Description |
|---------|-------------|
| **Resume Builder** | Step-by-step form — fill fields, pick a template, done |
| **AI Tools** | Grammar checker, resume rewriter, bullet point enhancer, ATS scorer |
| **Portfolio Builder** | Create a shareable portfolio page with projects, skills, and bio |
| **8 Templates** | Modern, Minimal, Executive, Creative, Tech Pro, Classic, Bold, Elegant |
| **ATS Scoring** | Paste your resume → get a score out of 100 with fix suggestions |
| **Real-time Notifications** | Bell icon shows alerts when you save, publish, or score |
| **Export** | Download resume as PDF |
| **Dark Mode** | Full dark theme — easy on the eyes |

---

## Screenshots

> Add your own screenshots here after running the app. Recommended:
> - Dashboard overview
> - Resume editor with template preview  
> - AI Tools result page
> - Portfolio editor (3-tab view)
> - Settings page (tabbed layout)

---

## Tech Stack

| Layer | Tech |
|-------|------|
| Framework | [Next.js 16](https://nextjs.org) (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| Database | SQLite via [Prisma](https://prisma.io) |
| Auth | [Auth.js (NextAuth v5)](https://authjs.dev) |
| Animations | [Framer Motion](https://framer.com/motion) |
| Icons | [Lucide React](https://lucide.dev) |
| State | [Zustand](https://zustand-demo.pmnd.rs) |
| Payments | Stripe (optional) |
| AI | OpenAI API (optional — works with mock data too) |

---

## Getting Started

### Prerequisites

Make sure you have these installed:

- **Node.js** 18 or higher → [download here](https://nodejs.org)
- **npm** (comes with Node.js)
- **Git** → [download here](https://git-scm.com)

### Installation

**1. Clone the repo**

```bash
git clone https://github.com/satyamkumarr/BuildmeAi.git
cd BuildmeAi
```

**2. Install dependencies**

```bash
npm install
```

**3. Set up environment variables**

Copy the example env file:

```bash
cp .env.example .env
```

Or create a `.env` file in the root folder with this content:

```env
# Database (SQLite — works without any extra setup)
DATABASE_URL="file:./dev.db"

# Auth.js (generate your own secret: run `openssl rand -base64 32`)
AUTH_SECRET="your-secret-key-here"
AUTH_URL="http://localhost:3000"
AUTH_TRUST_HOST=true

# Optional — app works fine without these
OPENAI_API_KEY=""
STRIPE_SECRET_KEY=""
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

> **Note:** The app works out of the box with just `DATABASE_URL` and `AUTH_SECRET`. Everything else is optional.

**4. Set up the database**

```bash
npx prisma db push
```

This creates the SQLite database file automatically. No Postgres, no Docker, nothing extra needed.

**5. (Optional) Seed sample data**

```bash
npm run db:seed
```

**6. Start the dev server**

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. That's it — you're running.

---

## Project Structure

```
BuildmeAi/
├── prisma/
│   ├── schema.prisma        # Database schema
│   └── seed.ts              # Sample seed data
├── src/
│   ├── app/
│   │   ├── api/             # Backend API routes
│   │   ├── auth/            # Login & signup pages
│   │   ├── dashboard/       # Main app pages
│   │   │   ├── ai-tools/    # AI-powered tools
│   │   │   ├── billing/     # Subscription page
│   │   │   ├── portfolios/  # Portfolio builder
│   │   │   ├── resumes/     # Resume editor
│   │   │   ├── settings/    # Account settings
│   │   │   └── templates/   # Template gallery
│   │   ├── p/[slug]/        # Public portfolio pages
│   │   └── pricing/         # Pricing page
│   ├── components/          # Reusable UI components
│   ├── lib/                 # Auth, Prisma, Stripe config
│   └── store/               # Zustand state management
├── .env                     # Environment variables
├── package.json
└── README.md
```

---

## Available Scripts

| Command | What it does |
|---------|-----------|
| `npm run dev` | Start development server on port 3000 |
| `npm run build` | Create production build |
| `npm run start` | Run production server |
| `npm run lint` | Run ESLint checks |
| `npm run db:push` | Push schema changes to database |
| `npm run db:seed` | Seed database with sample data |
| `npm run db:studio` | Open Prisma Studio (visual DB editor) |

---

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `DATABASE_URL` | ✅ Yes | Database connection string |
| `AUTH_SECRET` | ✅ Yes | Secret key for Auth.js sessions |
| `AUTH_URL` | ✅ Yes | Your app URL |
| `OPENAI_API_KEY` | ❌ No | For real AI responses (mock data works without it) |
| `STRIPE_SECRET_KEY` | ❌ No | For payment processing |
| `AUTH_GOOGLE_ID` | ❌ No | Google OAuth login |
| `AUTH_GOOGLE_SECRET` | ❌ No | Google OAuth login |

---

## Deployment

### Deploy to Vercel (Recommended)

> **Important:** For Vercel, you'll need to switch from SQLite to PostgreSQL since Vercel is serverless.

1. Update `prisma/schema.prisma`:
   ```prisma
   datasource db {
     provider = "postgresql"
     url      = env("DATABASE_URL")
   }
   ```

2. Set up a PostgreSQL database (Vercel Postgres, Supabase, or Railway)

3. Push to GitHub and connect the repo to [Vercel](https://vercel.com)

4. Add your environment variables in Vercel dashboard

5. Deploy — Vercel handles the rest

### Run Locally (SQLite)

No setup needed. SQLite works out of the box — just run `npm run dev`.

---

## Contributing

Contributions are welcome. If you want to:

1. Fork the repo
2. Create a feature branch (`git checkout -b feature/cool-thing`)
3. Commit your changes (`git commit -m "Add cool thing"`)
4. Push to the branch (`git push origin feature/cool-thing`)
5. Open a Pull Request

Please make sure your code passes `npm run lint` before submitting.

---

## Known Issues

- Theme switcher only supports Dark mode right now
- Stripe integration needs real API keys for payment processing
- Google OAuth needs credentials from Google Cloud Console

---

## Roadmap

- [ ] Light mode support
- [ ] Drag & drop portfolio builder
- [ ] Multiple resume export formats (DOCX, PNG)
- [ ] Team/collaboration features
- [ ] Resume analytics dashboard

---

## License

MIT License — see [LICENSE](LICENSE) for details.

You can use this project for personal or commercial purposes. Just don't claim you built the original.

---

## Author

**Satyam Kumar**

Built with late nights, chai, and too many Stack Overflow tabs.

- GitHub: [@satyamkumarr](https://github.com/satyamkumarr)

---

<div align="center">

If this helped you, drop a ⭐ on the repo. It keeps me going.

</div>
