# Reference 03: Dashboards, Data Visualization & Empty States

> **Categories covered:** 3. Dashboard Designs · 6. Empty States · 16. Chart Animations  
> **Usage:** Load when designing SaaS analytics, telemetry views, Kanban boards, zero-data states, or animated charts.

---

## Category 3: Dashboard Designs (10 Patterns)

| Pattern | UX Intent & When to Use | Stack / Metaphor Fit | Accessibility & Motion Guardrail |
|---|---|---|---|
| **SaaS Revenue** | MRR/ARR KPI cards, churn delta badges, and revenue trend chart | *Swiss SaaS*, *Precision Instrument* | Use `tabular-nums` for all currency/percentages; pair up/down color with `↑`/`↓` icons |
| **Live Feed** | Real-time activity stream (deployments, orders, user events) | *Developer Tool*, *Ops* | Provide `"Pause live updates"` toggle; avoid shifting scroll position under user |
| **Glass Everything** | Translucent layered panels over subtle depth-field | *Architectural Glass* | **Guardrail:** Only use when explicitly chosen in `docs/design.md`; guarantee `>= 4.5:1` text contrast |
| **Health Score** | Composite 0–100 gauge/ring with contributing factor breakdown | *CS / Security / Perf* | Show numeric score + status text (`Healthy`, `At Risk`), never color alone |
| **Kanban Board** | Multi-column workflow board (`Backlog -> In Progress -> Done`) | *Project Management* | **MUST** support keyboard card movement (`Space`/menu) in addition to drag-and-drop |
| **Donut Charts** | Proportional breakdown (traffic sources, budget allocation) | *Swiss SaaS*, *Bento* | Cap at `<= 5–6` slices (+ `"Other"`); provide interactive legend & data table alternative |
| **Streak Heatmap** | GitHub-style calendar grid showing daily activity intensity | *Habit / Dev / Analytics* | Expose exact date + count via tooltip & `aria-label` on each cell |
| **Funnel** | Multi-stage conversion drop-off (`Visit -> Signup -> Paid`) | *Growth / E-Commerce* | Show both absolute count and stage-to-stage `%` conversion |
| **Live Logs** | Monospaced streaming log viewer with level filters (`INFO`, `WARN`, `ERR`) | *Developer Tool*, *Dark UI* | High-contrast monospace font, search/filter bar, and jump-to-bottom control |
| **AI Summary** | Top-of-dashboard synthesized insight card with anomaly highlights | *AI-Native SaaS* | Clearly badge `"AI Summary"` and link claims to underlying metrics/rows |

---

## Category 6: Empty States (10 Patterns)

| Pattern | UX Intent & When to Use | Stack / Metaphor Fit | Accessibility & Motion Guardrail |
|---|---|---|---|
| **Inbox Zero** | Calm congratulatory state when all items are processed | *Minimal*, *Japandi*, *SaaS* | Clear visual distinction from `"error loading"` |
| **No Results** | Search/filter returned 0 matches | *All Stacks* | Offer `"Clear filters"` button and query suggestions |
| **Empty Card** | Dashed-border placeholder card inviting first item creation | *Tactile Desk*, *Bento* | Make entire card or internal CTA clearly focusable (`focus-visible`) |
| **No Tasks** | Clean task-list empty state with `"Create your first task"` CTA | *Productivity*, *Swiss* | Keep to 1 headline, 1 short helper line, 1 primary CTA |
| **Offline** | Network-disconnected banner/state with cached status & `"Retry"` | *Mobile / PWA / Desktop* | Announce offline transition via `aria-live="polite"` |
| **First Project** | Guided starter templates (`"Blank"`, `"SaaS"`, `"Docs"`) on empty workspace | *Developer Tool*, *SaaS* | Reduces blank-canvas friction |
| **No Messages** | Friendly zero-conversation state with `"Start a chat"` action | *Messaging*, *Support* | Clear icon + concise prompt |
| **Empty Folder** | Directory/collection with 0 files + upload/new-item CTA | *Storage*, *CMS* | Support both button click and drag-and-drop upload |
| **No Alerts** | `"All systems operational"` calm confirmation state | *Monitoring*, *Precision Instrument* | Include last-checked timestamp |
| **Drop Zone / Deep Zone** | Full-container dashed target awaiting file/item drop | *Tactile Desk*, *Creative* | Highlight active drag-over state clearly + keyboard upload button |

---

## Category 16: Chart Animations (10 Patterns)

| Pattern | UX Intent & When to Use | Stack / Metaphor Fit | Accessibility & Motion Guardrail |
|---|---|---|---|
| **Bar Grow** | Bars animate upward from baseline on mount/scroll | *Swiss SaaS*, *Precision Instrument* | Instant final state under `prefers-reduced-motion` |
| **Line Draw** | SVG `stroke-dashoffset` reveal tracing trend line left-to-right | *Editorial*, *Fintech* | Keep duration `<= 600ms` so data isn't delayed |
| **Donut Fill** | Radial arc sweeps into proportional segments | *SaaS*, *Health* | Pair with center total label (`tabular-nums`) |
| **Bar Race** | Time-series horizontal bars reordering smoothly across periods | *Data Storytelling*, *Media* | Provide Play/Pause + scrubber controls |
| **Area Wave** | Soft gradient area fill rising smoothly beneath trend line | *SaaS*, *Wellness* | Keep gradient opacity restrained so gridlines stay legible |
| **Radial Bars** | Concentric circular progress rings comparing categories | *Fitness*, *Health Score* | Label each ring explicitly; avoid unreadable micro-arcs |
| **Live Ticker** | Streaming sparkline/value updating in real time | *Fintech*, *Telemetry* | Throttle DOM updates (`>= 250ms`) and pause on hover/focus |
| **Heatmap** | Staggered cell fade-in revealing density matrix | *Analytics*, *DevTools* | Do not rely on red/green alone (use colorblind-safe sequential palette) |
| **Funnel** | Sequential stage bars expanding top-to-bottom | *Growth*, *CRM* | Show stage percentages immediately |
| **Sparkline Cards** | Compact KPI cards with mini inline trendlines | *Bento*, *Dashboard* | Mark decorative sparkline SVG `aria-hidden="true"` when numeric summary is present |
