# Just-In-Time (JIT) Prompt Builder Template

> **Purpose:** Quick copy-pasteable prompt structures for developers of any skill level (short or long prompts), grounded in ChatGPT, Claude XML, and ADLC Spec-Bound patterns. Always match your active project scope (`docs/product.md`, `docs/tech-stacks.md`, `docs/phases.md`, `docs/spec.md`).

---

## 1. Quick-Fire Short Prompt (1–2 Lines)

```text
For [AGENT-### / FEAT-### / TASK-###] in [Track: ADLC|SDLC|HYBRID | Phase: N], using [stack from docs/tech-stacks.md]:
[Single clear goal] in [allowed file paths]; verify against [EVAL-AGENT###-## / AC-###] and log to logs/.
```

---

## 2. ChatGPT / OpenAI Pattern (Delimited Role–Task–Context–Format)

```markdown
Role: [Agent Architect / Eval Engineer / Full-Stack Dev / Security Auditor]
Task: [Single bounded objective for TASK-###]
Context: Read `docs/spec.md`, `docs/agents/NNN-agent.md` (or `docs/features/NNN-name.md`), and `docs/tech-stacks.md`.
Constraints:
- Stay strictly within active track (`ADLC` / `SDLC` / `HYBRID`) and current phase (`docs/phases.md`).
- Allowed files: [explicit file paths]. Do NOT edit unrelated files, unapproved tools, or expose secrets.
- Respect Non-Goals in `docs/product.md`.
Output Format: Return files changed, commands/evals run with actual results, and the recommended next step.
```

---

## 3. Claude / Anthropic Pattern (XML-Tagged Structured Prompt)

```xml
<context>
  Track: [ADLC | SDLC | HYBRID] | Phase: [from docs/phases.md]
  Contract: docs/agents/NNN-agent.md | Task: TASK-###
  Approved Stack & Models: [from docs/tech-stacks.md]
</context>
<task>[Single clear objective]</task>
<constraints>
  - Follow AGENTS.md and the approved contract only.
  - Do not touch unrelated modules, unapproved tools/MCPs, or secrets.
</constraints>
<acceptance_criteria>[EVAL-AGENT###-01..NN or AC-FEAT###-01..NN]</acceptance_criteria>
<output_format>Files changed, verified command/eval outputs, deviations, and next step.</output_format>
```

---

## 4. Long-Prompt Distiller (When Pasting Notes or Specs)

If you have a long, messy brain-dump, paste it and add:
> *"Distill this into the Claude XML / ChatGPT pattern matched to `docs/product.md` and `docs/spec.md`. Flag any Non-Goal conflicts, split multi-feature or multi-agent requests into 1 spec at a time, and let me choose Option A, Option B, or my own prompt."*
