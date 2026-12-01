# IMPLEMENTATION_RULES.md — React, CSS, and UI Behavior Constraints

## 1. General Build Rules
- Keep components readable and self-contained
- Prefer simple React state over unnecessary abstraction
- Avoid introducing extra libraries unless explicitly requested
- Keep Phase 1 architecture compatible with a future 3D swap

---

## 2. React Rules
### Use
- functional components
- React hooks
- `useEffect` cleanup for scroll listeners
- controlled inputs in forms
- prop-driven modal open/close behavior

### Avoid
- class components
- global state libraries
- overengineering with reducers unless necessary
- inline giant style objects for major layout systems

---

## 3. Scroll Tracking Rules
For `Home3DStage.jsx` and `Story3DStage.jsx`:

- attach scroll listener in `useEffect`
- clean up listener on unmount
- calculate progress as a clamped decimal from `0` to `1`
- store progress in local component state
- use progress to update labels, highlighted nodes, and visual states

### Suggested Utility Pattern
```js
const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value));
```

### Suggested Progress Pattern
```js
useEffect(() => {
  const handleScroll = () => {
    if (!containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    const total = rect.height - window.innerHeight;
    const traveled = Math.min(Math.max(-rect.top, 0), total);
    const next = total > 0 ? traveled / total : 0;

    setScrollProgress(clamp(next));
  };

  handleScroll();
  window.addEventListener('scroll', handleScroll, { passive: true });

  return () => window.removeEventListener('scroll', handleScroll);
}, []);
```

---

## 4. Modal Rules
`BookingModal.jsx` must:
- be mounted globally
- open from any CTA
- close via close button, Escape, and optional backdrop click
- reset intelligently after success/close if appropriate

### Submission Rules
Use:
```js
await fetch(import.meta.env.VITE_GAS_WEBHOOK_URL, {
  method: 'POST',
  headers: {
    'Content-Type': 'text/plain;charset=utf-8',
  },
  body: JSON.stringify(payload),
});
```

Do not change the content type to `application/json`.

---

## 5. CSS Rules
### Use
- CSS custom properties from `tokens.css`
- layered backgrounds
- semantic class naming
- clear section spacing
- readable breakpoints

### Avoid
- hardcoded color duplication if a token exists
- magic numbers without explanation
- deeply nested selectors
- inconsistent spacing systems

---

## 6. Global Styling Baseline
A consistent base should exist for:
- body background
- typography
- links
- buttons
- focus states
- section widths
- glass panels

### Suggested Base Patterns
```css
body {
  margin: 0;
  font-family: var(--font-sans);
  background: var(--bg-void);
  color: var(--text-main);
}

button,
input,
textarea {
  font: inherit;
}

*,
*::before,
*::after {
  box-sizing: border-box;
}
```

---

## 7. Glass Panel Template
Use a shared visual language for cards and overlays.

### Suggested Pattern
```css
.glass-panel {
  background: var(--glass-bg);
  border: 1px solid var(--glass-border);
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);
  box-shadow:
    0 0 0 1px rgba(255, 255, 255, 0.02) inset,
    0 20px 60px rgba(0, 0, 0, 0.35);
}
```

---

## 8. Blueprint Grid Template
Use a repeatable pattern for placeholder stages.

### Suggested Pattern
```css
.blueprint-grid {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(0, 240, 255, 0.08) 1px, transparent 1px),
    linear-gradient(90deg, rgba(0, 240, 255, 0.08) 1px, transparent 1px);
  background-size: 40px 40px;
  mask-image: linear-gradient(to bottom, rgba(0, 0, 0, 0.9), transparent 100%);
}
```

---

## 9. Focus State Template
Every interactive element should have a visible focus style.

### Suggested Pattern
```css
:focus-visible {
  outline: 2px solid var(--cyan-blueprint);
  outline-offset: 2px;
}
```

---

## 10. Button Style Template
Use a consistent CTA style.

### Suggested Pattern
```css
.button-primary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  min-height: 44px;
  padding: 0.85rem 1.2rem;
  border-radius: 999px;
  border: 1px solid rgba(0, 240, 255, 0.26);
  background: linear-gradient(180deg, rgba(0, 240, 255, 0.16), rgba(0, 240, 255, 0.08));
  color: var(--text-main);
  cursor: pointer;
  transition: transform 180ms ease, border-color 180ms ease, background 180ms ease;
}

.button-primary:hover {
  transform: translateY(-1px);
  border-color: rgba(0, 240, 255, 0.38);
}
```

---

## 11. Section Width Template
Maintain consistent page rhythm.

### Suggested Pattern
```css
.page-shell {
  width: min(1200px, calc(100% - 2rem));
  margin: 0 auto;
}

@media (min-width: 768px) {
  .page-shell {
    width: min(1200px, calc(100% - 3rem));
  }
}
```

---

## 12. Placeholder Stage Structure Suggestion
A placeholder stage should usually follow this structure:

```jsx
<section ref={containerRef} className="stage-section">
  <div className="stage-sticky">
    <div className="blueprint-grid" />
    <div className="stage-hud">...</div>
    <div className="stage-safe-zone" />
    <aside className="stage-copy-card">...</aside>
  </div>
</section>
```

This preserves swap-in readiness for Phase 2.

---

## 13. Error Handling Rules
If GAS submission fails:
- do not silently fail
- show clear error copy
- preserve user-entered content if reasonable
- provide direct email fallback

---

## 14. Definition of Good Implementation
Good Phase 1 code should be:
- readable
- minimal
- visually consistent
- future-ready
- honest to the real content
- easy to extend in Phase 2
