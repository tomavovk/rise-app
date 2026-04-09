# Product context

## Product summary

RSSC is building its own owned alternative to Wodify so it can control data, workflows, and integrations. The MVP replaces Wodify and a separate scheduling app with a mobile-responsive web platform covering member management, class scheduling, single-step reserve/check-in, workout display, score logging, structured programming, billing, and coach prep.

## Business logic behind the product

- The product exists to reduce operational dependence on multiple management-level people.
- The app should support a single GM running the gym with high clarity and low friction.
- AI is expected to use the platform's data and API externally for insights, briefings, churn detection, dashboards, and programming support.
- Because of that, clean data structure and clean UX both matter.

## Primary user groups

### 1. GM / admin
Needs a simple, task-based management interface with clear completion states. Should not be forced to navigate noisy dashboards or dense tab structures.

### 2. Coach
Needs a fast pre-class view with roster, flags, workout context, and briefing content.

### 3. Member
Needs today's workout, class booking, single-step check-in, score logging, leaderboard, and billing clarity on mobile.

### 4. Front desk / kiosk user
Needs extremely fast and obvious interaction with large targets and minimal copy.

## MVP product areas

- member database and membership management
- holds and cancellations with structured reasons and follow-up logic
- self-selected and system-generated member flags
- class schedule, bookings, capacity, and waitlist
- single-step reserve + check-in
- attendance history
- coach scheduling
- coach class prep view
- workout of the day display
- movement library
- programming block structure
- workout builder
- score logging, pr tracking, leaderboard
- stripe billing, failed payments, quickbooks connection
- full api and webhook/event layer

## UX implications of the product model

- This is an operational platform, so scanning, editing, filtering, and acting are core behaviors.
- Movement and workout data should preserve continuity and reduce free-text fragmentation where structure matters.
- The system should feel more direct and less frustrating than Wodify.
- The strongest differentiator is not visual novelty; it is cleaner operations, lower cognitive load, and better decision support.

## Non-negotiable UX priorities

1. single-step check-in instead of reserve-then-check-in friction
2. summary-first staff views
3. clear member flags inline in roster and profile contexts
4. data integrity around movements and performance history
5. simple, mobile-first member experience
6. coach prep as a real surface, not just a roster with a workout
7. strong consistency across the whole platform
