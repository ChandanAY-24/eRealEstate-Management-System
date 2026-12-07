# Reference 02: Pages, Conversion Flows, Onboarding, Auth & Heroes

> **Categories covered:** 2. Checkout Pages · 4. Coming Soon Pages · 9. Onboarding Screens · 22. Login Screens · 24. Pricing Sections · 26. 404 Pages · 27. Hero Sections  
> **Usage:** Load when designing page-level layouts, conversion funnels, auth/onboarding flows, pricing tables, or hero/404 screens.

---

## Category 2: Checkout Pages (9 Patterns)

| Pattern | UX Intent & When to Use | Stack / Metaphor Fit | Accessibility & Motion Guardrail |
|---|---|---|---|
| **One-Page Classic** | Single-scroll checkout with order summary sticky on desktop | *Swiss SaaS*, *E-Commerce* | Logical tab order from shipping -> payment -> submit; clear error summary at top |
| **Progress Steps** | Multi-step stepper (`Cart -> Shipping -> Payment -> Confirm`) | *Editorial*, *Tactile Desk* | Mark current step with `aria-current="step"`; preserve entered data on Back |
| **Live Card** | Real-time 3D/flat credit card preview updating number, expiry & CVV flip | *Fintech*, *Consumer* | Never expose full PAN in DOM logs; flip cleanly without motion under `prefers-reduced-motion` |
| **Urgency** | Restrained stock/cart-hold timer or delivery cutoff badge | *E-Commerce* | Avoid fake/dark-pattern countdowns; do not use aggressive flashing |
| **One-Click Upsell** | Post-selection or in-cart single-toggle add-on before final charge | *E-Commerce*, *SaaS* | Explicit opt-in only (never pre-checked hidden charges); clear price delta |
| **Dark Premium** | High-trust dark checkout with crisp luminance hierarchy | *Quiet Luxury*, *AI-Native Dark* | Maintain `>= 4.5:1` contrast on muted labels and card inputs |
| **Promo Codes** | Expandable `"Have a promo code?"` input with instant discount breakdown | *All Checkout Stacks* | Keep collapsed by default so users aren't sent hunting off-site; announce applied discount |
| **Plan Toggle** | Inline Monthly/Annual or Seat-count switcher inside checkout summary | *SaaS*, *Subscriptions* | Recalculate totals immediately with clear `"billed annually"` disclosure |
| **Thank-You Page** | Post-purchase confirmation with receipt ID, next steps, and share/referral | *All Checkout Stacks* | Show printable/copyable order reference and clear primary next action |

---

## Category 4: Coming Soon Pages (10 Patterns)

| Pattern | UX Intent & When to Use | Stack / Metaphor Fit | Accessibility & Motion Guardrail |
|---|---|---|---|
| **Flip Countdown** | Split-flap mechanical countdown timer to launch date | *Editorial*, *Hardware / Retro* | Update `aria-live="off"` on ticks; expose static target date to screen readers |
| **Waitlist Count** | Live `"Join 4,820 builders"` social-proof counter + email capture | *SaaS*, *Startup* | Format numbers cleanly (`tabular-nums`) and show clear confirmation state |
| **Blurred Fuel / Reveal** | Teased UI/product behind progressive blur that sharpens on interaction/progress | *AI-Native*, *Quiet Luxury* | Ensure readable headline/CTA contrast above blurred backdrop |
| **Rocket Fuel** | Gamified progress bar / launch meter filling as community milestones hit | *Startup*, *Playful* | Use `role="progressbar"` with `aria-valuenow/max` |
| **Typewriter** | Sequenced terminal/headline typing revealing launch pitch | *Developer Tool*, *Neo-Swiss* | Render full text immediately under `prefers-reduced-motion` |
| **Glitch Reveal** | Brief cyber/matrix decode into launch headline | *Cyberpunk*, *Experimental* | Decode once on load; never loop continuously |
| **Referral Ladder** | Post-signup `"Invite 3 friends to unlock early access"` tier tracker | *Viral SaaS*, *Consumer* | Provide one-click copy link with `"Copied!"` toast confirmation |
| **Gradient Orb** | Ambient slow-drifting mesh/orb backdrop framing minimal waitlist form | *AI-Native Dark*, *Minimal* | Keep contrast high; freeze orb drift under `prefers-reduced-motion` |
| **Daily Teasers** | Calendar/card strip unlocking one feature preview per day | *Product Launch*, *Bento* | Clearly distinguish locked vs. unlocked states without relying on color alone |
| **Early Price** | Locked founder/beta pricing badge alongside waitlist CTA | *SaaS*, *Digital Products* | State exact terms (`"First 500 seats"`) transparently |

---

## Category 9: Onboarding Screens (10 Patterns)

