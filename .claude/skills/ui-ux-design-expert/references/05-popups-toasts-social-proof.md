# Reference 05: Review Sections, Popups & Notification Toasts

> **Categories covered:** 7. Review Sections · 8. Popup Designs · 18. Notification Toasts  
> **Usage:** Load when designing social proof/testimonials, modal/banner overlays, or non-blocking system feedback toasts.

---

## Category 7: Review Sections (10 Patterns)

| Pattern | UX Intent & When to Use | Stack / Metaphor Fit | Accessibility & Motion Guardrail |
|---|---|---|---|
| **Marquee Wall** | Dual-row scrolling grid of customer testimonials | *SaaS*, *Startup* | Pause on hover/focus and under `prefers-reduced-motion` |
| **Tweet Card** | Authentic social-post card with avatar, handle, timestamp & quote | *Developer Tool*, *Indie SaaS* | Use semantic `<blockquote>` + `<cite>` |
| **Big Quote** | Single oversized editorial pull-quote with executive portrait | *Quiet Luxury*, *Enterprise* | High typographic contrast, generous whitespace |
| **Video Review** | Playable customer story thumbnail with modal/inline player | *E-Commerce*, *B2B SaaS* | **MUST** include captions/transcript and visible play button |
| **Rating Summary** | `4.9 / 5.0` aggregate score + 5-star distribution bars | *E-Commerce*, *Marketplace* | Expose exact rating in text (`"4.9 out of 5 stars based on 340 reviews"`) |
| **Stacked Cards** | Interactive deck cycling through featured customer stories | *Tactile Desk*, *Creative* | Prev/Next buttons + keyboard support |
| **Result Metric** | Quote paired with bold outcome badge (`"+42% conversion"`, `"3x faster"`) | *B2B SaaS*, *Agency* | Attribute metric to named customer/case study |
| **Text Screenshot** | Authentic Slack/iMessage/email praise card | *Creator*, *Digital Products* | Provide real text or descriptive `alt` text (never unlabelled image) |
| **Before / After** | Side-by-side transformation story (metrics, UI, or workflow) | *SaaS*, *Fitness / Design* | Clear `"Before"` and `"After"` headings |
| **Avatar Orbit** | Circular/clustered customer avatars around central trust statement | *Community*, *SaaS* | Meaningful `alt` or `aria-hidden="true"` on decorative clusters |

---

## Category 8: Popup Designs (10 Patterns)

> **Global Guardrail for Category 8:** All modal popups **MUST** implement `role="dialog"`, `aria-modal="true"`, focus trapping, `Esc` to close, and restore focus to the trigger element on close.

| Pattern | UX Intent & When to Use | Stack / Metaphor Fit | Accessibility & Motion Guardrail |
|---|---|---|---|
| **Cookie Banner** | GDPR/CCPA consent bar with `"Accept"`, `"Reject Non-Essential"`, `"Preferences"` | *All Production Web Apps* | Never use dark patterns (equal visual weight for Accept/Reject) |
| **Newsletter** | Timed or scroll-triggered email capture modal/drawer | *Editorial*, *E-Commerce* | Show once per session; clear `×` close button |
| **Spin to Win** | Gamified discount wheel for e-commerce lead capture | *E-Commerce*, *Playful* | Provide accessible `"Spin Wheel"` button + skip option |
| **Exit Intent** | Triggered on cursor leaving top viewport (desktop) with save/offer | *E-Commerce*, *SaaS* | Never trap browser back-navigation |
| **Hold to Delete** | Destructive confirmation requiring press-and-hold (or type-to-confirm) | *Developer Tool*, *Precision Instrument* | Provide keyboard-accessible alternative (type resource name) |
| **Paywall** | Feature-gate / article-limit upgrade modal | *Media*, *SaaS* | Clear tier comparison + `"Maybe later"` dismiss |
| **Success Burst** | Celebratory confirmation modal after milestone/order | *Onboarding*, *Checkout* | Disable confetti burst under `prefers-reduced-motion` |
| **Rate Us** | Lightweight in-app NPS / star-rating prompt | *Mobile*, *SaaS* | Trigger only after value delivery, never on first load |
| **Command Menu** | Global `Cmd+K` quick-switcher / action modal | *Developer Tool*, *SaaS* | `role="combobox"` inside dialog; full keyboard nav |
| **Share Sheet** | Copy link + social/export options popover/sheet | *Content*, *Media* | Announce `"Link copied"` via `aria-live` |

---

## Category 18: Notification Toasts (10 Patterns)

> **Global Guardrail for Category 18:** Use `aria-live="polite"` (`role="status"`) for informational/success toasts and `aria-live="assertive"` (`role="alert"`) only for urgent errors. Never auto-dismiss toasts that contain required actions (like **Undo**).

| Pattern | UX Intent & When to Use | Stack / Metaphor Fit | Accessibility & Motion Guardrail |
|---|---|---|---|
| **Slide In** | Standard corner toast sliding in from top-right or bottom-right | *Swiss SaaS*, *Material* | Keep max 1–3 visible; clean dismiss `×` button |
| **Stacked** | Expandable/cascading stack of recent notifications | *Modern SaaS*, *Sonner-style* | Expand stack on hover/focus so all items are readable |
| **Progress Toast** | Toast with live upload/export progress bar | *Productivity*, *Cloud* | Update `role="progressbar"` without spamming screen reader |
| **Confetti Success** | Milestone toast with subtle particle burst | *Consumer*, *Onboarding* | Skip particles under `prefers-reduced-motion` |
| **Dynamic Island** | Top-center pill expanding smoothly for live status/audio/sync | *AI-Native*, *Modern Web* | Keep pill compact; never block primary nav links |
| **Undo Toast** | Post-action toast (`"Archived"` + `[Undo]`) | *Email*, *Productivity* | **MUST** stay open long enough (`>= 5–8s`) and be keyboard-focusable |
| **Error Shake** | Brief horizontal shake drawing attention to validation/sync failure | *All Stacks* | Disable shake under `prefers-reduced-motion`; always include clear fix message |
| **Bubble Pop** | Spring-scaled pill toast for lightweight reactions/saves | *Playful*, *Social* | Simple fade under reduced motion |
| **Ticker** | Slim top/bottom announcement strip for live alerts/releases | *Fintech*, *Launch* | Pause on hover/focus if scrolling |
| **Achievement Unlock** | Gamified badge toast (`"Streak: 7 days!"`) | *EdTech*, *Fitness*, *Dev* | Clear badge icon + concise title |
