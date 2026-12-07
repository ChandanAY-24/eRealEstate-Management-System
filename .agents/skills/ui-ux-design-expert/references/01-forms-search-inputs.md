# Reference 01: Forms, Search Bars, Toggle Switches & Button Styles

> **Categories covered:** 1. Form Inputs · 5. Search Bars · 20. Toggle Switches · 29. Button Styles  
> **Usage:** Load when designing forms, auth/checkout inputs, search experiences, binary controls, or CTA buttons. Always pair with the locked **4-Layer Design Stack** and **Shadow Metaphor** in `docs/design.md`.

---

## Category 1: Form Inputs (10 Patterns)

| Pattern | UX Intent & When to Use | Stack / Metaphor Fit | Accessibility & Motion Guardrail |
|---|---|---|---|
| **Floating Label** | Compact forms where label transitions above value on focus/filled | *Swiss*, *Material*, *Tactile Desk* | Keep `<label>` in DOM (`:placeholder-shown` or state), never rely on `placeholder` alone; contrast `>= 4.5:1` |
| **Password Meter** | Signup/reset password strength feedback in real time | *Swiss SaaS*, *Precision Instrument* | Pair color bar with text label (`Weak` / `Strong`) + `aria-live="polite"` |
| **Code Boxes (OTP)** | 4–8 digit verification codes with auto-advance & paste support | *Minimal*, *Dark UI*, *Tactile Desk* | Support `autocomplete="one-time-code"`, paste-all, backspace-to-previous, `inputmode="numeric"` |
| **Tag Inputs** | Multi-value chips (skills, recipients, filters) inside a text field | *Bento*, *Precision Instrument* | Keyboard `Backspace` removes last tag; each chip has accessible remove button (`aria-label="Remove X"`) |
| **Range Slider** | Numeric bounds, budget/price filters, or volume/opacity controls | *Precision Instrument*, *Soft Organic* | Use native `<input type="range">` or ARIA `role="slider"` with `aria-valuemin/max/now` and keyboard arrow steps |
| **Search Select** | Combobox for long option lists (countries, timezones, assignees) | *Swiss SaaS*, *Dark UI* | Implement `role="combobox"`, `aria-expanded`, arrow-key highlight, and `Esc` close |
| **Emoji Rating** | Lightweight sentiment capture (CSAT, onboarding pulse, feedback) | *Soft Organic*, *Playful*, *Consumer* | Pair every emoji with visible or `sr-only` text label and `role="radiogroup"` |
| **Drag & Drop** | File upload dropzone or reorderable list items | *Tactile Desk*, *Architectural Glass* | **MUST** provide a keyboard/click fallback (`<input type="file">` button or move-up/down buttons) |
| **Date Range** | Booking, analytics filtering, and scheduling start–end pickers | *Swiss SaaS*, *Editorial* | Support direct text input + calendar grid with arrow-key navigation and clear `Start – End` announcement |
| **Smart Validation** | Inline, on-blur/post-submit field validation with actionable recovery | *All Stacks* | Never validate prematurely on first keystroke; bind errors via `aria-describedby` + `aria-invalid="true"` |

---

## Category 5: Search Bars (10 Patterns)

| Pattern | UX Intent & When to Use | Stack / Metaphor Fit | Accessibility & Motion Guardrail |
|---|---|---|---|
| **Expanding Icon** | Header search that expands from a compact icon button on click/focus | *Minimal Editorial*, *Quiet Luxury* | Manage focus into `<input>` on expand; `Esc` collapses and returns focus to trigger |
| **Spotlight Glow** | Radial border/ambient glow tracking focus or cursor on dark/SaaS canvases | *AI-Native Dark*, *Neo-Swiss* | Keep glow subtle; ensure `focus-visible` outline remains distinct; disable cursor tracking under `prefers-reduced-motion` |
| **Rotating Hint** | Cycles example queries (`"Search invoices..."`, `"Try: Q4 revenue"`) | *AI-Native*, *Consumer SaaS* | Pause rotation on focus/hover and under `prefers-reduced-motion`; never replace real `<label>` |
| **Live Results** | Instant debounced dropdown results grouped by entity type | *Swiss SaaS*, *Precision Instrument* | Use `aria-live="polite"` result count; support `ArrowUp`/`ArrowDown`/`Enter` |
| **Voice Search** | Microphone trigger for speech-to-query on mobile or hands-free flows | *Consumer*, *Mobile-First* | Show explicit listening state, permission-denied fallback, and cancel control |
| **Filter Chips** | Horizontal faceted pills (`All`, `Docs`, `People`, `Date`) below/in bar | *Bento*, *Swiss SaaS* | Use `aria-pressed` or `role="tab"` with horizontal scroll/wrap without clipping at `375px` |
| **Gradient Border** | Highlighted AI/semantic search bar with subtle 1px gradient frame | *AI-Native Dark*, *Glass-and-Gradient* | Use only for primary AI/command entrypoints (avoid on every input); maintain `>= 4.5:1` input text contrast |
| **Recent + Trending** | Zero-query popover showing user history + popular searches | *E-Commerce*, *Media*, *SaaS* | Allow clearing individual recent items with keyboard-accessible delete buttons |
| **Image Results** | Visual thumbnail grid inside search dropdown (products, assets, avatars) | *E-Commerce*, *Creative* | Provide `alt` text and skeleton placeholders to prevent layout shift (CLS = 0) |
| **Ask AI** | Dual-mode search + natural-language Q&A trigger (`Cmd+K` / Sparkle action) | *AI-Native*, *Developer Tool* | Clearly separate instant keyword hits from AI-synthesized answers with citation links |

