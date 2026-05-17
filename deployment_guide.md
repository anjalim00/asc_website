# 🚀 Deployment Guide: ASC Website

Your website is built using **TanStack Start**, a modern full-stack React framework configured to run with Server-Side Rendering (SSR) via **Cloudflare Workers**. 

Because GitHub Pages only supports hosting **static files** (HTML, CSS, and JS), deploying an SSR-enabled TanStack Start site directly to GitHub Pages has limitations (e.g., refreshing pages on sub-routes like `/products` will throw a 404 error because GitHub Pages doesn't run a routing server).

Here are the two best ways to deploy and view your website online.

---

## 🌟 Option A: Cloudflare Pages (Highly Recommended)
* **Cost**: 100% Free (no credit card required).
* **Speed**: Connects directly to your GitHub repository and deploys in under 2 minutes.
* **Compatibility**: Native support for your existing TanStack Start SSR configuration (`wrangler.jsonc` & `@cloudflare/vite-plugin`).

### How to set it up:
1. **Create a Free Account**: Go to [Cloudflare](https://dash.cloudflare.com/sign-up) and sign up.
2. **Go to Workers & Pages**: In the left sidebar, click on **Workers & Pages** -> **Overview**, then click **Create** -> **Pages** (the Pages tab).
3. **Connect to GitHub**: Click **Connect to Git** and authorize Cloudflare to access your public GitHub repository.
4. **Configure Build Settings**:
   * **Project Name**: `asc-website` (or whatever you prefer)
   * **Production Branch**: `main`
   * **Framework Preset**: Choose **Vite** (or leave as None)
   * **Build Command**: `npm run build`
   * **Build Output Directory**: `.output` (or `dist` depending on output folder)
5. **Add Compatibility Flags**:
   * Under **Environment Variables** / **Settings**, ensure you have `nodejs_compat` compatibility flag set if requested (matches your `wrangler.jsonc`).
6. **Deploy**: Click **Save and Deploy**. Cloudflare will automatically build and serve your site globally on a free `*.pages.dev` subdomain!

---

## 📦 Option B: GitHub Pages (Static SPA Mode)
If you strictly want to use **GitHub Pages**, we must compile the website into a static single-page application (SPA).

### Step 1: Install the `gh-pages` deploy utility
Run this command in your project terminal to install the GitHub Pages publishing tool:
```bash
npm install -D gh-pages
```

### Step 2: Update `package.json`
Open your `package.json` and add these two fields:
1. Add a `"homepage"` field at the top level:
   ```json
   "homepage": "https://<your-github-username>.github.io/<your-repo-name>",
   ```
2. Add deploy scripts under the `"scripts"` section:
   ```json
   "predeploy": "npm run build",
   "deploy": "gh-pages -d dist"
   ```

### Step 3: Configure routing fallback for 404s
Since GitHub Pages doesn't have a backend router, refreshing `https://yourname.github.io/products` directly will result in a GitHub 404 page.
To bypass this:
1. Make a copy of `dist/index.html` inside your build folder and rename it to `404.html` before deploying.
2. Or use a standard GitHub Actions workflow that deploys your static build and copies `index.html` to `404.html` automatically.

### Step 4: Deploy
Simply run the deploy script in your terminal:
```bash
npm run deploy
```
GitHub Pages will automatically create a `gh-pages` branch and publish your site!

---

> [!TIP]
> **Why Cloudflare Pages is superior here**: Because Cloudflare Pages fully understands SSR, it runs your `server.ts` entry point natively. You don't have to worry about route 404 errors, custom domain hacks, or SPA workarounds!
