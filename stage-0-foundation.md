# RSSC Stage 0 Foundation

## Purpose

This file is the single source of truth for the RSSC stage-0 foundation layer.

It replaces the previously split stage-0 planning files and should be the default reference during development.

Use this file when deciding:
- what belongs in tokens, components, patterns, responsive rules, or auth
- whether a screen can be built from the existing foundation
- how new UI work should be added without creating local one-off solutions

Use the code entrypoint in `src/design-system/index.ts` as the runtime counterpart to this file.

## Product Fit

RSSC is a desktop-first operational SaaS product for gym management.

The design system should optimize for:
- operational speed
- low cognitive load
- dense but readable interfaces
- structured data workflows
- consistent implementation in code

This is not a mobile-first staff product.
Member-facing flows can follow a different responsive strategy where needed.

## Foundation Architecture

The stage-0 foundation layer is organized like this:

1. Tokens
2. Components
3. Patterns
4. Responsive rules
5. Auth and role routing

### Tokens

Use a three-layer token model:
- foundation tokens
- semantic tokens
- alias tokens

Rules:
- do not hardcode visual values inside components if a token exists
- use semantic tokens by default
- use alias tokens for repeated implementation decisions like focus ring, control border, card shadow, page padding

### Components

Components are reusable primitives.

Rules:
- one reusable primitive per canonical component
- use semantic prop names such as `variant`, `size`, `disabled`, `loading`, `active`, `selected`
- avoid appearance-only props such as `blue`, `rounded`, `pretty`, `soft`, `compactMode`

### Patterns

Patterns are reusable layout structures.

Rules:
- screens should be composed from patterns first
- patterns should solve recurring structural problems
- avoid building screens from unrelated cards and wrappers

### Responsive rules

Responsive behavior should adapt layouts without redesigning the product per breakpoint.

Rules:
- staff UI is desktop-first
- member UI can be mobile-first
- reduce columns before redesigning structure
- stack only after reduction is no longer enough

### Auth and role routing

Auth utilities should provide:
- auth state access
- role-aware route protection
- role-based default redirect

## Tokens

The token system must include:
- color palette
- semantic colors
- typography tokens
- spacing
- radius
- borders
- shadows
- motion
- layout
- icon tokens
- interaction tokens

### Color

Use:
- restrained neutral palette
- one primary blue action scale
- small semantic feedback set: success, warning, danger, info

Never:
- create decorative UI colors
- assign ad hoc colors per screen or component when semantic colors already cover the need

### Typography

Primary font:
- `General Sans`

Core semantic styles:
- `text.heading.h1`
- `text.heading.h2`
- `text.heading.h3`
- `text.heading.h4`
- `text.body.md`
- `text.body.sm`
- `text.label.sm`
- `text.button.md`
- `text.helper.sm`
- `text.caption.sm`

Default body text for product UI:
- `14 / 20`

### Spacing and radius

Use a `4px` spacing grid and a restrained radius scale.

Default intent:
- controls: `10-12`
- cards and overlays: `16`
- pills: `999`

### Layout tokens

Responsive layout tokens must stay shared and predictable.

Viewport ranges:
- mobile: `0-767`
- tablet: `768-1279`
- desktop: `1280+`

Grid:
- mobile: `4 columns`
- tablet: `8 columns`
- desktop: `12 columns`

Page padding:
- mobile: `16`
- tablet: `24`
- desktop: `32`

## Responsive Strategy

### Staff interface

- desktop-first
- tablet-supported
- mobile-limited

Staff screens should be designed at desktop first and then reduced for tablet.
Phone support should be selective, not assumed.

### Member interface

- mobile-first
- optimized for booking, check-in, workout viewing, score entry, billing clarity

### Layout progression

- desktop: multi-column
- tablet: reduced columns
- mobile: stacked

### Navigation adaptation

- desktop: full sidebar + top bar
- tablet: collapsed sidebar or icon rail
- mobile: drawer-based navigation where the flow is supported

### Content priority

Always visible:
- page title
- primary context
- primary task controls
- blocking status
- primary action

Deprioritize on smaller screens:
- secondary metadata
- tertiary actions
- wide side content
- low-priority summaries

## Canonical Components

The foundation layer should expose these components in code:

### Implemented

- `Button`
- `IconButton`
- `Input`
- `Textarea`
- `Select`
- `Checkbox`
- `Radio`
- `Toggle`
- `Badge`
- `Card`
- `Tabs`
- `Tooltip`
- `Table`
- `EmptyState`
- `LoadingState`
- `StatusMessage`
- `NavItem`

### Component rules

- use finite variants only
- use tokenized sizes only
- loading must preserve layout
- disabled must suppress duplicate interaction
- error states must be explicit and text-supported

## Canonical Patterns

The foundation layer should expose these patterns in code:

- `AppShell`
- `PageLayout`
- `PageHeader`
- `TablePattern`
- `FormLayout`
- `DetailView`

Pattern rules:
- choose the page shell first
- choose the primary workflow pattern second
- place components inside those slots
- only add a new pattern if the structure repeats across screens

## Auth and Role Routing

Stage 0 should provide base auth utilities for:
- auth context
- role gate
- route access checks
- role-based home redirect

Default roles:
- manager
- coach
- staff
- member
- kiosk

## Build Workflow

When implementing a new screen:

1. Start from `src/design-system/index.ts`
2. Choose the pattern that matches the screen
3. Use existing components before inventing anything new
4. Style only with shared tokens
5. Apply responsive rules from the shared responsive layer
6. Use auth and role helpers if the route is role-dependent

## Done Criteria For Stage 0

Stage 0 foundation is usable when:
- tokens exist as code
- the core primitives exist as code
- the main layout patterns exist as code
- responsive behavior is shared and predictable
- auth and role redirect are available as utilities
- new screens can be built mostly by composition instead of new system work

## Current Canonical Files

Use these two files first:

- `stage-0-foundation.md`
- `src/design-system/index.ts`

All other stage-0 implementation files are supporting internals behind those two entrypoints.
