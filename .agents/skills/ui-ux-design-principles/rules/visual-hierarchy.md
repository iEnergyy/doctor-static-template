---
title: Establish Clear Visual Hierarchy
impact: HIGH
impactDescription: guides user attention effectively
tags: visual-design, hierarchy, typography, spacing
---

## Establish Clear Visual Hierarchy

Use size, color, spacing, and positioning to create a clear visual hierarchy that guides users' attention to the most important elements first.

**Incorrect: no clear hierarchy**

```tsx
function ProductPage() {
  return (
    <div>
      <p>Product details</p>
      <h2>Price: $99</h2>
      <h1>Product Name</h1>
      <button>Add to Cart</button>
      <p>Description text here...</p>
    </div>
  )
}
```

**Correct: clear visual hierarchy**

```tsx
function ProductPage() {
  return (
    <div className="product-page">
      <h1 className="text-4xl font-bold mb-4">Product Name</h1>
      <p className="text-xl text-gray-600 mb-6">Product details</p>
      <div className="mb-8">
        <span className="text-3xl font-bold">$99</span>
      </div>
      <button className="bg-primary text-white px-8 py-3 rounded-lg text-lg font-semibold mb-8">
        Add to Cart
      </button>
      <p className="text-base text-gray-700">Description text here...</p>
    </div>
  )
}
```

**Key principles:**
- Largest elements get most attention (headings)
- Use color contrast to emphasize important elements
- Spacing creates visual grouping
- Position important elements above the fold
