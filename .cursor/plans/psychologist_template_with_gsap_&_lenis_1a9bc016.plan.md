---
name: Psychologist Template with GSAP & Lenis
overview: Transform the doctor template into a Spanish psychologist website with comprehensive GSAP animations and Lenis smooth scrolling. All content will be translated to Spanish and adapted for psychology/mental health services.
todos:
  - id: install-deps
    content: Install GSAP and Lenis dependencies
    status: completed
  - id: create-lenis-provider
    content: Create LenisProvider component for smooth scrolling
    status: completed
  - id: create-animation-utils
    content: Create animation utilities file with GSAP helpers
    status: completed
  - id: update-layout
    content: Update layout.tsx with Lenis provider and Spanish metadata
    status: completed
  - id: translate-hero
    content: Translate and animate Hero component with GSAP
    status: completed
  - id: translate-about
    content: Translate and animate About component with psychology content
    status: completed
  - id: translate-services
    content: Translate and animate Services component with psychology services
    status: completed
  - id: translate-locations
    content: Translate Locations component with parallax effects
    status: completed
  - id: translate-footer
    content: Translate Footer component to Spanish
    status: completed
  - id: translate-header
    content: Translate Header and navigation to Spanish
    status: completed
  - id: translate-booking
    content: Translate Booking page with form animations
    status: completed
  - id: translate-whatsapp
    content: Translate WhatsApp button component
    status: completed
  - id: test-animations
    content: Test all animations and smooth scrolling functionality
    status: completed
---

# Psychologist Template Transformation Plan

## Overview

Transform the cardiologist template into a Spanish psychologist website with comprehensive GSAP animations and Lenis smooth scrolling effects.

## Key Changes

### 1. Dependencies & Setup

- Install `gsap` and `@studio-freight/lenis` packages
- Create Lenis smooth scroll provider component
- Set up GSAP ScrollTrigger plugin
- Configure animation utilities

### 2. Content Translation & Adaptation

#### Metadata & SEO ([app/layout.tsx](app/layout.tsx))

- Change `lang="en"` to `lang="es"`
- Update title: "Dra. María González | Psicóloga Clínica Certificada"
- Update description for psychology services
- Update all metadata to Spanish

#### Header ([components/header.tsx](components/header.tsx))

- Translate navigation: "Sobre Mí", "Servicios", "Ubicaciones", "Reservar Cita"
- Change doctor name to "Dra. María González"
- Update credentials (remove MD, FACC - add psychology credentials)
- Translate WhatsApp button text

#### Hero Section ([components/hero.tsx](components/hero.tsx))

- Translate all text to Spanish
- Change from cardiology to psychology focus
- Update stats: "Años de Experiencia", "Pacientes Atendidos", "Especialidades"
- Change tagline to psychology-focused messaging
- Add GSAP animations: fade-in, slide-up, stagger effects

#### About Section ([components/about.tsx](components/about.tsx))

- Translate to Spanish
- Replace medical credentials with psychology credentials:
- Psychology degree from Spanish university
- Clinical psychology specialization
- Therapy certifications
- Update specializations to psychology areas:
- Terapia Individual
- Terapia de Pareja
- Terapia Familiar
- Terapia Cognitivo-Conductual (TCC)
- Terapia de Aceptación y Compromiso (ACT)
- Manejo de Ansiedad y Depresión
- Add scroll-triggered animations

#### Services Section ([components/services.tsx](components/services.tsx))

- Translate all content
- Replace cardiac services with psychology services:
- Evaluación Psicológica Integral
- Terapia Individual
- Terapia de Pareja
- Terapia Familiar
- Terapia Cognitivo-Conductual (TCC)
- Manejo de Ansiedad y Estrés
- Update icons (Brain, Users, Heart, etc.)
- Add card hover animations and scroll reveals

#### Locations Section ([components/locations.tsx](components/locations.tsx))

- Translate to Spanish
- Update location names to Spanish cities/neighborhoods
- Translate addresses, hours, features
- Add parallax effects on location cards

#### Footer ([components/footer.tsx](components/footer.tsx))

- Translate all content
- Update services list
- Translate contact information
- Update copyright text

#### Booking Page ([app/book/page.tsx](app/book/page.tsx))

- Translate entire form to Spanish
- Update form labels and placeholders
- Change services to psychology services
- Translate success message
- Add form field animations

#### WhatsApp Button ([components/whatsapp-button.tsx](components/whatsapp-button.tsx))

- Translate button text: "Chatea con nosotros"
- Update message template to Spanish

### 3. Animation Implementation

#### Create Animation Components

- **LenisProvider** ([components/lenis-provider.tsx](components/lenis-provider.tsx))
- Wrap app with Lenis smooth scroll
- Configure Lenis options (duration, easing, etc.)

- **Animation utilities** ([lib/animations.ts](lib/animations.ts))
- Reusable GSAP animation functions
- ScrollTrigger configurations
- Fade, slide, stagger animations

#### Animation Strategy

- **Page Load**: Hero section fade-in with stagger
- **Scroll Triggers**: 
- About section: fade-in from left/right
- Services: card stagger reveal
- Locations: parallax scroll effects
- **Hover Effects**: 
- Service cards: scale and shadow
- Buttons: smooth transitions
- Navigation: underline animations
- **Smooth Scrolling**: Lenis integration throughout
- **Micro-interactions**: 
- Button clicks
- Form field focus
- Navigation transitions

### 4. Component Updates

All components will receive:

- Spanish translations
- GSAP scroll-triggered animations
- Smooth entrance effects
- Enhanced hover states
- Professional psychology-focused content

### 5. Styling Adjustments

- Maintain existing design system
- Ensure animations don't affect accessibility
- Add prefers-reduced-motion support
- Optimize animation performance

## Implementation Order

1. Install dependencies (GSAP, Lenis)
2. Create Lenis provider and animation utilities
3. Update layout with Lenis provider
4. Translate and adapt Hero section with animations
5. Translate and adapt About section with animations
6. Translate and adapt Services section with animations
7. Translate and adapt Locations section with animations
8. Translate Footer
9. Translate Header and navigation
10. Translate Booking page
11. Translate WhatsApp button
12. Update metadata and SEO
13. Test all animations and smooth scrolling
14. Verify Spanish translations

## Technical Notes

- Use `use client` directives where needed for GSAP
- Register GSAP plugins (ScrollTrigger) properly
- Implement Lenis with React hooks
- Ensure animations are performant (use `will-change` sparingly)
- Add `prefers-reduced-motion` media query support
- Test on mobile devices for touch interactions