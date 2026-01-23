---
title: Provide Clear Error Messages
impact: HIGH
impactDescription: user recovery
tags: feedback, errors, ux, user-help
---

## Provide Clear Error Messages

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

**Error message best practices:**
- Explain what went wrong in plain language
- Suggest how to fix the problem
- Use appropriate visual styling (red for errors)
- Place errors near the relevant field
- Provide recovery actions (retry, dismiss, contact support)
- Use inline validation for form fields
