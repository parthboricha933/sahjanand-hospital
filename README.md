# Sahjanand Multi-Speciality Hospital — Official Website

A modern, responsive multi-department website for **Sahjanand Multi-Speciality Hospital, Rajula, Gujarat** — featuring three departments: **Gynecology & Obstetrics** (primary), **Orthopedics**, and **Ayurveda**.

## 🏥 About

Sahjanand Multi-Speciality Hospital provides comprehensive healthcare under one roof. This website serves as the digital front door for all three departments, allowing patients to explore services, meet doctors, and book appointments seamlessly through a unified interface with department-specific themes.

## 🏗 Architecture

The website uses a **single-page department switching** architecture. A fixed department switcher bar at the top allows visitors to toggle between three full-featured department sites:

| Department | Theme Color | Default | Sections |
|-----------|-------------|---------|----------|
| **Gynecology & Obstetrics** | Pink (#be185d / #ec4899) | ✅ Yes | Hero, Features, Stats, About, 10 Treatments, 3 Doctors, Testimonials, Contact |
| **Orthopedics** | Blue (#1e40af / #38bdf8) | — | Hero, About with Stats, 6 Services, 2 Doctors, Testimonials, Contact |
| **Ayurveda** | Green-Gold (#1a4a2e / #c9a84c) | — | Hero, Features, About, 4 Treatments, 3 Doctors, 6 Facilities, Gallery, Testimonials, Contact |

### Component Structure

```
src/
├── app/
│   ├── page.tsx              # Main page — department switcher + routing
│   ├── layout.tsx            # Root layout (fonts, metadata, globals)
│   └── globals.css           # All custom CSS + animations
├── components/
│   ├── gynecology-site.tsx    # Full Gynecology department website
│   ├── orthopedics-site.tsx   # Full Orthopedics department website
│   └── ayurveda-site.tsx      # Original Ayurvedic hospital website (unchanged)
├── hooks/
│   └── use-scroll-animate.ts # IntersectionObserver hook for scroll animations
└── lib/
    └── utils.ts
```

## ✨ Features

### Global
- **Department Switcher** — Fixed top bar with colored tab indicators per department
- **Stripe Loading Bar** — Welcome loading animation (green-gold gradient)
- **Smooth Transitions** — Fade + translateY between department switches
- **Fully Responsive** — Mobile-first design with hamburger menus per department

### Per Department
- **Hero Slider** — Full-screen image carousel with bouncy slideExpandUp text animations (staggered delays)
- **Scroll Animations** — Elements animate on scroll using IntersectionObserver
- **Parallax Sections** — Treatment/service backgrounds with parallax scrolling
- **Sticky Headers** — Transparent over hero → solid color on scroll
- **Testimonial Carousels** — Auto-scrolling patient review carousels with dots navigation
- **Contact/Appointment Forms** — Department-specific forms with service dropdowns
- **Feature Boxes** — Hover-scaling cards with department-themed icons
- **Doctor Profiles** — Cards with hover effects, qualifications, and appointment links

## 🎨 Design System

| Department | Primary | Accent | Dark BG | Light BG |
|-----------|---------|--------|---------|----------|
| Gynecology | `#be185d` | `#ec4899` | `#1a2744` | `#fdf2f8` |
| Orthopedics | `#1e40af` | `#38bdf8` | `#1a2744` | `#eff6ff` |
| Ayurveda | `#1a4a2e` | `#c9a84c` | `#1a4a2e` | `#f5f5f0` |

- **Typography**: Playfair Display (headings) + Lato (body)
- **Animations**: slideExpandUp (elastic bounce), parallax, scaleAppear, fade-in-on-scroll
- **No external animation libraries** — pure CSS + IntersectionObserver

## 🛠 Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS 4 + Custom CSS
- **UI Icons**: Lucide React
- **Deployment**: Vercel

## 🚀 Getting Started

```bash
# Install dependencies
bun install

# Run development server
bun run dev

# Run lint
bun run lint
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📄 License

© Sahjanand Multi-Speciality Hospital, Rajula. All rights reserved.
