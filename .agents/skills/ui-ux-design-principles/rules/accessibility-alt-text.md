---
title: Provide Alternative Text for Images
impact: HIGH
impactDescription: screen reader accessibility
tags: accessibility, images, alt-text, screen-readers
---

## Provide Alternative Text for Images

Always provide meaningful alt text for images. Use empty alt text (`alt=""`) only for decorative images.

**Incorrect: missing or poor alt text**

```tsx
function ImageGallery() {
  return (
    <>
      <img src="/photo.jpg" />
      <img src="/decorative.jpg" alt="image" />
      <img src="/chart.jpg" alt="chart" />
    </>
  )
}
```

**Correct: meaningful alt text**

```tsx
function ImageGallery() {
  return (
    <>
      <img 
        src="/photo.jpg" 
        alt="Aerial view of the city skyline at sunset with modern skyscrapers" 
      />
      <img src="/decorative.jpg" alt="" role="presentation" />
      <img 
        src="/chart.jpg" 
        alt="Sales chart showing 30% increase from Q1 to Q2 2024" 
      />
    </>
  )
}
```

**Alt text guidelines:**
- Be specific and descriptive
- Convey the purpose and content of the image
- Keep it concise (125 characters or less)
- Don't start with "image of" or "picture of"
- For decorative images: use `alt=""` and `role="presentation"`
- For complex images (charts, graphs): provide detailed description or use longdesc
- For images with text: include the text in alt attribute
