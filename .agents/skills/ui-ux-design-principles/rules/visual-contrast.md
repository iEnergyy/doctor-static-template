---
title: Maintain Sufficient Contrast
impact: CRITICAL
impactDescription: WCAG 2.1 AA compliance
tags: visual-design, accessibility, contrast, wcag
---

## Maintain Sufficient Contrast

Ensure text has sufficient contrast against its background. Minimum contrast ratio of 4.5:1 for normal text, 3:1 for large text (WCAG 2.1 AA).

**Incorrect: insufficient contrast**

```tsx
function Card() {
  return (
    <div style={{ backgroundColor: '#f0f0f0', color: '#f5f5f5' }}>
      <p>This text is hard to read</p>
    </div>
  )
}
// Contrast ratio: ~1.2:1 (fails WCAG)
```

**Correct: sufficient contrast**

```tsx
function Card() {
  return (
    <div className="bg-gray-100 text-gray-900">
      <p>This text is easy to read</p>
    </div>
  )
}
// Contrast ratio: 12.6:1 (exceeds WCAG AA)
```

**WCAG 2.1 AA Requirements:**
- Normal text (under 18pt or 14pt bold): 4.5:1 contrast ratio
- Large text (18pt+ or 14pt+ bold): 3:1 contrast ratio
- UI components and graphical objects: 3:1 contrast ratio

**Testing:**
- Use browser dev tools to check contrast ratios
- Use online tools: WebAIM Contrast Checker, Contrast Ratio
- Test with color blindness simulators
- Verify in high contrast mode
