---
title: Design Mobile First
impact: HIGH
impactDescription: better mobile experience
tags: mobile, responsive, mobile-first, progressive-enhancement
---

## Design Mobile First

Start with mobile design, then scale up for larger screens. This ensures the mobile experience is prioritized and optimized.

**Incorrect: desktop-first**

```tsx
function Layout() {
  return (
    <div className="grid grid-cols-3 gap-4">
      <div>Sidebar</div>
      <div>Content</div>
      <div>Sidebar 2</div>
    </div>
  )
}
// Breaks on mobile
```

**Correct: mobile-first**

```tsx
function Layout() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div className="order-2 md:order-1">Sidebar</div>
      <div className="order-1 md:order-2">Content</div>
      <div className="order-3">Sidebar 2</div>
    </div>
  )
}
```

**Mobile-first approach:**
1. Design for smallest screen first (320px)
2. Add enhancements for larger screens using min-width media queries
3. Prioritize content: show most important content first
4. Progressive enhancement: add features as screen size increases
5. Test on actual mobile devices

**Benefits:**
- Better mobile performance (loads only what's needed)
- Forces content prioritization
- Faster development (less to undo)
- Better user experience on mobile devices