---

## Category 20: Toggle Switches (10 Patterns)

| Pattern | UX Intent & When to Use | Stack / Metaphor Fit | Accessibility & Motion Guardrail |
|---|---|---|---|
| **iOS Classic** | Clean pill track + circular thumb for binary settings | *Minimal*, *Material*, *Tactile Desk* | Use `role="switch"` + `aria-checked`, min `44px × 44px` hit target |
| **Day & Night** | Theme switcher morphing sun/moon + sky/stars | *Consumer*, *Editorial*, *Playful* | Sync with `prefers-color-scheme` and persist choice; instant swap under `prefers-reduced-motion` |
| **Neon** | High-contrast glowing track for dark cyber/gaming/audio UIs | *Dark UI*, *Cyberpunk* | Ensure off-state track still meets `3:1` non-text UI contrast |
| **Squishy** | Subtle stretch-and-settle thumb physics on press/toggle | *Spring-Based Motion*, *Playful* | Keep duration `150–250ms`; disable squash/stretch under `prefers-reduced-motion` |
| **Morph Check** | Thumb or icon morphs between `×` and `✓` for explicit confirmation | *Swiss SaaS*, *Precision Instrument* | Never rely on color alone—the `✓`/`×` glyph reinforces state |
| **Jelly** | Playful overshoot bounce for consumer/gamified settings | *Playful*, *Kawaii / Toy* | Respect `prefers-reduced-motion` (fall back to opacity/position transition) |
| **Retro Switch** | Tactile hardware rocker/flip switch with hard offset shadow | *Neo-Brutalism*, *Retro-Futurism* | Match *Hard-Print Poster* `0px`-blur shadows and `2px` borders |
| **Liquid** | Viscous fluid fill bridging track and thumb | *Experimental*, *Organic* | Keep SVG filter lightweight; avoid layout thrash |
| **Icon Swap** | Binary mode toggle swapping two distinct icons (list/grid, mute/unmute) | *Precision Instrument*, *Minimal* | Update `aria-label` or `aria-pressed` accurately on state change |
| **Lamp Pull** | Vertical pull-cord interaction for dark/light mode or focus mode | *Editorial*, *Creative*, *Experimental* | **MUST** also trigger via keyboard `Enter`/`Space` click, not drag-only |

---

## Category 29: Button Styles (10 Patterns)

| Pattern | UX Intent & When to Use | Stack / Metaphor Fit | Accessibility & Motion Guardrail |
|---|---|---|---|
| **Magnetic** | Subtle cursor-pull on hero/primary CTA within small radius | *Creative*, *Modern Editorial* | Cap displacement (`<= 8px`); disable on touch devices & `prefers-reduced-motion` |
| **Liquid Fill** | Directional wave/fill sweep on hover | *Editorial*, *Creative*, *Wellness* | Ensure text contrast stays `>= 4.5:1` across both unfilled and filled states |
| **Glow Border** | Animated perimeter sheen for AI/featured actions | *AI-Native Dark*, *Neo-Swiss* | Use sparingly (max 1 per viewport); do not mask `focus-visible` ring |
| **3D Press** | Physical button face that depresses (`translateY`) onto base/hard shadow | *Neo-Brutalism*, *Tactile Desk* | Great for tactile CTAs; keep `:active` travel `2–4px` |
| **Confetti Pop** | Celebratory particle burst on milestone completion / purchase | *Onboarding*, *E-Commerce* | Trigger only on real completion events; skip particles under `prefers-reduced-motion` |
| **Shimmer** | Diagonal light-sweep across primary CTA | *Quiet Luxury*, *SaaS Marketing* | Keep sweep subtle and infrequent (hover or every 4–6s, never distracting) |
| **Morph** | Button smoothly morphs width/shape into loading spinner then `✓ Done` | *Spring-Based Motion*, *SaaS* | Announce state change via `aria-live="polite"` and disable duplicate clicks while loading |
| **Ripple** | Radial ink/wave expansion from pointer click origin | *Material*, *Tactile Desk* | Respect `prefers-reduced-motion` with simple background-color transition |
| **Neon Pulse** | Subtle rhythmic outer glow for live/recording/high-urgency actions | *Dark UI*, *Gaming* | Never flash >3 times/sec (WCAG 2.3.1); pause pulse under `prefers-reduced-motion` |
| **Glitch** | Brief RGB/slice jitter on hover for cyber/creative/404 contexts | *Cyberpunk*, *Experimental* | Keep jitter brief (`<= 200ms` on hover only), never continuous on readable text |
