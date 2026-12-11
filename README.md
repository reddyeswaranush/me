# Reddy Eswar Anush — Portfolio

Personal engineering portfolio showcasing work across **Machine Learning, Data Engineering, and Software Development**, built with Next.js (App Router, TypeScript), Tailwind CSS, and Framer Motion.

## Tech Stack

- **Framework**: Next.js 15 (App Router, TypeScript)
- **Styling**: Tailwind CSS + custom CSS design tokens (Obsidian Dark default + Alabaster Light toggle)
- **Typography**: Self-hosted `@fontsource/space-grotesk`, `@fontsource/plus-jakarta-sans`, and `@fontsource/jetbrains-mono`
- **Motion**: Framer Motion (`MotionConfig reducedMotion="user"`)
- **Icons**: `lucide-react`

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Configuration & Placeholders

1. **Formspree Contact Form**:
   - Copy `.env.example` to `.env.local`:
     ```bash
     cp .env.example .env.local
     ```
   - Create a form on [Formspree](https://formspree.io) and set:
     ```env
     NEXT_PUBLIC_FORMSPREE_ENDPOINT=https://formspree.io/f/<your-form-id>
     NEXT_PUBLIC_SITE_URL=https://your-domain.vercel.app
     ```
2. **Phone-Redacted Resume PDF**:
   - Replace `public/resume/Reddy_Eswar_Anush_Resume_Redacted_PLACEHOLDER.pdf` with your finalized phone-redacted PDF (and update `resumePdfPath` in `src/data/portfolio.ts` if you rename the file).

## Quality Checks

```bash
npm run lint
npm run build
```

## Deploying to Vercel via GitHub

1. Initialize Git and push to a public GitHub repository:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio release"
   git branch -M main
   git remote add origin https://github.com/reddyeswaranush/<repo-name>.git
   git push -u origin main
   ```
2. Import the repository in [Vercel](https://vercel.com), add `NEXT_PUBLIC_FORMSPREE_ENDPOINT` and `NEXT_PUBLIC_SITE_URL` in Project Settings → Environment Variables, and deploy.
