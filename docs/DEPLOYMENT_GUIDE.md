# Deployment Guide

This portfolio is a static single-page React + Vite application and can be deployed without a custom backend.

## Pre-Deployment Checklist
1. Update the placeholder domain `https://rishav-kumar-portfolio.example.com` in:
   - `index.html` (`canonical` link and `og:url`)
   - `public/robots.txt`
   - `public/sitemap.xml`
   - `.env.example` (if using environment config)
2. Run verification checks locally:
   ```bash
   npm run lint
   npm run build
   npm run preview
   ```

## Option 1: Vercel (Recommended)
1. Push your repository to GitHub (after reviewing everything locally).
2. Sign in to [Vercel](https://vercel.com) and click **Add New Project**.
3. Import your GitHub repository.
4. Confirm build settings:
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
5. Click **Deploy**.
6. Optionally add a `vercel.json` rewrite if you want direct unknown subpaths to serve `index.html` (allowing the custom React 404 screen to render).

## Option 2: Netlify
1. Sign in to [Netlify](https://www.netlify.com) and click **Add new site -> Import an existing project**.
2. Select your GitHub repository.
3. Configure:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
4. Click **Deploy site**.

## Optional Contact Form Backend Later
The contact form currently uses an honest `mailto:` draft workflow with client-side validation so no fake submission success is shown. If you later want direct form submissions without opening an email client, you can connect a service such as **Formspree**, **Web3Forms**, or a lightweight serverless function using environment variables—never hardcoding private keys in client source code.
