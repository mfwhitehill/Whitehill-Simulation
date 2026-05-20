# Whitehill Advisors — Crisis Simulation Platform

A Next.js-based interactive crisis simulation and readiness audit tool built on the Whitehill Cycle methodology.

## Project Structure

```
├── app/
│   ├── page.jsx          (Main component)
│   ├── layout.jsx        (Next.js layout wrapper)
│   └── globals.css       (Global styles)
├── package.json
├── next.config.js
└── .gitignore
```

## Deployment to Vercel (Free Tier)

### Option 1: Direct Git Push (Recommended)

1. **Initialize Git** (if not already done)
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Whitehill Simulation Platform"
   ```

2. **Push to GitHub**
   - Create a new repository on GitHub (whitehilladvisors/simulation or similar)
   - Push this project to GitHub:
   ```bash
   git remote add origin https://github.com/YOUR-USERNAME/repo-name.git
   git branch -M main
   git push -u origin main
   ```

3. **Deploy to Vercel**
   - Go to https://vercel.com
   - Sign in / Sign up (free tier)
   - Click "Add New" → "Project"
   - Import your GitHub repository
   - Vercel will auto-detect Next.js — click Deploy
   - **Your site is live in ~2 minutes**

### Option 2: Vercel CLI (Quick)

1. **Install Vercel CLI**
   ```bash
   npm i -g vercel
   ```

2. **Deploy**
   ```bash
   vercel
   ```
   - Follow the prompts
   - Select your project name
   - Done — you'll get a live URL immediately

## Local Development

```bash
npm install
npm run dev
```

Then open http://localhost:3000

## What's Inside

- **6 Crisis Scenarios** — Spanning cybersecurity, governance, product safety, environmental, geopolitical, and workplace incidents
- **Risk Audit** — 10-question readiness assessment with weighted scoring
- **Stakeholder Mapping** — 24+ stakeholder profiles with channel and tone guidance
- **The Whitehill Cycle** — Interactive explanation of the 4-phase methodology
- **Responsive Design** — Built for desktop and tablet

## Next Steps (Iteration)

Once deployed, you can:

1. **Mobile optimization** — Adjust grid layouts for smaller screens
2. **Add scenarios** — Expand the SCENARIOS array in `app/page.jsx`
3. **Call-to-action** — Add contact form or Calendly integration
4. **Analytics** — Track which scenarios users engage with
5. **Data export** — Allow users to download their risk audit results

## Questions?

See `package.json` for available scripts or check the Next.js documentation at https://nextjs.org/docs
