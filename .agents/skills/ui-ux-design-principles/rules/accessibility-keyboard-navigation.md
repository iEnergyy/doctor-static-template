---
title: Ensure Keyboard Navigability
impact: CRITICAL
impactDescription: keyboard-only users accessibility
tags: accessibility, keyboard, navigation, focus
---

## Ensure Keyboard Navigability

All interactive elements must be accessible via keyboard. Provide visible focus indicators and logical tab order.

**Incorrect: not keyboard accessible**

```tsx
function Menu() {
  return (
    <div>
      <div onClick={handleClick1} style={{ cursor: 'pointer' }}>Item 1</div>
      <div onClick={handleClick2} style={{ cursor: 'pointer' }}>Item 2</div>
    </div>
  )
}
// Cannot be navigated with keyboard, no focus indicator
```

**Correct: keyboard accessible**

```tsx
function Menu() {
  return (
    <nav>
      <ul>
        <li>
          <a 
            href="/item1"
            className="focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            Item 1
          </a>
        </li>
        <li>
          <a 
            href="/item2"
            className="focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            Item 2
          </a>
        </li>
      </ul>
    </nav>
  )
}
```

**Requirements:**
- All interactive elements must be focusable with Tab
- Visible focus indicators (don't remove outline without replacement)
- Logical tab order (left-to-right, top-to-bottom)
- Escape key closes modals/dropdowns
- Enter/Space activates buttons and links

**Testing:**
- Navigate entire interface using only keyboard
- Verify focus indicators are visible
- Check tab order is logical
- Ensure no keyboard traps
