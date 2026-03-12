# ✦ CraftConnect

**AI-powered platform for discovering and connecting with Indian artisans.**

CraftConnect helps people discover authentic handmade crafts and connect directly with artisans through AI-powered discovery and cultural storytelling.

## Features

- 🤖 **AI CraftMatch** – Describe what you want in plain language; Claude AI finds matching artisans and artworks
- 🔍 **Craft Explorer** – Browse by category (Pottery, Painting, Handloom, Embroidery, Metal, Bamboo) or region
- 👤 **Artisan Profiles** – Dedicated profile pages with portfolios, stories, and craft heritage
- 🖼️ **Artwork Gallery** – Full artwork details, cultural stories, pricing, and wishlist
- ❤️ **Wishlist** – Save your favourite crafts
- 📖 **AI Craft Story Generator** – Cultural heritage stories for each craft

## Tech Stack

- **Frontend**: React 18, React Router v6
- **Styling**: Custom CSS with CSS variables (no Tailwind dependency)
- **AI**: Anthropic Claude API (`claude-sonnet-4-20250514`)
- **Fonts**: Playfair Display, DM Sans, Cormorant Garamond

## Getting Started

```bash
npm install
npm start
```

## Deploy to Vercel

1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com) → New Project
3. Import your GitHub repo
4. Framework: **Create React App** (auto-detected)
5. Click **Deploy**

No environment variables needed — the Anthropic API is called directly from the browser (handled by Claude.ai's proxy in development).

> **Note**: For production, you'll want to proxy the Anthropic API calls through a backend to protect API keys. Create a simple Express/Next.js API route and move the fetch call there.

## Folder Structure

```
src/
  components/      # Reusable UI components
    Navbar.js
    ArtworkCard.js
    ArtisanCard.js
  pages/           # Page components
    Home.js
    Explorer.js
    AISearch.js
    ArtisanProfile.js
    ArtworkDetail.js
    Wishlist.js
  data/
    data.js        # Artisan & artwork data
  App.js
  App.css
```

## License

MIT — Built with ♥ for India's artisans.
