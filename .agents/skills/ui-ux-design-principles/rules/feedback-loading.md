---
title: Use Loading Indicators
impact: HIGH
impactDescription: perceived performance
tags: feedback, loading, ux, async-operations
---

## Use Loading Indicators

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

**Best practices:**
- Show loading state immediately when action is triggered
- Use skeleton screens for better perceived performance
- Provide progress indicators for long operations
- Don't block the entire UI for non-critical operations
- Use optimistic updates when possible
