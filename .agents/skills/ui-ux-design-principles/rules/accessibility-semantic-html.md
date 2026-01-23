---
title: Use Semantic HTML
impact: HIGH
impactDescription: screen reader compatibility
tags: accessibility, semantic-html, screen-readers, html5
---

## Use Semantic HTML

Use semantic HTML elements (`<nav>`, `<main>`, `<article>`, `<section>`, `<header>`, `<footer>`) to enhance screen reader compatibility and improve SEO.

**Incorrect: non-semantic HTML**

```tsx
function Page() {
  return (
    <div>
      <div>Navigation</div>
      <div>Main content</div>
      <div>Footer</div>
    </div>
  )
}
```

**Correct: semantic HTML**

```tsx
function Page() {
  return (
    <>
      <nav aria-label="Main navigation">
        <ul>
          <li><a href="/">Home</a></li>
        </ul>
      </nav>
      <main>
        <article>
          <h1>Article Title</h1>
          <p>Content...</p>
        </article>
      </main>
      <footer>Footer content</footer>
    </>
  )
}
```

**Semantic elements:**
- `<nav>` - Navigation sections
- `<main>` - Main content area (one per page)
- `<article>` - Standalone content
- `<section>` - Thematic grouping
- `<header>` - Page or section header
- `<footer>` - Page or section footer
- `<aside>` - Sidebar content

**Benefits:**
- Screen readers can navigate by landmarks
- Better SEO through proper document structure
- Improved code maintainability
