# CRED Website Clone

A pixel-perfect replica of the CRED website (https://cred.club/) built with Next.js, TypeScript, Tailwind CSS, and Framer Motion.

## 🚀 Features

- ✨ **12 Fully-Implemented Sections**: Hero, Trustworthy, Download CTA, Trust Messaging, Benefits, Credit Cards, Products Grid, Rewards, Security, Social Proof, Final CTA, and FAQ
- 🎨 **Premium Dark Theme**: Matching CRED's signature black background with purple/gold accents
- 📱 **Fully Responsive**: Optimized for mobile, tablet, and desktop views
- 🎭 **Smooth Animations**: Framer Motion scroll-triggered animations and micro-interactions
- ⚡ **Performance Optimized**: Built with Next.js 15 for optimal loading speed
- 🎯 **Pixel-Perfect Design**: Carefully crafted to match the original CRED aesthetic

## 📦 Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Animations**: Framer Motion
- **Deployment**: Vercel

## 🛠️ Local Development

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Navigate to the project directory:
```bash
cd /Users/astrifer/code/cred-clone
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open your browser and visit:
```
http://localhost:3000
```

The site should now be running locally with hot-reload enabled!

## 🏗️ Build for Production

To create an optimized production build:

```bash
npm run build
npm start
```

## 🌐 Deploy to Vercel

### Option 1: Deploy via Vercel CLI (Recommended)

1. Install Vercel CLI (if not already installed):
```bash
npm i -g vercel
```

2. Login to Vercel:
```bash
vercel login
```

3. Deploy the project:
```bash
vercel
```

4. Follow the prompts to complete deployment. Your site will be live at a Vercel URL!

### Option 2: Deploy via Vercel Dashboard

1. Create a free account at [vercel.com](https://vercel.com)

2. Click "New Project" and import your git repository (or upload the folder)

3. Vercel will auto-detect Next.js and configure everything

4. Click "Deploy" - your site will be live in seconds!

## 📁 Project Structure

```
cred-clone/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Main page combining all sections
│   └── globals.css         # Global styles and Tailwind config
├── components/
│   └── sections/
│       ├── Hero.tsx
│       ├── Trustworthy.tsx
│       ├── Download.tsx
│       ├── TrustSection.tsx
│       ├── Benefits.tsx
│       ├── CreditCards.tsx
│       ├── Products.tsx
│       ├── Rewards.tsx
│       ├── Security.tsx
│       ├── SocialProof.tsx
│       ├── FinalCTA.tsx
│       └── FAQ.tsx
├── public/
│   └── images/            # Static assets
├── tailwind.config.ts     # Tailwind configuration
├── next.config.mjs        # Next.js configuration
└── package.json
```

## 🎨 Design Features

### Color Palette
- **Background**: #0F0F0F (Deep black)
- **Text**: #FFFFFF (White)
- **Accent Purple**: #6C5CE7
- **Accent Gold**: #FFD700
- **Secondary Gray**: #1A1A1A

### Typography
- Large, bold headlines (6xl - 9xl)
- Clean, readable body text
- Generous spacing and padding
- System font stack for performance

### Animations
- Smooth fade-in on scroll
- Hover effects on cards and buttons
- Parallax-style scrolling
- Interactive FAQ accordion
- Micro-interactions throughout

## 📱 Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

All sections are fully responsive with optimized layouts for each breakpoint.

## ⚡ Performance

- **Lighthouse Score**: Optimized for 90+ scores
- **Image Loading**: Lazy loading with Next.js Image component
- **Code Splitting**: Automatic route-based code splitting
- **CSS**: Tailwind CSS with PurgeCSS for minimal bundle size

## 📝 Notes

- This is a **frontend replica** for demonstration purposes
- No backend functionality is implemented
- Download buttons link to the original CRED app
- Images are loaded from CRED's CDN (for demonstration)
- QR codes are placeholders

## 🔗 Original Website

Visit the original CRED website: [https://cred.club/](https://cred.club/)

## 📄 License

This project is for educational and demonstration purposes only.

---

Built with ❤️ using Next.js, TypeScript, and Tailwind CSS