| Pattern | UX Intent & When to Use | Stack / Metaphor Fit | Accessibility & Motion Guardrail |
|---|---|---|---|
| **Welcome Swipe** | 3–4 swipeable intro cards highlighting core value | *Mobile-First*, *Consumer* | Provide visible `Next` / `Skip` buttons alongside swipe gestures |
| **Pick Goals** | Multi-select intent cards (`"Build faster"`, `"Track team"`, `"Automate"`) | *SaaS*, *Bento* | Use accessible checkboxes/cards with clear selected border + check icon |
| **Progress Setup** | Step-by-step workspace configuration with completion bar | *Swiss SaaS*, *Precision Instrument* | Allow skipping optional steps and resuming later |
| **Avatar Builder** | Lightweight profile/character customizer (colors, accessories, initials) | *Community*, *Playful* | Include instant randomizer + initials fallback |
| **Checklist** | Persistent `"Getting Started (2/5)"` onboarding widget in dashboard | *B2B SaaS*, *Tactile Desk* | Dismissible once completed or when user opts out |
| **Chat Setup** | Conversational/AI-guided setup asking 1 question at a time | *AI-Native*, *Minimal* | Keep keyboard-navigable quick-reply chips + free-text input |
| **Spotlight Tour** | Dimmed backdrop highlighting 1 UI element at a time with tooltip | *SaaS*, *Product Adoption* | Trap focus inside active popover; support `Esc` to exit tour |
| **Plan Picker** | Tier selection (`Free`, `Pro`, `Team`) during signup | *SaaS* | Highlight recommended tier clearly without hiding free/skip option |
| **Permission Ask** | Pre-prompt explaining *why* notifications/mic/camera are needed before OS prompt | *Mobile*, *Web App* | Never trigger browser permission dialog blindly on page load |
| **Celebration** | Completion screen with confetti/summary and `"Go to Workspace"` CTA | *All Stacks* | Disable confetti animation under `prefers-reduced-motion` |

---

## Category 22: Login Screens (10 Patterns)

| Pattern | UX Intent & When to Use | Stack / Metaphor Fit | Accessibility & Motion Guardrail |
|---|---|---|---|
| **Split Image** | 50/50 form + editorial/product visual or customer quote | *Swiss SaaS*, *Editorial* | Collapse visual panel gracefully on mobile (`< 768px`) |
| **Glass Card** | Centered translucent auth card over subtle ambient backdrop | *Architectural Glass* | Verify text contrast `>= 4.5:1` over backdrop; solid fallback if blur unsupported |
| **Magic Link** | Passwordless email-only sign-in with `"Check your inbox"` state | *AI-Native*, *Minimal* | Include resend cooldown timer + email client deep-link hints |
| **Passkey** | Primary WebAuthn / FaceID / TouchID sign-in button | *Fintech*, *Modern SaaS* | Always provide fallback auth method (email/OTP) |
| **Watching Eye** | Playful/interactive password visibility toggle (or character tracking) | *Playful*, *Consumer* | Button must have `aria-label="Show password"` / `"Hide password"` & `aria-pressed` |
| **Social Buttons** | OAuth providers (Google, GitHub, Apple) cleanly grouped | *All Stacks* | Official provider contrast & min `44px` height; clear `"or continue with"` divider |
| **Code Input** | 6-digit OTP verification screen after email/SMS submit | *Fintech*, *SaaS* | `autocomplete="one-time-code"`, paste support, clear error recovery |
| **Dark Neon** | High-contrast dark login with crisp accent focus states | *AI-Native Dark*, *Developer Tool* | Avoid low-contrast dark-gray placeholders |
| **Minimal** | Distraction-free centered form with logo, 1–2 fields, and CTA | *Quiet Luxury*, *Minimal Editorial* | Ideal for high-focus enterprise/editorial apps |
| **Illustrated** | Custom brand/editorial illustration paired with warm welcome copy | *Wellness*, *Consumer* | Decorative SVG `aria-hidden="true"`, responsive sizing |

---

## Category 24: Pricing Sections (10 Patterns)

