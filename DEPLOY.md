# 🚀 Quick Deployment Guide

## Deploy to Vercel (Easiest & Free!)

### Method 1: One-Click Deploy via GitHub

1. **Push to GitHub**:
   ```bash
   # Create a new repository on GitHub (github.com/new)
   # Then run these commands:
   git remote add origin https://github.com/YOUR_USERNAME/cred-clone.git
   git branch -M main
   git push -u origin main
   ```

2. **Deploy on Vercel**:
   - Go to [vercel.com/new](https://vercel.com/new)
   - Sign up/Login with GitHub
   - Click "Import Project"
   - Select your `cred-clone` repository
   - Click "Deploy" (Vercel auto-configures Next.js!)
   - **Done!** Your site is live in ~2 minutes

### Method 2: Deploy via Vercel CLI

```bash
# Login to Vercel
npx vercel login

# Deploy
npx vercel

# Follow the prompts:
# - Set up and deploy? [Y]
# - Which scope? [Select your account]
# - Link to existing project? [N]
# - What's your project's name? [cred-clone]
# - In which directory is your code located? [./]

# Your site will be live at: https://cred-clone-xxx.vercel.app
```

### Method 3: Deploy Production Build

```bash
# Deploy to production
npx vercel --prod
```

## Alternative: Deploy to Netlify

1. **Install Netlify CLI**:
   ```bash
   npm install -g netlify-cli
   ```

2. **Build and Deploy**:
   ```bash
   npm run build
   netlify deploy --prod --dir=.next
   ```

## Alternative: Deploy to Your Own Server

1. **Build the project**:
   ```bash
   npm run build
   ```

2. **Copy these files to your server**:
   - `.next/` folder
   - `public/` folder
   - `package.json`
   - `node_modules/` (or run `npm install --production` on server)

3. **Start the server**:
   ```bash
   npm start
   # Server runs on port 3000 by default
   ```

4. **Set up a reverse proxy** (nginx/Apache) to point to port 3000

## Environment Variables (if needed)

If you add any API keys or secrets later, create a `.env.local` file:

```bash
# .env.local
NEXT_PUBLIC_API_KEY=your_key_here
```

Then add them in Vercel: Settings → Environment Variables

## Custom Domain (Optional)

### On Vercel:
1. Go to Project Settings → Domains
2. Add your custom domain
3. Update your DNS records as instructed
4. **Done!** SSL certificate is automatic

## 🎉 You're Live!

After deployment, share your site:
- **Vercel**: `https://your-project.vercel.app`
- **Custom Domain**: `https://yourdomain.com`

---

**Pro Tip**: Every git push to `main` will automatically trigger a new deployment on Vercel! 🚀
