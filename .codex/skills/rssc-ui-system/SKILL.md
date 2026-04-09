---
name: rssc-ui-system
description: default product, ux, ui, and implementation context for the rise stronger strength and conditioning workspace and rssc operating system. use for any request that touches the rise stronger app, product model, information architecture, user flows, screens, components, design system rules, prompts, copy, or frontend implementation. use when designing, critiquing, scoping, wiring, or implementing admin, coach, member, or kiosk experiences, especially for member management, scheduling, check-in, attendance, workout display, coaching prep, billing, tables, forms, mobile flows, accessibility, naming, spacing, states, reuse, and implementation fidelity.
---

# RSSC UI System

## Overview

Use this skill as the default operating context for all RSSC product work. It does not start designing by itself. It establishes the product model, UX priorities, component constraints, and implementation rules that should shape every future design or engineering decision.

The product is an owned alternative to Wodify for Rise Stronger Strength & Conditioning: a mobile-responsive operational platform for member management, class scheduling, single-step reserve/check-in, workout display, structured programming, score logging, billing, and AI-supported coach prep. Always optimize for clarity, operational speed, data integrity, and long-term system consistency.

## Workflow

Follow this sequence unless the user explicitly asks for only one part.

1. Read the current request and classify it:
   - **context / strategy**: product direction, priorities, IA, scope, or tradeoffs
   - **design**: flows, screens, wireframes, visual system, critique, prompts
   - **implementation**: components, behavior, states, reuse, naming, accessibility, fidelity
2. Load the core product context from `references/product-context.md`.
3. Load the UI and UX rules from `references/ui-rules.md`.
4. If the task involves outputs or prompts, use `references/output-templates.md`.
5. Respond with guidance that is specific to RSSC, not generic SaaS advice.
6. Preserve consistency with prior decisions unless the user explicitly chooses to change the system.

## Non-negotiable product truths

- The product is an **operational system**, not a content-heavy marketing app.
- The app does not need to be “smart” internally; AI intelligence can live outside the app, but the product must expose clean structure and usable data.
- Member and staff workflows must feel faster and simpler than Wodify.
- The system must support one GM operating the gym efficiently.
- Data integrity matters: use structured entities where continuity matters, especially movements, members, attendance, classes, billing, and workout results.
- The same UI language must hold across admin, coach, member, and kiosk surfaces.

## Design and implementation directives

### 1. Design for task completion, not feature theater

Prefer task-first UX over module-first complexity. When possible, organize work around goals such as:
- prepare for class
- check in a member
- review attendance issues
- resolve failed payments
- onboard a member
- publish today's workout

### 2. Default to calm operational minimalism

Use a restrained, premium, highly legible style:
- neutral surfaces
- clear hierarchy
- minimal decorative noise
- strong spacing rhythm
- color reserved for action, state, and emphasis

Do not use visual trends that reduce operational clarity.

### 3. Treat tables, lists, forms, and states as first-class

For this product class, the most important interfaces are:
- roster and attendance views
- member lists and member profiles
- lead or communication lists
- invoices, billing issues, and financial screens
- workout builder and programming views
- settings and integrations

Always optimize these before “hero” cards or decorative dashboard blocks.

### 4. Keep one system across design and code

Use one coherent system for:
- buttons
- inputs
- badges and flags
- cards and panels
- tables and list toolbars
- empty, loading, error, success, disabled, and selected states
- spacing, typography, border radius, and icon placement

Never create screen-specific variants unless there is a documented system reason.

## Decision rules

When making product or UI choices, prefer the option that is:
1. easier to scan
2. faster to operate
3. more consistent with the system
4. easier to implement and reuse
5. more accessible
6. easier to extend later without multiplying variants

If two options are similar, choose the simpler one.

## Screen-specific guidance

### Admin and staff surfaces

- Prefer role-aware entry points and task-based home screens over bloated universal dashboards.
- Preserve stable domains like people, classes, and financials, but reduce noise through prioritization.
- Use summary-first profile layouts rather than long unstructured forms.
- Build quick actions, sticky filters, row actions, and bulk actions into dense workflows.

### Coach prep surfaces

- Surface roster, inline flags, workout context, and briefing content in one view.
- Prioritize fast pre-class scanning over deep navigation.
- Support AI-writable briefing areas without making the page feel experimental or unstable.

### Member surfaces

- Keep flows short, quiet, and mobile-first.
- Optimize booking, check-in, score logging, and schedule review for speed.
- Avoid turning the experience into a noisy social feed.

### Kiosk surfaces

- Treat kiosk as a premium branded interaction, not a leftover utility mode.
- Use large targets, minimal text, obvious success/error feedback, and fast recovery from mistakes.
- Optimize for public use, shared devices, and quick throughput.

## Implementation behavior

When the user asks for components, screens, prompts, or code:
- map the request to the existing system first
- identify reusable primitives before creating anything new
- name variants semantically, not visually
- define state behavior explicitly
- include accessibility implications
- call out where the request may break consistency or increase maintenance cost

When the user asks for critique:
- evaluate against the rules in `references/ui-rules.md`
- distinguish between what should be borrowed from category norms and what should be improved
- explain tradeoffs in terms of speed, clarity, consistency, and trust

## Output expectations

- Be decisive and system-oriented.
- Tie guidance back to RSSC's product model and operational needs.
- Prefer concrete rules, patterns, and rationale over vague inspiration.
- When proposing UI, describe structure, hierarchy, states, and behavior.
- When proposing implementation, describe reusable component boundaries and naming.

## Resources

- `references/product-context.md` — RSSC product model, MVP scope, and user priorities
- `references/ui-rules.md` — UX, design system, accessibility, and behavior rules for Wodify-like systems
- `references/output-templates.md` — default templates for critique, screen specs, implementation notes, and prompts
