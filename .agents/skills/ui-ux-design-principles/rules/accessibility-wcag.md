---
title: Follow WCAG Guidelines
impact: CRITICAL
impactDescription: legal compliance and usability
tags: accessibility, wcag, compliance, inclusive-design
---

## Follow WCAG Guidelines

Adhere to WCAG 2.1 Level AA standards for accessibility. This includes contrast ratios, keyboard navigation, focus indicators, and more.

**Incorrect: fails WCAG**

```tsx
function Button() {
  return (
    <div onClick={handleClick} style={{ color: '#ccc', backgroundColor: '#ddd' }}>
      Click me
    </div>
  )
}
// No keyboard support, low contrast, no focus indicator
```

**Correct: WCAG compliant**

```tsx
function Button() {
  return (
    <button
      onClick={handleClick}
      className="bg-blue-600 text-white px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
      aria-label="Submit form"
    >
      Click me
    </button>
  )
}
```

**WCAG 2.1 AA Requirements:**
- Contrast ratio: 4.5:1 for normal text, 3:1 for large text
- Keyboard accessible: all interactive elements
- Focus indicators: visible focus states
- Semantic HTML: proper use of HTML elements
- Alt text: meaningful descriptions for images

**Testing checklist:**
- Use browser dev tools to check contrast ratios
- Navigate entire site using only keyboard (Tab, Enter, Space)
- Test with screen reader (NVDA, JAWS, VoiceOver)
- Verify all images have appropriate alt text
