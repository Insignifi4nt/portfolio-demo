# Cristian's Personal Website

A minimal, fast personal website showcasing AI engineering expertise with an interactive RAG demo card. Built with performance, accessibility, and mobile-first design in mind.

## ✨ Features

- **🎯 Interactive RAG Demo Card**: Expandable chat-style interface showcasing FOTA log debugging system
- **📱 Mobile-First Design**: Works perfectly from 320px to desktop
- **♿ Full Accessibility**: Keyboard navigation, ARIA attributes, screen reader support
- **🌙 Dark-First Theme**: Clean, professional design optimized for developer audience
- **⚡ Performance Optimized**: System fonts, minimal bundle, fast loading
- **📋 Copy-to-Clipboard**: Easy contact interaction with clipboard API

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Lint code
npm run lint
```

Open [http://localhost:3000](http://localhost:3000) to view the website.

## 🏗️ Project Structure

```
src/
├── app/
│   ├── globals.css          # Tailwind CSS with custom design tokens
│   ├── layout.tsx           # Root layout with SEO metadata
│   └── page.tsx             # Main page with all sections
├── components/
│   ├── Header.tsx           # Sticky navigation with active section tracking
│   ├── Hero.tsx             # Hero section with expandable chat card
│   ├── ExpandableChatCard.tsx # Interactive RAG demo component
│   ├── About.tsx            # About section
│   ├── Skills.tsx           # Skills grid
│   ├── Projects.tsx         # Featured project showcase
│   ├── Contact.tsx          # Contact cards with social links
│   └── Footer.tsx           # Footer with CV link
└── lib/
    └── utils.ts             # Utility functions (cn, etc.)

public/
├── images/profile.jpg       # Profile image used in About
└── CV.pdf                   # Downloadable CV
```

## 🎨 Design System

### Colors (Dark-First)
- **Background**: `#0B0C0E` - Deep dark background
- **Foreground**: `#EDEFF2` - Light text
- **Accent**: `#5B8CFF` - Blue accent for interactions
- **Muted**: `#A3ADBA` - Secondary text
- **Card**: `#13151A` - Card backgrounds

### Typography
- **System Stack**: Optimized for performance and readability
- **Weights**: 700-800 for headings, 400-500 for body text
- **Responsive**: CSS clamp for fluid typography

### Spacing & Layout
- **Spacing Scale**: 8/12/16/24/32/48px
- **Border Radius**: 20px for chat card, 16px elsewhere
- **Breakpoints**: 360px, 768px, 1280px

## ✏️ Content

- `src/components/Hero.tsx`: Headline, short summary, and skill chips.
- `src/components/About.tsx`: About copy; optional profile image at `/images/profile.jpg`.
- `src/components/Header.tsx`: Navbar label (logo text) and links.
- `src/components/Skills.tsx`: Skills array displayed as chips.
- `src/components/Contact.tsx`: Email and social links.
- `public/CV.pdf`: CV file linked in header/footer.

## 🛠️ Technology Stack

- **Framework**: [Next.js 15](https://nextjs.org/) with App Router
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Components**: [shadcn/ui](https://ui.shadcn.com/) components
- **Icons**: [Lucide React](https://lucide.dev/)
- **Language**: TypeScript
- **Build Tool**: Turbopack for fast development

## ♿ Accessibility Features

- **Keyboard Navigation**: Full tab navigation with visible focus
- **Screen Readers**: Semantic HTML and ARIA attributes
- **Expandable Content**: Proper `aria-expanded` and `aria-controls`
- **Reduced Motion**: Respects `prefers-reduced-motion`
- **Color Contrast**: Meets WCAG AA standards (4.5:1+)
- **Mobile Support**: Touch-friendly interactions at 320px+

## 📊 Performance Targets

- **Lighthouse Mobile**: Performance ≥90, Accessibility ≥95, Best Practices ≥90, SEO ≥90
- **Bundle Size**: <150KB gzipped
- **First Contentful Paint**: <1.5s
- **Largest Contentful Paint**: <2.5s
- **Cumulative Layout Shift**: <0.1

## 🔧 Development Commands

```bash
# Install dependencies
npm install

# Development with hot reload
npm run dev

# Type checking
npm run build

# Linting
npm run lint

# Production build
npm run build && npm start
```

## 📄 License

Private project for Cristian's personal website.
