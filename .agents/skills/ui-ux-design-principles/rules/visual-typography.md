---
title: Use Typography Effectively
impact: HIGH
impactDescription: readability and emphasis
tags: visual-design, typography, readability, hierarchy
---

## Use Typography Effectively

Use typography to create hierarchy and improve readability. Choose appropriate font sizes, line heights, and weights.

**Incorrect: poor typography**

```tsx
function Article() {
  return (
    <div>
      <h1 style={{ fontSize: '14px' }}>Article Title</h1>
      <p style={{ fontSize: '12px', lineHeight: '1' }}>
        Long paragraph text that is hard to read because the line height is too small
        and the font size is too small for comfortable reading...
      </p>
    </div>
  )
}
```

**Correct: effective typography**

```tsx
function Article() {
  return (
    <article className="max-w-3xl mx-auto">
      <h1 className="text-4xl font-bold mb-6 leading-tight">
        Article Title
      </h1>
      <p className="text-base leading-7 text-gray-700 mb-4">
        Long paragraph text that is easy to read with appropriate line height
        and font size for comfortable reading...
      </p>
    </article>
  )
}
```

**Typography best practices:**
- Use relative units (rem, em) for font sizes
- Line height: 1.5-1.75 for body text
- Limit font families: 2-3 maximum
- Create clear hierarchy with size and weight
- Ensure adequate spacing between elements
- Use readable font sizes: minimum 16px for body text