| Pattern | UX Intent & When to Use | Stack / Metaphor Fit | Accessibility & Motion Guardrail |
|---|---|---|---|
| **Classic Three** | 3-tier grid (`Starter`, `Pro`, `Enterprise`) | *Swiss SaaS*, *Bento* | Align CTA buttons across cards; clear visual hierarchy on `Pro` |
| **Yearly Toggle** | Monthly vs. Annual billing switch with `"Save 20%"` badge | *SaaS* | Use `role="switch"` or segmented `radiogroup`; update all prices + billing subtext |
| **Popular Glow** | Highlighted recommended tier via subtle border/rim glow | *AI-Native Dark*, *Modern SaaS* | Also include explicit `"Most Popular"` badge (don't rely on glow alone) |
| **Price Sliders** | Interactive volume/seat/MAU slider dynamically calculating tier price | *Usage-Based SaaS* | Accessible `<input type="range">` + direct numeric input option |
| **Comparison Table** | Full feature-matrix table below tier cards | *B2B SaaS*, *Enterprise* | Sticky column headers on scroll; semantic `<table>` with `scope="col/row"` |
| **Dark Premium** | Monochromatic dark pricing cards with metallic/sky rim accents | *AI-Native Dark*, *Quiet Luxury* | Keep feature checkmarks and muted text `>= 4.5:1` |
| **Single Plan** | One transparent all-inclusive price with clear value bullets | *Indie SaaS*, *Digital Products* | Reduces decision fatigue (Hick's Law) |
| **Pay What You Want** | Flexible slider/preset chips above a minimum floor | *Creator*, *Open Source* | Clear minimum validation + quick preset buttons (`$9`, `$19`, `$49`) |
| **Credits Calculator** | Token/API/render credits estimator showing cost per workload | *AI-Native*, *Infra* | Show concrete unit examples (`"~500 generations"`) |
| **Lifetime Deal** | One-time purchase tier alongside/instead of recurring plans | *Indie*, *Launch* | Clearly state scope/updates policy and seat limits |

---

## Category 26: 404 Pages (10 Patterns)

| Pattern | UX Intent & When to Use | Stack / Metaphor Fit | Accessibility & Motion Guardrail |
|---|---|---|---|
| **Lost Astronaut** | Floating space/orbit illustration with `"Back to Home"` CTA | *Startup*, *Consumer* | Provide search bar or popular links alongside home CTA |
| **Unplugged** | Disconnected cable/plug visual conveying broken route | *Developer Tool*, *Hardware* | Keep copy concise and helpful |
| **Glitch** | Brief `404` typographic glitch effect | *Cyberpunk*, *AI-Native Dark* | Disable jitter under `prefers-reduced-motion` |
| **Brick Breaker** | Optional playable mini-game embedded on 404 | *Gaming*, *Creative* | **MUST** keep `"Go Home"` CTA immediately visible above/beside game; keyboard-playable |
| **Melting** | Surreal/liquid melting `404` typography | *Creative*, *Experimental* | Static fallback for reduced motion |
| **Flashlight** | Dark canvas where cursor illuminates hidden `404` text/clues | *Creative*, *Dark UI* | Ensure `404` heading + home link remain readable without mouse movement |
| **Falling Letters** | Physics-dropped characters settling at bottom of viewport | *Neo-Brutalism*, *Playful* | Keep DOM text readable for screen readers |
| **No Signal** | Retro TV static / SMPTE color-bar aesthetic | *Retro-Futurism*, *Media* | Avoid high-frequency flicker |
| **Paper Plane** | Minimalist line-art paper plane with gentle flight path | *Minimal Editorial*, *Japandi* | Clean, low-cognitive-load recovery |
| **Treasure Map** | Dashed route illustration guiding user back to key destinations | *Consumer*, *Travel / EdTech* | Include 3–4 clickable destination links |

---

## Category 27: Hero Sections (10 Patterns)

| Pattern | UX Intent & When to Use | Stack / Metaphor Fit | Accessibility & Motion Guardrail |
|---|---|---|---|
| **Aurora Gradient** | Soft, slow-moving multi-stop atmospheric glow behind headline | *AI-Native*, *Modern SaaS* | Use sparingly (avoid generic purple/cyan cliché unless brand-locked); `>= 4.5:1` headline contrast |
| **Split Screen** | Left value proposition + CTA, right product UI/visual | *Swiss SaaS*, *E-Commerce* | Stacks cleanly at `<= 768px` with CTA above the fold |
| **Big Type** | Oversized display typography as the primary hero visual | *Neo-Brutalism*, *Editorial* | Use `clamp()` fluid sizing so `375px` never overflows horizontally |
| **Floating Cards** | Layered UI/metric cards arranged around core message | *Bento*, *Tactile Desk* | Consistent `--light-angle` across all floating cards |
| **3D Phone** | Tilted/interactive device mockup showcasing mobile app | *Mobile App*, *Fintech* | Static high-res fallback on low-power / `prefers-reduced-motion` |
| **Spotlight** | Focused radial beam illuminating hero headline & primary CTA | *AI-Native Dark*, *Quiet Luxury* | High contrast focal hierarchy |
| **Globe** | Interactive/rotating 3D dot-globe for global/infra/network products | *Infra*, *Enterprise* | Pause auto-rotation under `prefers-reduced-motion`; keep text off busy globe center |
| **Logo Marquee** | Hero paired with subtle, continuous customer-logo strip at bottom | *B2B SaaS* | Pause marquee on hover/focus and `prefers-reduced-motion` |
| **Live Demo** | Interactive embedded sandbox/playground right inside the hero | *Developer Tool*, *AI-Native* | Keyboard-accessible controls + `"Reset"` button |
| **Scroll Zoom** | Hero media/dashboard smoothly scales into full-bleed viewport on scroll | *Modern Editorial*, *Product Launch* | Disable scale-scrubbing under `prefers-reduced-motion` |
