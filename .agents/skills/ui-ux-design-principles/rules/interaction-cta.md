---
title: Provide Clear Calls-to-Action
impact: HIGH
impactDescription: guides user behavior
tags: interaction, cta, buttons, user-guidance
---

## Provide Clear Calls-to-Action

Make primary actions obvious and prominent. Use contrasting colors, appropriate sizing, and clear labels.

**Incorrect: unclear CTAs**

```tsx
function ProductCard() {
  return (
    <div>
      <h3>Product Name</h3>
      <p>$99</p>
      <a href="#" className="text-gray-500">Click here maybe</a>
    </div>
  )
}
```

**Correct: clear CTAs**

```tsx
function ProductCard() {
  return (
    <div className="border rounded-lg p-4">
      <h3 className="text-xl font-bold mb-2">Product Name</h3>
      <p className="text-2xl font-bold mb-4">$99</p>
      <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700">
        Add to Cart
      </button>
    </div>
  )
}
```

**CTA best practices:**
- Use action-oriented language ("Add to Cart" not "Click here")
- Make primary CTAs visually prominent (color, size, position)
- Limit primary CTAs to one per screen
- Use contrasting colors to stand out
- Ensure adequate size for touch targets (44x44px minimum)
- Provide visual feedback on hover/active states
