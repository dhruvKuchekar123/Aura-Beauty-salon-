# Aura Beauty Salon 

A luxury, high-end, responsive beauty salon website built with React 19, TypeScript, Vite, and Tailwind CSS.

🌐 **Live Demo:** [https://aurabeauty-salon.netlify.app/](https://aurabeauty-salon.netlify.app/)

![Aura Beauty Salon Preview](public/images/hero_background.png)

## ✨ Features & Enhancements

- **✨ Luxury Aesthetic & Design System:** Curated color palette featuring warm neutrals (`#FAF7F0`), rich gold accents (`#C9A227`), and dark charcoal tones (`#2B2B2B`) paired with Google Fonts (`Cormorant Garamond` & `Plus Jakarta Sans`).
- **🖼️ Masterpiece Gallery with Interactive Filtering:**
  - **Category Tabs:** Filter by *All*, *Hair*, *Bridal*, *Spa*, *Nails*, or *Interior* with live item counters.
  - **Uniform Responsive Grid:** Neatly arranged 4-column responsive grid with standardized aspect ratio cards.
  - **Hover Effects & Lightbox:** Smooth hover zoom, title cards, category badges, and a full-screen interactive lightbox viewer.
- **🌟 Home Page Hero Background:** High-resolution luxury salon interior background with soft ambient lighting and zero text/watermark artifacts.
- **📅 Interactive Booking System:** Multi-step service selection, appointment scheduling form with validation, and client dashboard.
- **⚡ Deploy Ready:** Configured for one-click deployment on **Netlify** (`_redirects`) and **Vercel** (`vercel.json`) with SPA route rewrite rules.

## 🛠️ Tech Stack

- **Core:** React 19, TypeScript, Vite
- **Styling:** Tailwind CSS, PostCSS, Custom Design Tokens
- **Animations:** Framer Motion
- **Icons:** Google Material Symbols & Lucide React
- **Form Validation:** React Hook Form & Zod
- **Routing:** React Router DOM v7

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher)
- npm or yarn

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/dhruvKuchekar123/Aura-Beauty-salon-.git
   ```

2. **Navigate into the project directory:**
   ```bash
   cd Aura-Beauty-salon-
   ```

3. **Install dependencies:**
   ```bash
   npm install
   ```

### Running Locally

Start the Vite development server:
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

### Building for Production

Build the optimized production bundle:
```bash
npm run build
```
The output will be saved in the `dist` folder.

## 🌐 Deploying

### Option A: Netlify (Recommended)
1. Run `npm run build`.
2. Drag and drop the `dist` folder to [app.netlify.com/drop](https://app.netlify.com/drop) or run `npx netlify-cli deploy --prod --dir=dist`.

### Option B: Vercel
Run `npx vercel` in the project root and follow the prompts.

---
Developed for **Aura Beauty Salon**.
