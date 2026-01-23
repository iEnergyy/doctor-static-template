---
title: Optimize Images and Assets
impact: HIGH
impactDescription: faster load times
tags: performance, images, optimization, webp, lazy-loading
---

## Optimize Images and Assets

Compress images, use appropriate formats (WebP, AVIF), and serve appropriately sized images.

**Incorrect: unoptimized images**

```tsx
function Image() {
  return <img src="/large-uncompressed.jpg" alt="Photo" />
}
// Large file size, slow loading
```

**Correct: optimized images**

```tsx
// Next.js Image component
import Image from 'next/image'

function OptimizedImage() {
  return (
    <Image
      src="/photo.jpg"
      alt="Photo"
      width={800}
      height={600}
      quality={85}
      loading="lazy"
    />
  )
}
```

**Optimization techniques:**
- Use modern formats: WebP, AVIF (with fallbacks)
- Compress images: reduce file size while maintaining quality
- Serve responsive images: use srcset for different screen sizes
- Lazy load: load images below the fold on demand
- Use appropriate dimensions: don't serve 2000px images for 400px displays
- Consider CDN: use content delivery networks for faster delivery
