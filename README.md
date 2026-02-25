# Lalit Buddarraju — Portfolio

A modern, full-stack developer portfolio built with **Next.js 14**, **TypeScript**, **TailwindCSS**, and **Framer Motion**.

## 🚀 Features

- **Animated Hero** with particle network and TypeAnimation
- **About** section with profile card and mini skill bars
- **Skills** section with animated progress bars and category filter
- **Projects** dynamically fetched from GitHub API (buddarrajulalit)
- **Experience & Education** timeline
- **Certifications** with verified badges
- **Contact Form** with working email backend (Nodemailer)
- **Dark/Light Mode** toggle with localStorage persistence
- **Responsive** — mobile-first design
- **SEO optimized** with proper metadata
- **Loading screen** with animated progress bar

## 🛠 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: TailwindCSS + Custom CSS
- **Animations**: Framer Motion
- **Email**: Nodemailer
- **Icons**: Lucide React
- **Deployment**: Vercel

## 📦 Installation

```bash
# Install dependencies
npm install

# Setup environment variables
cp .env.local.example .env.local
# Fill in your credentials in .env.local

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## 🌐 Environment Variables

Create a `.env.local` file:

```
GITHUB_TOKEN=your_github_personal_access_token
EMAIL_USER=your_gmail@gmail.com
EMAIL_PASS=your_gmail_app_password
EMAIL_TO=your_email@gmail.com
NEXT_PUBLIC_SITE_URL=https://your-domain.vercel.app
```

### Getting Gmail App Password:
1. Go to Google Account → Security
2. Enable 2-Step Verification
3. Go to App Passwords → Generate one for "Mail"

## 🚀 Deploy to Vercel

```bash
npm install -g vercel
vercel
```

Or connect your GitHub repo to [vercel.com](https://vercel.com) for automatic deployments.

## 📁 Project Structure

```
src/
├── app/
│   ├── api/
│   │   ├── github/route.ts    # GitHub API endpoint
│   │   └── contact/route.ts   # Email contact endpoint
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
└── components/
    ├── ThemeProvider.tsx
    ├── LoadingScreen.tsx
    ├── Navbar.tsx
    ├── Hero.tsx
    ├── About.tsx
    ├── Skills.tsx
    ├── Projects.tsx
    ├── Experience.tsx
    ├── Certifications.tsx
    ├── Contact.tsx
    └── Footer.tsx
```
