# UI/UX Design Principles

**Version 1.0.0**  
Design System Team  
January 2026

> **Note:**  
> This document is mainly for agents and LLMs to follow when designing,  
> implementing, or reviewing UI/UX in software applications. Humans  
> may also find it useful, but guidance here is optimized for automation  
> and consistency by AI-assisted workflows.

---

## Abstract

Comprehensive UI and UX design principles guide for software development, designed for AI agents and LLMs. Contains rules across 10 categories covering visual design, accessibility, interaction patterns, responsive design, user feedback, information architecture, performance optimization, consistency, mobile-first design, and testing. Each rule includes detailed explanations, real-world examples comparing incorrect vs. correct implementations, and specific impact metrics to guide automated design and code generation.

---

## Table of Contents

1. [Visual Design](#1-visual-design) — **HIGH**
2. [Accessibility](#2-accessibility) — **CRITICAL**
3. [Interaction Design](#3-interaction-design) — **HIGH**
4. [Responsive Design](#4-responsive-design) — **HIGH**
5. [User Feedback](#5-user-feedback) — **MEDIUM-HIGH**
6. [Information Architecture](#6-information-architecture) — **MEDIUM**
7. [Performance Optimization](#7-performance-optimization) — **MEDIUM**
8. [Consistency](#8-consistency) — **MEDIUM**
9. [Mobile-First Design](#9-mobile-first-design) — **HIGH**
10. [Testing and Iteration](#10-testing-and-iteration) — **MEDIUM**

---

## 1. Visual Design

**Impact: HIGH**

Establishing a clear visual hierarchy, cohesive color palette, effective typography, and sufficient contrast guides user attention and ensures legibility.

### 1.1 Establish Clear Visual Hierarchy

**Impact: HIGH (guides user attention effectively)**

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

### 1.2 Choose Cohesive Color Palette

**Impact: HIGH (reflects brand identity)**

Select a cohesive color palette that reflects the brand. Use a limited set of colors consistently throughout the application.

**Incorrect: inconsistent colors**

```tsx
function Button({ variant }: { variant: string }) {
  const colors = {
    primary: '#FF5733',
    secondary: '#33C3F0',
    success: '#28A745',
    danger: '#DC3545'
  }
  return <button style={{ backgroundColor: colors[variant] }}>Click</button>
}
```

**Correct: cohesive palette from design system**

```tsx
// Design system colors
const colors = {
  primary: {
    50: '#f0f9ff',
    500: '#3b82f6',
    900: '#1e3a8a'
  },
  neutral: {
    50: '#fafafa',
    500: '#737373',
    900: '#171717'
  }
}

function Button({ variant }: { variant: 'primary' | 'secondary' }) {
  const bgColor = variant === 'primary' ? colors.primary[500] : colors.neutral[500]
  return <button className="bg-primary-500 text-white">Click</button>
}
```

### 1.3 Use Typography Effectively

**Impact: HIGH (readability and emphasis)**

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

### 1.4 Maintain Sufficient Contrast

**Impact: CRITICAL (WCAG 2.1 AA compliance)**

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

### 1.5 Maintain Consistent Style

**Impact: MEDIUM (professional appearance)**

Use consistent styling patterns, spacing, borders, shadows, and effects throughout the application.

**Incorrect: inconsistent styles**

```tsx
function Card1() {
  return <div style={{ borderRadius: '4px', padding: '10px' }}>Card 1</div>
}

function Card2() {
  return <div style={{ borderRadius: '8px', padding: '20px' }}>Card 2</div>
}

function Card3() {
  return <div style={{ borderRadius: '12px', padding: '15px' }}>Card 3</div>
}
```

**Correct: consistent styles**

```tsx
// Design system constants
const cardStyles = {
  borderRadius: '8px',
  padding: '16px',
  boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
}

function Card({ children }: { children: React.ReactNode }) {
  return <div className="rounded-lg p-4 shadow-sm">{children}</div>
}
```

---

## 2. Accessibility

**Impact: CRITICAL**

Following WCAG guidelines ensures the application is usable by people with disabilities, which is both a legal requirement and a best practice.

### 2.1 Follow WCAG Guidelines

**Impact: CRITICAL (legal compliance and usability)**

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

### 2.2 Use Semantic HTML

**Impact: HIGH (screen reader compatibility)**

Use semantic HTML elements (`<nav>`, `<main>`, `<article>`, `<section>`, `<header>`, `<footer>`) to enhance screen reader compatibility.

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

### 2.3 Provide Alternative Text for Images

**Impact: HIGH (screen reader accessibility)**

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

### 2.4 Ensure Keyboard Navigability

**Impact: CRITICAL (keyboard-only users)**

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

### 2.5 Test with Assistive Technologies

**Impact: MEDIUM (real-world validation)**

Test the application with screen readers (NVDA, JAWS, VoiceOver) and other assistive technologies to ensure accessibility.

**Testing checklist:**
- Screen reader navigation
- Keyboard-only navigation
- High contrast mode
- Zoom up to 200%
- Voice control software

---

## 3. Interaction Design

**Impact: HIGH**

Creating intuitive navigation, using familiar components, providing clear CTAs, and implementing responsive design improves user experience.

### 3.1 Create Intuitive Navigation

**Impact: HIGH (reduces cognitive load)**

Design navigation that follows user expectations and common patterns. Use clear labels and logical grouping.

**Incorrect: confusing navigation**

```tsx
function Navigation() {
  return (
    <nav>
      <a href="/a">Section A</a>
      <a href="/z">Section Z</a>
      <a href="/m">Section M</a>
      <a href="/b">Section B</a>
    </nav>
  )
}
// No logical order, unclear structure
```

**Correct: intuitive navigation**

```tsx
function Navigation() {
  return (
    <nav aria-label="Main navigation">
      <ul className="flex space-x-6">
        <li><a href="/home">Home</a></li>
        <li><a href="/products">Products</a></li>
        <li><a href="/about">About</a></li>
        <li><a href="/contact">Contact</a></li>
      </ul>
    </nav>
  )
}
```

### 3.2 Use Familiar UI Components

**Impact: MEDIUM (reduces cognitive load)**

Use standard UI components that users recognize (buttons, forms, modals, dropdowns) rather than custom patterns that require learning.

**Incorrect: unfamiliar custom component**

```tsx
function CustomButton() {
  return (
    <div 
      onClick={handleClick}
      onDoubleClick={handleDoubleClick}
      className="custom-interactive-element"
    >
      Action
    </div>
  )
}
// Users don't know it's clickable or how to interact
```

**Correct: familiar button component**

```tsx
function Button({ onClick, children }: ButtonProps) {
  return (
    <button 
      onClick={onClick}
      className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
    >
      {children}
    </button>
  )
}
```

### 3.3 Provide Clear Calls-to-Action

**Impact: HIGH (guides user behavior)**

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

### 3.4 Use Animations Judiciously

**Impact: MEDIUM (enhances UX when appropriate)**

Use animations to provide feedback and guide attention, but avoid excessive or distracting animations.

**Incorrect: excessive animations**

```tsx
function Card() {
  return (
    <div className="animate-bounce animate-pulse animate-spin">
      Content
    </div>
  )
}
```

**Correct: judicious animations**

```tsx
function Card({ isVisible }: { isVisible: boolean }) {
  return (
    <div 
      className={`transition-all duration-300 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
      }`}
    >
      Content
    </div>
  )
}
```

### 3.5 Implement Responsive Design

**Impact: HIGH (cross-device compatibility)**

Ensure the application works well across different devices and screen sizes.

**Incorrect: fixed width, not responsive**

```tsx
function Container() {
  return (
    <div style={{ width: '1200px', margin: '0 auto' }}>
      Content
    </div>
  )
}
// Breaks on mobile devices
```

**Correct: responsive design**

```tsx
function Container() {
  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      Content
    </div>
  )
}
```

---

## 4. Responsive Design

**Impact: HIGH**

Using fluid layouts, media queries, responsive images, and relative typography ensures the application works across all devices.

### 4.1 Use Fluid Layouts

**Impact: HIGH (adapts to screen size)**

Use relative units (%, em, rem) instead of fixed pixels. Implement CSS Grid and Flexbox for flexible layouts.

**Incorrect: fixed pixel layout**

```tsx
function Layout() {
  return (
    <div style={{ width: '1200px', padding: '20px' }}>
      <div style={{ width: '300px' }}>Sidebar</div>
      <div style={{ width: '900px' }}>Content</div>
    </div>
  )
}
```

**Correct: fluid layout**

```tsx
function Layout() {
  return (
    <div className="w-full max-w-7xl mx-auto p-4 md:p-8">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <aside className="md:col-span-1">Sidebar</aside>
        <main className="md:col-span-3">Content</main>
      </div>
    </div>
  )
}
```

### 4.2 Use Media Queries for Breakpoints

**Impact: HIGH (responsive across devices)**

Use breakpoints to adjust layouts for different screen sizes. Focus on content needs rather than specific devices.

**Incorrect: device-specific breakpoints**

```tsx
const styles = {
  container: {
    '@media (max-width: 375px)': { padding: '10px' },
    '@media (max-width: 768px)': { padding: '20px' },
    '@media (max-width: 1024px)': { padding: '30px' }
  }
}
```

**Correct: content-based breakpoints**

```tsx
// Tailwind CSS approach
function Container() {
  return (
    <div className="p-4 sm:p-6 md:p-8 lg:p-12">
      Content
    </div>
  )
}

// Or with CSS modules
.container {
  padding: 1rem;
}

@media (min-width: 640px) {
  .container { padding: 1.5rem; }
}

@media (min-width: 1024px) {
  .container { padding: 3rem; }
}
```

### 4.3 Use Responsive Images

**Impact: MEDIUM (performance and quality)**

Use responsive images with `srcset` and `sizes` attributes to serve appropriate images for different screen sizes and pixel densities.

**Incorrect: single fixed image**

```tsx
function HeroImage() {
  return <img src="/hero-large.jpg" alt="Hero" />
}
// Always loads large image, even on mobile
```

**Correct: responsive images**

```tsx
function HeroImage() {
  return (
    <img
      srcSet="/hero-small.jpg 640w, /hero-medium.jpg 1024w, /hero-large.jpg 1920w"
      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
      src="/hero-medium.jpg"
      alt="Hero image"
    />
  )
}
```

### 4.4 Use Relative Typography Units

**Impact: MEDIUM (scales with user preferences)**

Use relative units (em, rem) for font sizes. Adjust line heights and letter spacing for readability on small screens.

**Incorrect: fixed pixel typography**

```tsx
function Text() {
  return (
    <p style={{ fontSize: '16px', lineHeight: '20px' }}>
      Text content
    </p>
  )
}
// Doesn't scale with user preferences
```

**Correct: relative typography**

```tsx
function Text() {
  return (
    <p className="text-base leading-7">
      Text content
    </p>
  )
}

// CSS
.text-base {
  font-size: 1rem; /* 16px base */
  line-height: 1.75rem; /* 28px */
}
```

### 4.5 Prioritize Content for Mobile

**Impact: HIGH (mobile-first approach)**

Prioritize content display for mobile views. Use progressive disclosure to reveal content as needed.

**Incorrect: desktop-first, hidden on mobile**

```tsx
function Dashboard() {
  return (
    <div>
      <div className="hidden md:block">Desktop sidebar</div>
      <main>Content</main>
    </div>
  )
}
```

**Correct: mobile-first, progressive disclosure**

```tsx
function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  
  return (
    <div>
      <button 
        className="md:hidden"
        onClick={() => setSidebarOpen(!sidebarOpen)}
      >
        Menu
      </button>
      <aside className={sidebarOpen ? 'block' : 'hidden md:block'}>
        Sidebar
      </aside>
      <main>Content</main>
    </div>
  )
}
```

---

## 5. User Feedback

**Impact: MEDIUM-HIGH**

Providing clear feedback for user actions, loading indicators, error messages, and analytics improves user experience.

### 5.1 Incorporate Clear Feedback Mechanisms

**Impact: HIGH (user confidence)**

Provide immediate visual or haptic feedback for all user actions (clicks, hovers, form submissions).

**Incorrect: no feedback**

```tsx
function Button() {
  return <button onClick={handleSubmit}>Submit</button>
}
// User doesn't know if click registered
```

**Correct: clear feedback**

```tsx
function Button() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  
  const handleClick = async () => {
    setIsSubmitting(true)
    await handleSubmit()
    setIsSubmitting(false)
  }
  
  return (
    <button 
      onClick={handleClick}
      disabled={isSubmitting}
      className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 active:bg-blue-800 disabled:opacity-50"
    >
      {isSubmitting ? 'Submitting...' : 'Submit'}
    </button>
  )
}
```

### 5.2 Use Loading Indicators

**Impact: HIGH (perceived performance)**

Show loading indicators for asynchronous operations to inform users that the system is working.

**Incorrect: no loading state**

```tsx
function DataDisplay() {
  const [data, setData] = useState(null)
  
  useEffect(() => {
    fetchData().then(setData)
  }, [])
  
  return <div>{data ? data.content : null}</div>
}
// User sees nothing while loading
```

**Correct: loading indicator**

```tsx
function DataDisplay() {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  
  useEffect(() => {
    fetchData().then(result => {
      setData(result)
      setLoading(false)
    })
  }, [])
  
  if (loading) return <div className="animate-pulse">Loading...</div>
  return <div>{data.content}</div>
}
```

### 5.3 Provide Clear Error Messages

**Impact: HIGH (user recovery)**

Display clear, actionable error messages with recovery options when something goes wrong.

**Incorrect: unclear error**

```tsx
function Form() {
  const [error, setError] = useState(null)
  
  return (
    <form>
      {error && <div>Error occurred</div>}
      <input type="email" />
      <button>Submit</button>
    </form>
  )
}
```

**Correct: clear error messages**

```tsx
function Form() {
  const [error, setError] = useState<string | null>(null)
  
  return (
    <form>
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-800 p-4 rounded mb-4">
          <p className="font-semibold">Error: {error}</p>
          <button 
            onClick={() => setError(null)}
            className="mt-2 text-red-600 underline"
          >
            Dismiss
          </button>
        </div>
      )}
      <input type="email" />
      <button>Submit</button>
    </form>
  )
}
```

### 5.4 Implement Analytics

**Impact: MEDIUM (data-driven improvements)**

Track user behavior to identify pain points and areas for improvement.

**Example implementation:**

```tsx
function TrackedButton({ action, children }: TrackedButtonProps) {
  const handleClick = () => {
    // Track user action
    analytics.track('button_click', { action })
    // Perform action
    performAction(action)
  }
  
  return <button onClick={handleClick}>{children}</button>
}
```

---

## 6. Information Architecture

**Impact: MEDIUM**

Organizing content logically, using clear labeling, implementing search, and creating sitemaps improves findability.

### 6.1 Organize Content Logically

**Impact: MEDIUM (facilitates access)**

Structure content in a logical hierarchy that matches user mental models.

**Incorrect: flat, unorganized structure**

```tsx
function Navigation() {
  return (
    <nav>
      <a href="/page1">Page 1</a>
      <a href="/page2">Page 2</a>
      <a href="/page3">Page 3</a>
      <a href="/page4">Page 4</a>
      <a href="/page5">Page 5</a>
    </nav>
  )
}
```

**Correct: organized hierarchy**

```tsx
function Navigation() {
  return (
    <nav>
      <ul>
        <li>
          <a href="/products">Products</a>
          <ul>
            <li><a href="/products/electronics">Electronics</a></li>
            <li><a href="/products/clothing">Clothing</a></li>
          </ul>
        </li>
        <li><a href="/about">About</a></li>
        <li><a href="/contact">Contact</a></li>
      </ul>
    </nav>
  )
}
```

### 6.2 Use Clear Labeling

**Impact: MEDIUM (reduces confusion)**

Use clear, descriptive labels for navigation items, buttons, and form fields.

**Incorrect: unclear labels**

```tsx
function Form() {
  return (
    <form>
      <input type="text" placeholder="Enter" />
      <button>Go</button>
    </form>
  )
}
```

**Correct: clear labels**

```tsx
function Form() {
  return (
    <form>
      <label htmlFor="email">
        Email Address
        <input 
          id="email"
          type="email" 
          placeholder="your.email@example.com" 
        />
      </label>
      <button type="submit">Sign Up</button>
    </form>
  )
}
```

### 6.3 Implement Effective Search

**Impact: MEDIUM (improves findability)**

Provide search functionality with autocomplete, filters, and clear results.

**Example implementation:**

```tsx
function SearchBar() {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState([])
  
  const handleSearch = async (value: string) => {
    const data = await searchAPI(value)
    setResults(data)
  }
  
  return (
    <div>
      <input
        type="search"
        value={query}
        onChange={(e) => {
          setQuery(e.target.value)
          handleSearch(e.target.value)
        }}
        placeholder="Search products..."
      />
      {results.length > 0 && (
        <ul>
          {results.map(result => (
            <li key={result.id}>{result.name}</li>
          ))}
        </ul>
      )}
    </div>
  )
}
```

### 6.4 Create Sitemap

**Impact: LOW (SEO and navigation aid)**

Create a sitemap to visualize overall structure and aid in SEO.

---

## 7. Performance Optimization

**Impact: MEDIUM**

Optimizing images, implementing lazy loading, code splitting, and monitoring Core Web Vitals improves user experience.

### 7.1 Optimize Images and Assets

**Impact: HIGH (faster load times)**

Compress images, use appropriate formats (WebP, AVIF), and serve appropriately sized images.

**Incorrect: unoptimized images**

```tsx
function Image() {
  return <img src="/large-uncompressed.jpg" alt="Photo" />
}
// Large file size, slow loading
```

**Correct: optimized images**

```tsx
// Next.js Image component
import Image from 'next/image'

function OptimizedImage() {
  return (
    <Image
      src="/photo.jpg"
      alt="Photo"
      width={800}
      height={600}
      quality={85}
      loading="lazy"
    />
  )
}
```

### 7.2 Implement Lazy Loading

**Impact: MEDIUM (faster initial load)**

Lazy load images, videos, and non-critical resources that are below the fold.

**Incorrect: loads everything immediately**

```tsx
function Gallery() {
  return (
    <div>
      {images.map(img => (
        <img key={img.id} src={img.url} alt={img.alt} />
      ))}
    </div>
  )
}
// All images load at once
```

**Correct: lazy loading**

```tsx
function Gallery() {
  return (
    <div>
      {images.map(img => (
        <img 
          key={img.id} 
          src={img.url} 
          alt={img.alt}
          loading="lazy"
        />
      ))}
    </div>
  )
}
```

### 7.3 Use Code Splitting

**Impact: MEDIUM (faster initial load)**

Split code into smaller chunks that load on demand.

**Example with React.lazy:**

```tsx
const HeavyComponent = React.lazy(() => import('./HeavyComponent'))

function App() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <HeavyComponent />
    </Suspense>
  )
}
```

### 7.4 Monitor Core Web Vitals

**Impact: MEDIUM (performance metrics)**

Track and optimize Core Web Vitals: LCP (Largest Contentful Paint), FID (First Input Delay), CLS (Cumulative Layout Shift).

**Example monitoring:**

```tsx
// Track Core Web Vitals
function reportWebVitals(metric: any) {
  // Send to analytics
  analytics.track('web_vital', {
    name: metric.name,
    value: metric.value,
    id: metric.id
  })
}
```

---

## 8. Consistency

**Impact: MEDIUM**

Developing and adhering to a design system, using consistent terminology, positioning, and visual styles creates a cohesive experience.

### 8.1 Develop Design System

**Impact: HIGH (scalable consistency)**

Create a design system with reusable components, tokens, and patterns.

**Example design system structure:**

```tsx
// Design tokens
export const tokens = {
  colors: {
    primary: '#3b82f6',
    secondary: '#64748b'
  },
  spacing: {
    xs: '0.25rem',
    sm: '0.5rem',
    md: '1rem',
    lg: '1.5rem'
  },
  typography: {
    fontFamily: 'system-ui, sans-serif',
    fontSize: {
      sm: '0.875rem',
      base: '1rem',
      lg: '1.125rem'
    }
  }
}

// Reusable Button component
export function Button({ variant, size, children }: ButtonProps) {
  return (
    <button className={`btn btn-${variant} btn-${size}`}>
      {children}
    </button>
  )
}
```

### 8.2 Use Consistent Terminology

**Impact: MEDIUM (reduces confusion)**

Use the same terms consistently throughout the interface (e.g., "Sign In" vs "Log In").

**Incorrect: inconsistent terminology**

```tsx
function App() {
  return (
    <>
      <button>Log In</button>
      <button>Sign Out</button>
      <button>Login</button>
    </>
  )
}
```

**Correct: consistent terminology**

```tsx
function App() {
  return (
    <>
      <button>Sign In</button>
      <button>Sign Out</button>
      <button>Sign Up</button>
    </>
  )
}
```

### 8.3 Maintain Consistent Positioning

**Impact: MEDIUM (muscle memory)**

Keep recurring elements (navigation, buttons, modals) in consistent positions.

### 8.4 Ensure Visual Consistency

**Impact: MEDIUM (cohesive experience)**

Use consistent colors, typography, spacing, and styling across different sections.

---

## 9. Mobile-First Design

**Impact: HIGH**

Designing for mobile first, using touch-friendly elements, implementing gestures, and considering thumb zones improves mobile experience.

### 9.1 Design Mobile First

**Impact: HIGH (better mobile experience)**

Start with mobile design, then scale up for larger screens.

**Incorrect: desktop-first**

```tsx
function Layout() {
  return (
    <div className="grid grid-cols-3 gap-4">
      <div>Sidebar</div>
      <div>Content</div>
      <div>Sidebar 2</div>
    </div>
  )
}
// Breaks on mobile
```

**Correct: mobile-first**

```tsx
function Layout() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div className="order-2 md:order-1">Sidebar</div>
      <div className="order-1 md:order-2">Content</div>
      <div className="order-3">Sidebar 2</div>
    </div>
  )
}
```

### 9.2 Use Touch-Friendly Elements

**Impact: HIGH (mobile usability)**

Ensure interactive elements are large enough for touch (minimum 44x44 pixels).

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

### 9.3 Implement Common Gestures

**Impact: MEDIUM (familiar interactions)**

Support common gestures like swipe, pinch-to-zoom where appropriate.

**Example swipe implementation:**

```tsx
function SwipeableCard() {
  const [startX, setStartX] = useState(0)
  const [currentX, setCurrentX] = useState(0)
  
  const handleTouchStart = (e: TouchEvent) => {
    setStartX(e.touches[0].clientX)
  }
  
  const handleTouchMove = (e: TouchEvent) => {
    setCurrentX(e.touches[0].clientX)
  }
  
  return (
    <div
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      style={{ transform: `translateX(${currentX - startX}px)` }}
    >
      Card content
    </div>
  )
}
```

### 9.4 Consider Thumb Zones

**Impact: MEDIUM (ergonomic design)**

Place important interactive elements within easy thumb reach on mobile devices.

**Thumb zone considerations:**
- Primary actions: bottom-center area
- Secondary actions: top corners
- Navigation: bottom or easily reachable

---

## 10. Testing and Iteration

**Impact: MEDIUM**

Conducting A/B tests, using heatmaps, gathering feedback, and iterating based on data improves the product over time.

### 10.1 Conduct A/B Testing

**Impact: MEDIUM (data-driven decisions)**

Test critical design decisions with A/B tests to determine what works best.

**Example A/B test implementation:**

```tsx
function ABTestButton() {
  const variant = useABTest('button-color', ['blue', 'green'])
  
  return (
    <button className={variant === 'blue' ? 'bg-blue-600' : 'bg-green-600'}>
      Click me
    </button>
  )
}
```

### 10.2 Use Heatmaps and Session Recordings

**Impact: MEDIUM (behavior analysis)**

Analyze user behavior with heatmaps and session recordings to identify pain points.

### 10.3 Gather User Feedback

**Impact: MEDIUM (user insights)**

Regularly collect and incorporate user feedback through surveys, interviews, and usability testing.

**Example feedback widget:**

```tsx
function FeedbackWidget() {
  const [isOpen, setIsOpen] = useState(false)
  
  return (
    <>
      <button onClick={() => setIsOpen(true)}>Feedback</button>
      {isOpen && (
        <Modal onClose={() => setIsOpen(false)}>
          <FeedbackForm />
        </Modal>
      )}
    </>
  )
}
```

### 10.4 Iterate Based on Data

**Impact: MEDIUM (continuous improvement)**

Continuously iterate on designs based on analytics data, user feedback, and testing results.

---

## References

1. [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
2. [Web Content Accessibility Guidelines](https://www.w3.org/WAI/WCAG21/Understanding/)
3. [MDN Web Docs - Responsive Design](https://developer.mozilla.org/en-US/docs/Learn/CSS/CSS_layout/Responsive_Design)
4. [Google Web Fundamentals - Performance](https://web.dev/performance/)
5. [Nielsen Norman Group - UX Guidelines](https://www.nngroup.com/articles/)
