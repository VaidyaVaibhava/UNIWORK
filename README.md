# UniWork - University Workforce Management System

A mobile-first workforce management app for university support staff with Gemini AI.

## Live Demo hi

- GitHub Pages: https://vaidyavaibhava.github.io/UNIWORK/
- Repo: https://github.com/VaidyaVaibhava/UNIWORK

## Deploy on Vercel (Recommended)
1. Import repo at https://vercel.com/new
2. vercel.json auto-configures root directory to web-console
3. Add env var: VITE_GEMINI_API_KEY
4. Deploy

## Deploy on Netlify
1. Import repo at https://app.netlify.com/start
2. netlify.toml auto-configures build settings
3. Add env var: VITE_GEMINI_API_KEY
4. Deploy

## Deploy on GitHub Pages
1. Settings -> Pages -> Source: GitHub Actions
2. Add secret: VITE_GEMINI_API_KEY
3. Push to main - deploys automatically

## Local Setup
```bash
cd web-console
cp .env.example .env  # add your Gemini key
npm install
npm run dev
```
