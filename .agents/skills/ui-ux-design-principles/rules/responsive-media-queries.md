---
title: Use Media Queries for Breakpoints
impact: HIGH
impactDescription: responsive across devices
tags: responsive, media-queries, breakpoints, mobile-first
---

## Use Media Queries for Breakpoints

Use breakpoints to adjust layouts for different screen sizes. Focus on content needs rather than specific devices.

**Incorrect: device-specific breakpoints**

```tsx
const styles = {
  container: {
    '@media (max-width: 375px)': { padding: '10px' },
    '@media (max-width: 768px)': { padding: '20px' },
    '@media (max-width: 1024px)': { padding: '30px' }
  }
}
```

**Correct: content-based breakpoints**

```tsx
// Tailwind CSS approach
function Container() {
  return (
    <div className="p-4 sm:p-6 md:p-8 lg:p-12">
      Content
    </div>
  )
}

// Or with CSS modules
.container {
  padding: 1rem;
}

@media (min-width: 640px) {
  .container { padding: 1.5rem; }
}

@media (min-width: 1024px) {
  .container { padding: 3rem; }
}
```

**Common breakpoints:**
- Mobile: default (no media query)
- Tablet: 640px (sm) or 768px (md)
- Desktop: 1024px (lg) or 1280px (xl)
- Large desktop: 1536px (2xl)

**Best practices:**
- Design mobile-first, then scale up
- Test on actual devices, not just emulators
- Use content-based breakpoints, not device-specific
- Consider landscape/portrait orientations
