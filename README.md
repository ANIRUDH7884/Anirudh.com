# Anirudh T Anil — Portfolio Setup Guide

## Files
- `index.html` — The complete portfolio (open in browser or serve with Node)
- `server.js` — Node.js + Nodemailer backend
- `.env.example` — Environment variable template

## Quick Start

### 1. Install dependencies
```bash
npm init -y
npm install express nodemailer cors dotenv
```

### 2. Configure .env
Copy `.env.example` to `.env` and fill in:
```
EMAIL_USER=anirudhtanil85@gmail.com
EMAIL_PASS=your_gmail_app_password
```

**Getting a Gmail App Password:**
1. Go to myaccount.google.com
2. Security → 2-Step Verification (enable it)
3. Security → App passwords → Create one for "Mail"
4. Copy the 16-character password

### 3. Run
```bash
node server.js
# Open http://localhost:3000
```

## Adding Your Photos

In `index.html`, search for `img-placeholder` divs and replace them:

**Hero photo:**
```html
<!-- Find this block in #hero and replace with: -->
<img src="./your-photo.jpg" alt="Anirudh T Anil" />
```

**About photo:**
```html
<!-- Find this block in #about and replace with: -->
<img src="./your-about-photo.jpg" alt="Anirudh T Anil" />
```

**Project screenshots:**
Search for `project-card-img` divs and replace the placeholder divs with:
```html
<img src="./screenshots/haulysnc.png" alt="HaulSync" />
```

## Theme Colors
The theme switcher has 5 themes:
- 🌑 Dark (default) — Deep navy + cyan
- ☀️ Light — Clean white + blue  
- 🌙 Midnight — Deep blue + sky
- 🌿 Forest — Dark green + emerald
- 🔥 Ember — Dark brown + orange

## Deployment
Deploy on Vercel, Railway, Render, or any Node.js host.
For static-only (no contact form), deploy `index.html` on GitHub Pages or Netlify.
