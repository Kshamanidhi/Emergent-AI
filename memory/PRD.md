# Wormit Design Agency - Product Requirements Document

**Project:** Wormit Design Agency Website  
**Date Created:** January 21, 2025  
**Status:** MVP Complete (Frontend Only)

---

## Original Problem Statement

Build a fully functional design agency website for "Wormit" including:
- Homepage with full-VH hero section featuring autoplay video placeholder
- "Branding → Product → Experiment" text below hero video
- Section: "From bucket to breakthrough" / "You think, we shape & ship"
- "Our Fuel" section: Curiosity → Craft → Ship → Learn loop
- Work portfolio page with 4-5 dummy projects
- Individual project detail pages
- Services, About, and Contact pages
- Logo hover effect (standard ⟷ wordmark)
- Modern yet minimal design with impact
- Subtle animations throughout
- Worm concept used playfully in illustrations/interactions

**User Choice:**
- Video: Simple autoplay placeholder with play button
- Images: Creative/design agency stock images
- Contact form: Frontend only (no backend integration yet)
- Color: Blue (#125CFA) from uploaded logo
- Worm illustrations: Subtle concept in animations/interactions only

---

## Architecture

**Tech Stack:**
- Frontend: React 19 + React Router DOM
- Styling: Tailwind CSS + Custom CSS
- Icons: Lucide React
- UI Components: Shadcn UI base components

**Pages:**
1. Home (`/`)
2. Work (`/work`)
3. Work Detail (`/work/:id`)
4. Services (`/services`)
5. About (`/about`)
6. Contact (`/contact`)

**Color System:**
- Background: `#1a1c1b` (dark)
- Card Background: `#302f2c` (dark gray)
- Primary Accent: `#125CFA` (blue from logo)
- Text Primary: `white`
- Text Secondary: `#888680` (gray)

---

## What's Been Implemented (January 21, 2025)

### ✅ Completed Features

**Design Updates (Latest):**
- Changed font from Inter to Space Grotesk for a more modern, clean aesthetic
- Redesigned hero section with centered rectangular video frame (16:9 aspect ratio)
- "Branding → Product → Experiment" text positioned clearly below video frame
- Fixed Our Fuel section: removed excessive drop shadow (hover-lift reduced from 8px to 4px)
- Improved visual hierarchy and spacing throughout

**Components:**
- Navbar with logo hover effect and mobile menu
- Footer with social links and contact info
- Reusable animation utilities

**Pages:**
1. **Home**
   - Centered rectangular video frame with play button (16:9 aspect ratio)
   - "Branding → Product → Experiment" flow below video
   - Supporting descriptive text
   - Vision section: "From bucket to breakthrough" / "You think, we shape & ship"
   - Our Fuel section: 4-step process (Curiosity, Craft, Ship, Learn) with fixed styling
   - Featured work preview (2 projects)
   - CTA section

2. **Work**
   - Portfolio grid with 5 projects
   - Categories: Branding, Product, Experiment
   - Hover effects and animations
   - Links to individual project pages

3. **Work Detail**
   - Hero image
   - Project info (category, year)
   - Challenge, Solution, Results sections
   - Sidebar with client, services, year
   - Next project navigation

4. **Services**
   - 4 service offerings (Branding, Product Design, Web Development, Creative Services)
   - Each with detailed offerings list
   - Process visualization (4 phases)

5. **About**
   - Agency story with worm metaphor
   - 4 core values with icons
   - Team section (4 members with initials)
   - Process loop visualization

6. **Contact**
   - Contact form with validation
   - Project type and budget selectors
   - Form submission animation (frontend only)
   - Contact info cards (email, phone, location)
   - Response time indicator

**Data Structure:**
- Mock data for 5 work projects
- Mock data for 4 services
- Mock data for 4 team members
- Mock data for 4 process steps

**Animations:**
- Fade in, fade in up, fade in left/right
- Scale in
- Text reveal
- Hover lift, hover scale, hover glow
- Smooth transitions throughout
- Staggered animation delays

---

## Prioritized Backlog

### P0 (High Priority)
- Replace video placeholder with actual video content or better placeholder
- Add smooth scroll behavior between sections
- Implement actual worm SVG illustrations/animations

### P1 (Medium Priority)
- Backend integration for contact form
- Email service integration (SendGrid/Mailgun)
- Add more interactive animations (parallax, scroll-triggered)
- Optimize images and add loading states
- Add 404 page
- SEO metadata and Open Graph tags

### P2 (Low Priority)
- Add blog section
- Client testimonials carousel
- Case study downloads (PDF)
- Dark/light mode toggle
- Accessibility audit and improvements
- Analytics integration

---

## API Contracts (Future Backend)

### Contact Form Endpoint
```
POST /api/contact
Request Body:
{
  "name": "string",
  "email": "string",
  "company": "string (optional)",
  "projectType": "string (optional)",
  "budget": "string (optional)",
  "message": "string"
}

Response:
{
  "success": boolean,
  "message": "string"
}
```

### Newsletter Subscription (Future)
```
POST /api/subscribe
Request Body:
{
  "email": "string"
}

Response:
{
  "success": boolean,
  "message": "string"
}
```

---

## User Personas

**Primary:**
- **Startup Founder Sarah:** Looking for brand identity and web design for her new SaaS product
- **Marketing Director Mike:** Needs a refresh for his company's digital presence

**Secondary:**
- **Creative Director Lisa:** Browsing for design inspiration and potential collaboration
- **Recruiter Tom:** Checking out the agency's work and culture for potential candidates

---

## Next Tasks

1. [ ] Add actual video content or enhanced placeholder
2. [ ] Implement subtle worm animation (cursor follower or scroll-triggered)
3. [ ] Backend integration for contact form
4. [ ] Email notification setup
5. [ ] Performance optimization (lazy loading, image optimization)
6. [ ] SEO optimization
7. [ ] Add Google Analytics or similar
8. [ ] Final QA and testing across devices

---

## Notes

- All images currently sourced from Unsplash
- Contact form is frontend-only with simulated submission
- Logo files stored as external assets (customer assets URLs)
- Font: Inter (Google Fonts)
- All animations use CSS keyframes and Tailwind utilities
- Worm concept is narrative-focused in About page, subtle in interactions
