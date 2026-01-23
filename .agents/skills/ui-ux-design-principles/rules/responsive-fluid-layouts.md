---
title: Use Fluid Layouts
impact: HIGH
impactDescription: adapts to screen size
tags: responsive, layout, flexbox, grid, relative-units
---

## Use Fluid Layouts

Use relative units (%, em, rem) instead of fixed pixels. Implement CSS Grid and Flexbox for flexible layouts.

**Incorrect: fixed pixel layout**

```tsx
function Layout() {
  return (
    <div style={{ width: '1200px', padding: '20px' }}>
      <div style={{ width: '300px' }}>Sidebar</div>
      <div style={{ width: '900px' }}>Content</div>
    </div>
  )
}
```

**Correct: fluid layout**

```tsx
function Layout() {
  return (
    <div className="w-full max-w-7xl mx-auto p-4 md:p-8">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <aside className="md:col-span-1">Sidebar</aside>
        <main className="md:col-span-3">Content</main>
      </div>
    </div>
  )
}
```

**Best practices:**
- Use `rem` or `em` for typography and spacing
- Use `%` or `vw/vh` for container widths
- Use `max-width` to prevent content from becoming too wide
- Use CSS Grid for two-dimensional layouts
- Use Flexbox for one-dimensional layouts
- Avoid fixed pixel widths except for borders and small details
