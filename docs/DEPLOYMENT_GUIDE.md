# Deployment Guide

This portfolio is a static single-page React + Vite application and can be deployed without a custom backend.

## Pre-Deployment Checklist
1. Configure `VITE_FORMSPREE_ENDPOINT` for the Contact form:
   - Create a form in [Formspree](https://formspree.io) linked to your destination email (`rishavkumar1971@gmail.com`) and verify the email address.
   - For local testing, create `.env` (never committed) from `.env.example` and set:
     ```env
     VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/<your-form-id>
     ```
2. Update the placeholder domain `https://rishav-kumar-portfolio.example.com` in:
   - `index.html` (`canonical` link and `og:url`)
   - `public/robots.txt`
   - `public/sitemap.xml`
   - `.env.example` (if using environment config)
3. Run verification checks locally:
   ```bash
   npm run lint
   npm run build
   npm run preview
   ```

## Option 1: Vercel (Recommended — Free Hobby Plan)
1. Push your repository to GitHub (after reviewing everything locally).
2. Sign in to [Vercel](https://vercel.com) and click **Add New Project**.
3. Import your GitHub repository.
4. Confirm build settings:
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
5. Under **Environment Variables**, add:
   - **Name**: `VITE_FORMSPREE_ENDPOINT`
   - **Value**: `https://formspree.io/f/<your-form-id>`
   - **Environments**: Production, Preview, Development
6. Click **Deploy**.
   - Note: Because Vite embeds `VITE_*` variables at build time, redeploy if you add or update `VITE_FORMSPREE_ENDPOINT` after the initial deploy.

## Option 2: Netlify
1. Sign in to [Netlify](https://www.netlify.com) and click **Add new site -> Import an existing project**.
2. Select your GitHub repository.
3. Configure:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
4. Add `VITE_FORMSPREE_ENDPOINT` in **Site configuration -> Environment variables**.
5. Click **Deploy site**.
