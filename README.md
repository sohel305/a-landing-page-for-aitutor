# teachr.live Landing Page

A beautiful, modern landing page for teachr.live - an AI tutor application. Built with Next.js, TypeScript, Tailwind CSS, and Framer Motion.

## Design System

This landing page follows a **Minimalist Modern** design system with:
- Electric Blue gradient accents (#0052FF → #4D7CFF)
- Dual-font typography (Calistoga for headlines, Inter for body)
- Generous whitespace and intentional asymmetry
- Smooth animations and micro-interactions
- Responsive design for all devices

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Tech Stack

- **Next.js 14** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **Lucide React** - Icons (via lucide-react, needs to be added)
- **class-variance-authority** - Component variants
- **tailwind-merge** - Utility class merging

## Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout with fonts
│   ├── page.tsx            # Main landing page
│   └── globals.css         # Global styles and design tokens
├── components/
│   ├── ui/                 # Reusable UI components
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   └── section-label.tsx
│   ├── hero.tsx            # Hero section with animated graphic
│   ├── sections.tsx        # All content sections
│   └── footer.tsx          # Footer component
└── lib/
    └── utils.ts            # Utility functions
```

## Features

- ✅ Fully responsive design
- ✅ Smooth scroll animations
- ✅ Gradient text effects
- ✅ Animated hero graphic
- ✅ Inverted contrast sections
- ✅ Accessible focus states
- ✅ Optimized font loading

