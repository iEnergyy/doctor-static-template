---
title: Create Intuitive Navigation
impact: HIGH
impactDescription: reduces cognitive load
tags: interaction, navigation, ux, information-architecture
---

## Create Intuitive Navigation

Design navigation that follows user expectations and common patterns. Use clear labels and logical grouping.

**Incorrect: confusing navigation**

```tsx
function Navigation() {
  return (
    <nav>
      <a href="/a">Section A</a>
      <a href="/z">Section Z</a>
      <a href="/m">Section M</a>
      <a href="/b">Section B</a>
    </nav>
  )
}
// No logical order, unclear structure
```

**Correct: intuitive navigation**

```tsx
function Navigation() {
  return (
    <nav aria-label="Main navigation">
      <ul className="flex space-x-6">
        <li><a href="/home">Home</a></li>
        <li><a href="/products">Products</a></li>
        <li><a href="/about">About</a></li>
        <li><a href="/contact">Contact</a></li>
      </ul>
    </nav>
  )
}
```

**Navigation best practices:**
- Use familiar patterns (top nav, sidebar, bottom nav)
- Clear, descriptive labels
- Logical grouping and hierarchy
- Consistent placement across pages
- Breadcrumbs for deep navigation
- Mobile: hamburger menu or bottom navigation
- Indicate current page/location
- Limit top-level items (5-7 maximum)
