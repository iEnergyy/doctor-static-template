---
title: Use Touch-Friendly Elements
impact: HIGH
impactDescription: mobile usability
tags: mobile, touch, accessibility, mobile-first
---

## Use Touch-Friendly Elements

Ensure interactive elements are large enough for touch (minimum 44x44 pixels). Provide adequate spacing between touch targets.

**Incorrect: small touch targets**

```tsx
function Button() {
  return (
    <button style={{ width: '20px', height: '20px' }}>
      ×
    </button>
  )
}
// Too small for touch
```

**Correct: touch-friendly**

```tsx
function Button() {
  return (
    <button 
      className="w-11 h-11 flex items-center justify-center"
      aria-label="Close"
    >
      ×
    </button>
  )
}
// 44x44px minimum
```

**Requirements:**
- Minimum touch target: 44x44 pixels (iOS) or 48x48 pixels (Material Design)
- Spacing: at least 8px between touch targets
- Consider thumb zones: place primary actions in easy reach areas
- Provide visual feedback on touch (active states)

**Thumb zone considerations:**
- Primary actions: bottom-center (easy thumb reach)
- Secondary actions: top corners
- Navigation: bottom navigation bar or hamburger menu
