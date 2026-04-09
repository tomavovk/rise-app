# Output templates

Use these as defaults and adapt only when the user asks for a different format.

## 1. Screen spec template

# [screen name]

## purpose
[what job this screen does in the product]

## primary user
[gm / coach / member / front desk]

## primary task
[main thing the user needs to do]

## information hierarchy
- level 1:
- level 2:
- level 3:

## layout structure
[describe zones, containers, and flow]

## key components
- component name — role
- component name — role

## states
- default
- loading
- empty
- error
- success
- disabled
- edge cases

## interactions
- primary action
- secondary actions
- inline actions
- keyboard or accessibility behavior

## design system notes
[reuse, variants, spacing, naming, constraints]

## implementation notes
[component boundaries, data dependencies, fidelity risks]

## 2. UI critique template

# [artifact name] critique

## what works
- 

## what weakens the experience
- 

## consistency issues
- 

## accessibility or state issues
- 

## recommended changes
1. 
2. 
3. 

## 3. Implementation handoff template

# [feature name] implementation notes

## reusable primitives
- 

## component tree
- 

## props or data model expectations
- 

## states to support
- 

## accessibility requirements
- 

## fidelity risks
- 

## 4. Prompt template for future screen generation

Use this when generating a new screen or flow:

"Design or implement a screen for the RSSC operating system using the existing system context. Follow calm operational minimalism, role-aware task prioritization, strong table and form behavior, explicit states, and accessible interactions. Reuse existing component primitives where possible. Optimize for operational speed, clarity, and consistency over novelty. Describe the hierarchy, layout, reusable components, states, interactions, and any implementation constraints before proposing visuals or code."
