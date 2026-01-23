---
title: Design Responsive Forms
impact: MEDIUM
impactDescription: mobile form usability
tags: forms, responsive, mobile, ux
---

## Design Responsive Forms

Design form layouts that adapt to different screen sizes. Use appropriate input types for better mobile experiences.

**Incorrect: desktop-only form**

```tsx
function Form() {
  return (
    <form className="grid grid-cols-2 gap-4">
      <input type="text" placeholder="First Name" />
      <input type="text" placeholder="Last Name" />
      <input type="email" placeholder="Email" />
      <input type="tel" placeholder="Phone" />
    </form>
  )
}
// Two columns break on mobile
```

**Correct: responsive form**

```tsx
function Form() {
  return (
    <form className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <input 
        type="text" 
        placeholder="First Name"
        className="w-full px-4 py-2 border rounded"
      />
      <input 
        type="text" 
        placeholder="Last Name"
        className="w-full px-4 py-2 border rounded"
      />
      <input 
        type="email" 
        placeholder="Email"
        className="w-full md:col-span-2 px-4 py-2 border rounded"
      />
      <input 
        type="tel" 
        placeholder="Phone"
        className="w-full md:col-span-2 px-4 py-2 border rounded"
      />
    </form>
  )
}
```

**Form best practices:**
- Single column on mobile, multiple columns on desktop
- Use appropriate input types (email, tel, number, date)
- Large touch targets (minimum 44x44px)
- Inline validation with clear error messages
- Auto-focus first field
- Show/hide password toggle
- Clear labels and placeholders
