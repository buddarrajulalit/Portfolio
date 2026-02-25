# 🚀 Lalit Buddarraju — Portfolio Deployment Guide

## ✅ Build Status
`npm run build` → **PASSED** (exit code 0)

---

## 📁 Project Structure
```
c:\Resumes\Portfolio\
├── src/
│   ├── app/
│   │   ├── layout.tsx          # SEO metadata + viewport + fonts
│   │   ├── page.tsx            # Home page (all sections)
│   │   ├── globals.css         # Global styles + theme vars
│   │   └── api/
│   │       ├── github/route.ts # GitHub repos API (serverless)
│   │       └── contact/route.ts# Contact form API (Nodemailer)
│   └── components/
│       ├── Hero.tsx
│       ├── About.tsx
│       ├── Skills.tsx
│       ├── Projects.tsx
│       ├── Experience.tsx
│       ├── Certifications.tsx
│       ├── Contact.tsx
│       ├── Navbar.tsx
│       ├── Footer.tsx
│       ├── LoadingScreen.tsx
│       └── ThemeProvider.tsx
├── next.config.js              # Optimized for production
├── vercel.json                 # Vercel deployment config
├── tailwind.config.ts
├── tsconfig.json
├── .env.local                  # NOT committed to git
└── .env.local.example          # Committed — safe template
```

---

## 🔑 Required Environment Variables

| Variable | Description | Where to get it |
|---|---|---|
| `GITHUB_TOKEN` | GitHub personal access token | github.com/settings/tokens → `public_repo` scope |
| `EMAIL_USER` | Your Gmail address | Your Gmail |
| `EMAIL_PASS` | Gmail App Password (16 chars) | myaccount.google.com/apppasswords |
| `EMAIL_TO` | Where contact emails go | buddarrajulalit@gmail.com |
| `NEXT_PUBLIC_SITE_URL` | Your live Vercel URL | Set after first deploy |

---

## 🛠️ Step-by-Step Deployment

### Step 1 — Push to GitHub

```bash
# Inside c:\Resumes\Portfolio
git init
git add .
git commit -m "feat: production-ready portfolio"

# Create a new repo on github.com called "portfolio" then:
git remote add origin https://github.com/buddarrajulalit/portfolio.git
git branch -M main
git push -u origin main
```

> ⚠️ `.env.local` is in `.gitignore` — it will NOT be pushed. Good.

---

### Step 2 — Deploy on Vercel

1. Go to **[vercel.com](https://vercel.com)** → Log in with GitHub
2. Click **"Add New Project"**
3. Import your `portfolio` repository
4. Framework preset: **Next.js** (auto-detected)
5. Root directory: `./` (default)
6. Click **"Environment Variables"** and add:

```
GITHUB_TOKEN       = ghp_your_real_token
EMAIL_USER         = buddarrajulalit@gmail.com
EMAIL_PASS         = xxxx xxxx xxxx xxxx
EMAIL_TO           = buddarrajulalit@gmail.com
NEXT_PUBLIC_SITE_URL = https://your-project.vercel.app
```

7. Click **"Deploy"** → Wait ~2 minutes

---

### Step 3 — After First Deploy

1. Copy your live URL (e.g. `https://lalit-portfolio.vercel.app`)
2. Go to Vercel → Project → Settings → Environment Variables
3. Update `NEXT_PUBLIC_SITE_URL` to your live URL
4. Go to **Deployments** → **Redeploy** (to apply the new URL)

---

### Step 4 — Custom Domain (Optional)

1. Vercel → Project → Settings → Domains
2. Add your domain (e.g. `lalitbuddarraju.dev`)
3. Update DNS records as instructed by Vercel
4. Update `NEXT_PUBLIC_SITE_URL` in env vars

---

## 📧 Enable Contact Form Emails

1. Enable **2-Step Verification** on your Google account
2. Visit: [myaccount.google.com/apppasswords](https://myaccount.google.com/apppasswords)
3. Select **"Mail"** → **"Other"** → Name it "Portfolio"
4. Copy the 16-character App Password
5. Set `EMAIL_PASS` in Vercel env vars
6. Redeploy

---

## ✅ Pre-Deploy Checklist

- [x] `npm run build` passes (exit code 0)
- [x] No hardcoded `localhost` URLs in source
- [x] `.env.local` is in `.gitignore`
- [x] `vercel.json` configured with `bom1` (Mumbai) region
- [x] `next.config.js` has `removeConsole` for production
- [x] `layout.tsx` has `metadataBase` for correct OG URLs
- [x] `viewport` exported separately (Next.js 14.1+)
- [x] Contact API handles missing credentials gracefully
- [x] GitHub API has mock fallback data
- [x] All 5 real projects displayed
- [x] TypeScript strict mode — no type errors
- [ ] Set all 5 env vars in Vercel dashboard
- [ ] Set `NEXT_PUBLIC_SITE_URL` to live URL after first deploy
- [ ] Test contact form on live site

---

## 🌍 What Happens in Production

| Feature | Production Behaviour |
|---|---|
| Projects section | Fetches real GitHub repos; falls back to curated data |
| Contact form | Sends real email via Nodemailer (once `EMAIL_PASS` set) |
| Images | Optimised by Next.js Image (WebP, lazy loading) |
| Fonts | `Inter` loaded via `next/font/google` (no layout shift) |
| Console logs | Removed in production (errors/warnings kept) |
| API routes | Run as Vercel serverless functions |
| Region | `bom1` (Mumbai) — fastest for Indian visitors |
