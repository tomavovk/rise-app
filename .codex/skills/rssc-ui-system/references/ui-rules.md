# UI and UX rules

## 1. Overall direction

Design for **calm operational minimalism**.

This means:
- neutral surfaces
- minimal decoration
- strong typography and spacing discipline
- restrained accent color usage
- clear state communication
- fast scanning in dense interfaces

Do not optimize for trendy visuals if they reduce usability.

## 2. Information architecture

Use stable product domains, but avoid making users think in internal modules when they are trying to complete tasks.

### Preferred approach
- stable domain navigation such as people, classes, financial, workouts
- role-based home or role-weighted priorities
- task-based entry points layered over the domain model
- global search or command palette for speed

### Avoid
- forcing every user through the same cluttered dashboard
- deep nesting for common actions
- making users remember where a task “lives” when a direct path would be better

## 3. Tables and lists

Tables and lists are core product surfaces.

### Every dense list should support
- search
- fast filtering
- row-level actions
- bulk actions when relevant
- sort where useful
- obvious empty/loading/error states
- readable row density

### Preferred pattern
- toolbar above list with search, filters, and export or bulk actions
- sticky header when scanning long data
- summary-first cells with secondary metadata de-emphasized
- inline note or flag actions where speed matters

### Avoid
- overly airy rows that waste vertical space
- text so small that scanning slows down
- hiding critical actions behind unnecessary clicks

## 4. Forms and settings

Settings are part of the product, not a dumping ground.

### Rules
- use strong defaults
- explain consequences with concise microcopy when needed
- show limits and conditions clearly
- preview downstream effects when settings impact member app or kiosk surfaces
- keep form patterns consistent across modules

### Error handling
- do not rely on color alone
- provide explicit text for validation problems
- keep focus treatment obvious and stable

## 5. Mobile UX

Member-facing mobile UX should be quiet, fast, and action-oriented.

### Prioritize
- schedule review
- booking and cancellation
- check-in
- workout viewing
- score entry
- billing clarity

### Avoid
- turning the experience into a social feed
- burying primary actions below promotional or decorative content
- long multi-step flows for routine actions

## 6. Kiosk and front-desk UX

Kiosk is a dedicated interaction model.

### Must have
- large touch targets
- minimal copy
- rapid recognition of success and failure
- error recovery with undo or confirm when needed
- quick lookup by name, code, or qr when relevant

Treat kiosk as brand experience, not a utility leftover.

## 7. Accessibility and trust

Use accessibility as a quality baseline.

### Must include
- visible focus states
- text-based error identification
- sufficient contrast
- clear labels for binary controls and toggles
- state communication that does not depend only on color or icon

## 8. Component contract

### Buttons
Use exactly three core variants unless there is a documented system reason:
- primary
- secondary
- tertiary or ghost

Define one height family, one icon placement rule, and one complete state model.

### Inputs
Use one visual system for:
- text input
- search
- select
- textarea
- date or time controls

Keep focus ring, validation, help text, and disabled states consistent.

### Tables and list containers
Standardize:
- toolbar placement
- row hover and selected states
- sticky header behavior
- inline action pattern
- empty/loading/error states

### Badges and flags
Use a small semantic set:
- neutral
- info
- success
- warning
- danger

Do not create many ad hoc colors for every scenario.

### Toggles
Use only for true binary states. Label what changes, not just the control.

## 9. Visual rhythm

### Spacing
Use a disciplined spacing scale. Prefer repeatable increments rather than screen-specific spacing.

### Typography
Prioritize legibility and hierarchy over personality. Dense screens need clear text contrast and sizing discipline.

### Color
Use color sparingly for emphasis, action, and state. Base the product on neutrals.

### Radius and shadows
Keep both restrained. Prefer structure and contrast over decorative depth.

## 10. Design critique rubric

When critiquing a screen, flow, or component, evaluate:
1. can the user tell what matters first?
2. can the primary task be completed quickly?
3. does it match the shared component system?
4. are states and edge cases clear?
5. is it accessible and keyboard-safe where relevant?
6. does it reduce or increase cognitive load?
7. is it better than category norms, not just similar to them?

## 11. Implementation fidelity rules

When moving from design to code:
- preserve semantics, spacing, and state behavior from the system
- do not introduce visual one-offs to solve local layout problems
- build reusable primitives before screen-specific wrappers
- prefer semantic names over presentational names
- document component constraints and intended use
- ensure implementation matches interaction intent, not just static appearance
