"use client";

import * as React from "react";
import { Download, ListFilter, X } from "lucide-react";
import { useRouter } from "next/navigation";

import { Badge, type BadgeVariant } from "@/design-system/components/Badge";
import { Button } from "@/design-system/components/Button";
import { Card } from "@/design-system/components/Card";
import { EmptyState } from "@/design-system/components/EmptyState";
import { Input } from "@/design-system/components/Input";
import { Select } from "@/design-system/components/Select";
import { Tabs } from "@/design-system/components/Tabs";
import { PageHeader, PageLayout } from "@/design-system/patterns/PageLayout";
import { MEMBERS, type MemberDetail } from "../members/data";

import "../members/modal.css";
import "./reports.css";

type ReportId = "attendance" | "revenue" | "performance" | "followups";

type ReportRow = {
  id: string;
  title: string;
  subtitle: string;
  segment: string;
  metric: string;
  signal: string;
  state: string;
  stateVariant: BadgeVariant;
  nextStep: string;
  nextStepMeta: string;
  range: string;
  primaryFilter: string;
  secondaryFilter: string;
  actions: string[];
  memberId?: string;
  classHref?: string;
};

type ReportTrigger = {
  id: string;
  title: string;
  value: string;
  description: string;
  priority: string;
  priorityVariant: BadgeVariant;
  focusLabel: string;
  actions: string[];
  previewItems: { name: string; note: string }[];
  preset?: {
    primaryFilter?: string;
    rangeFilter?: string;
    secondaryFilter?: string;
  };
};

type ReportDefinition = {
  id: ReportId;
  label: string;
  description: string;
  emptyDescription: string;
  footerLabel: string;
  metricColumnLabel: string;
  nextStepColumnLabel: string;
  primaryFilterPlaceholder: string;
  secondaryFilterPlaceholder: string;
  primaryFilterOptions: { label: string; value: string }[];
  secondaryFilterOptions: { label: string; value: string }[];
  queueTitle: string;
  queueDescription: string;
  triggers: ReportTrigger[];
  rows: ReportRow[];
};

type SavedFilterSet = {
  id: string;
  name: string;
  reportId: ReportId;
  rangeFilter: string;
  primaryFilter: string;
  secondaryFilter: string;
};

const RANGE_OPTIONS = [
  { value: "7d", label: "Last 7 days" },
  { value: "30d", label: "Last 30 days" },
  { value: "90d", label: "Last 90 days" },
] as const;

const REPORTS: ReportDefinition[] = [
  {
    id: "attendance",
    label: "Attendance",
    description: "Find members whose booking rhythm changed before it turns into churn.",
    emptyDescription: "Try widening the date range or clearing segment filters.",
    footerLabel: "attendance records in view",
    metricColumnLabel: "Attendance signal",
    nextStepColumnLabel: "Recommended follow-up",
    primaryFilterPlaceholder: "All class types",
    secondaryFilterPlaceholder: "All risk levels",
    primaryFilterOptions: [
      { value: "crossfit", label: "CrossFit" },
      { value: "open-gym", label: "Open Gym" },
      { value: "foundations", label: "Foundations" },
    ],
    secondaryFilterOptions: [
      { value: "at-risk", label: "At risk" },
      { value: "watch", label: "Watch" },
      { value: "healthy", label: "Healthy" },
    ],
    queueTitle: "Attendance action queue",
    queueDescription: "Open issues that need retention, return, or schedule follow-up.",
    triggers: [
      {
        id: "at-risk-members",
        title: "At-risk",
        value: "8",
        description: "Attendance dropped, churn likely.",
        priority: "Act now",
        priorityVariant: "warning",
        focusLabel: "Retention queue",
        actions: ["Call list", "Message", "Schedule follow-up"],
        previewItems: [
          { name: "Jordan Mitchell", note: "Attendance dropped below 2 visits / week" },
          { name: "Natalie Brooks", note: "Still active, but attendance rhythm is softening" },
        ],
        preset: {
          primaryFilter: "crossfit",
          rangeFilter: "30d",
          secondaryFilter: "at-risk",
        },
      },
      {
        id: "hold-returns",
        title: "Hold returns",
        value: "5",
        description: "Holds ending, no outreach yet.",
        priority: "This week",
        priorityVariant: "info",
        focusLabel: "Return queue",
        actions: ["Check in", "Offer return", "Book first class"],
        previewItems: [
          { name: "Tom Bracken", note: "Return date in 4 days and no outreach logged" },
          { name: "Erica James", note: "Hold approval needs restart reminder" },
        ],
        preset: {
          primaryFilter: "open-gym",
          rangeFilter: "7d",
          secondaryFilter: "watch",
        },
      },
      {
        id: "morning-class-dip",
        title: "Morning dip",
        value: "-14%",
        description: "06:00 bookings down vs last month.",
        priority: "Investigate",
        priorityVariant: "danger",
        focusLabel: "Schedule signal",
        actions: ["Review drop-offs", "Check coach", "Check format"],
        previewItems: [
          { name: "06:00 CrossFit", note: "Down vs last month despite stable evening classes" },
          { name: "Morning regulars", note: "Several members shifted or stopped booking" },
        ],
        preset: {
          primaryFilter: "crossfit",
          rangeFilter: "30d",
          secondaryFilter: "watch",
        },
      },
      {
        id: "avg-visits",
        title: "Visits / member",
        value: "3.4",
        description: "Early warning for retention softness.",
        priority: "Watch closely",
        priorityVariant: "neutral",
        focusLabel: "Member health",
        actions: ["Open retention queue", "Review attendance", "Prep outreach"],
        previewItems: [
          { name: "Trailing 30 days", note: "Use this as an early warning, not a passive KPI" },
          { name: "Active base", note: "If this keeps drifting, Katie needs intervention lists" },
        ],
        preset: {
          rangeFilter: "30d",
        },
      },
    ],
    rows: [
      {
        id: "attendance-jordan",
        title: "Jordan Mitchell",
        subtitle: "Regular membership · usually books 06:00 CrossFit",
        segment: "CrossFit",
        metric: "2 visits in 14 days",
        signal: "Was averaging 4.2 visits / week over the prior 60 days",
        state: "At risk",
        stateVariant: "warning",
        nextStep: "Katie to call before Thursday 06:00 class",
        nextStepMeta: "Mention missed morning rhythm and invite him into Friday's class.",
        range: "30d",
        primaryFilter: "crossfit",
        secondaryFilter: "at-risk",
        actions: ["Call", "Message", "Schedule"],
        memberId: "1",
        classHref: "/admin/classes/thu-0600",
      },
      {
        id: "attendance-sarah",
        title: "Sarah Chen",
        subtitle: "Foundations · postpartum flag · 3rd class this cycle",
        segment: "Foundations",
        metric: "Steady at 2 visits / week",
        signal: "Good early consistency for a new member under 10 classes",
        state: "Healthy",
        stateVariant: "success",
        nextStep: "Coach to reinforce milestone after next class",
        nextStepMeta: "Prompt a small recognition at class 5.",
        range: "30d",
        primaryFilter: "foundations",
        secondaryFilter: "healthy",
        actions: ["Coach note", "Recognize"],
        memberId: "2",
        classHref: "/admin/classes/fri-0915",
      },
      {
        id: "attendance-tom",
        title: "Tom Bracken",
        subtitle: "Open Gym hold ends May 5",
        segment: "Open Gym",
        metric: "0 visits while on hold",
        signal: "Return date is 4 days away and no outreach has been logged",
        state: "Watch",
        stateVariant: "info",
        nextStep: "Send resume check-in and confirm billing restart",
        nextStepMeta: "If no reply, queue a manual follow-up for Katie.",
        range: "7d",
        primaryFilter: "open-gym",
        secondaryFilter: "watch",
        actions: ["Check in", "Book return", "Follow up"],
        memberId: "5",
        classHref: "/admin/classes/fri-1200",
      },
      {
        id: "attendance-natalie",
        title: "Natalie Brooks",
        subtitle: "CrossFit · postpartum flag · booked into Friday",
        segment: "CrossFit",
        metric: "3 visits this week",
        signal: "Intensity is increasing but class cadence still looks sustainable",
        state: "Watch",
        stateVariant: "info",
        nextStep: "Coach note only",
        nextStepMeta: "Brief coach to keep scaling cues visible in roster.",
        range: "7d",
        primaryFilter: "crossfit",
        secondaryFilter: "watch",
        actions: ["Coach note", "Follow up"],
        classHref: "/admin/classes/fri-1730",
      },
      {
        id: "attendance-owen",
        title: "Owen Parker",
        subtitle: "CrossFit evenings · 17:30 anchor class",
        segment: "CrossFit",
        metric: "1 late cancellation in 30 days",
        signal: "Attendance is flat but no downward trend yet",
        state: "Healthy",
        stateVariant: "success",
        nextStep: "No action",
        nextStepMeta: "Keep in standard weekly scan only.",
        range: "90d",
        primaryFilter: "crossfit",
        secondaryFilter: "healthy",
        actions: ["Review history"],
      },
    ],
  },
  {
    id: "revenue",
    label: "Revenue",
    description: "Track what needs attention in billing without turning finance into a spreadsheet maze.",
    emptyDescription: "No billing records match this view.",
    footerLabel: "billing records in view",
    metricColumnLabel: "Revenue signal",
    nextStepColumnLabel: "Billing action",
    primaryFilterPlaceholder: "All revenue lines",
    secondaryFilterPlaceholder: "All statuses",
    primaryFilterOptions: [
      { value: "memberships", label: "Memberships" },
      { value: "holds", label: "Holds" },
      { value: "failed-payments", label: "Failed payments" },
    ],
    secondaryFilterOptions: [
      { value: "open", label: "Open" },
      { value: "pending", label: "Pending" },
      { value: "resolved", label: "Resolved" },
    ],
    queueTitle: "Revenue action queue",
    queueDescription: "Billing issues and membership changes that need a decision or conversation.",
    triggers: [
      {
        id: "failed-payments",
        title: "Failed payments",
        value: "4",
        description: "Members who need recovery before billing quietly slips.",
        priority: "Act now",
        priorityVariant: "danger",
        focusLabel: "Billing recovery",
        actions: ["Call members", "Retry plan", "Pause access"],
        previewItems: [
          { name: "Marcus Webb", note: "Retry due tomorrow and still unresolved" },
          { name: "Billing queue", note: "2 members need personal follow-up today" },
        ],
        preset: {
          primaryFilter: "failed-payments",
          secondaryFilter: "open",
          rangeFilter: "7d",
        },
      },
      {
        id: "cancels-pending",
        title: "Cancels pending",
        value: "3",
        description: "Cancellation requests that still need Katie's conversation and capture.",
        priority: "This week",
        priorityVariant: "warning",
        focusLabel: "Save or confirm",
        actions: ["Talk to member", "Offer solution", "Log reason"],
        previewItems: [
          { name: "Alan Rivera", note: "Schedule conflict may still be recoverable" },
          { name: "Open requests", note: "Make sure follow-up dates are not skipped" },
        ],
        preset: {
          primaryFilter: "memberships",
          secondaryFilter: "open",
          rangeFilter: "30d",
        },
      },
      {
        id: "holds-starting",
        title: "Holds starting",
        value: "2",
        description: "Upcoming holds that need a clean return plan before they go cold.",
        priority: "Prepare",
        priorityVariant: "info",
        focusLabel: "Return setup",
        actions: ["Approve hold", "Set restart", "Plan outreach"],
        previewItems: [
          { name: "Erica James", note: "Hold request needs restart reminder on save" },
          { name: "Upcoming changes", note: "Avoid losing the return date and intent" },
        ],
        preset: {
          primaryFilter: "holds",
          secondaryFilter: "pending",
          rangeFilter: "30d",
        },
      },
      {
        id: "mrr-health",
        title: "MRR health",
        value: "$29.4k",
        description: "Useful as a health signal only when it points toward a real retention or billing action.",
        priority: "Watch closely",
        priorityVariant: "neutral",
        focusLabel: "Financial health",
        actions: ["Review causes", "Open cancels", "Open billing queue"],
        previewItems: [
          { name: "Down 1.8%", note: "Look for churn and failed payments before broader changes" },
          { name: "QuickBooks sync", note: "Healthy, so the signal likely reflects member movement" },
        ],
        preset: {
          rangeFilter: "30d",
        },
      },
    ],
    rows: [
      {
        id: "revenue-marcus",
        title: "Marcus Webb",
        subtitle: "Regular membership · Stripe retry on Apr 9",
        segment: "Failed payments",
        metric: "$185 payment failed",
        signal: "Card declined twice in this billing cycle",
        state: "Open",
        stateVariant: "danger",
        nextStep: "Call and confirm replacement card before retry",
        nextStepMeta: "If unresolved by noon, pause class booking access.",
        range: "7d",
        primaryFilter: "failed-payments",
        secondaryFilter: "open",
        actions: ["Call", "Retry", "Pause access"],
        memberId: "3",
      },
      {
        id: "revenue-erica",
        title: "Erica James",
        subtitle: "Student membership requested hold for exam period",
        segment: "Holds",
        metric: "$0 billed while hold is active",
        signal: "Hold starts Apr 12 and ends Apr 30",
        state: "Pending",
        stateVariant: "warning",
        nextStep: "Approve hold and set restart reminder",
        nextStepMeta: "Make sure follow-up date is captured at save.",
        range: "30d",
        primaryFilter: "holds",
        secondaryFilter: "pending",
        actions: ["Approve", "Set restart"],
      },
      {
        id: "revenue-alan",
        title: "Alan Rivera",
        subtitle: "Senior membership cancelled after pricing conversation",
        segment: "Memberships",
        metric: "-$135 MRR",
        signal: "Cancellation recorded with 'schedule conflict' reason",
        state: "Open",
        stateVariant: "warning",
        nextStep: "Queue 60-day win-back reminder",
        nextStepMeta: "Add note about preferred 12:00 Open Gym time slot.",
        range: "30d",
        primaryFilter: "memberships",
        secondaryFilter: "open",
        actions: ["Talk to member", "Set follow-up"],
      },
      {
        id: "revenue-lisa",
        title: "Lisa Turner",
        subtitle: "Regular membership upgraded from student tier",
        segment: "Memberships",
        metric: "+$42 MRR",
        signal: "Upgrade completed and synced to QuickBooks",
        state: "Resolved",
        stateVariant: "success",
        nextStep: "No action",
        nextStepMeta: "Keep in monthly pricing-change review.",
        range: "90d",
        primaryFilter: "memberships",
        secondaryFilter: "resolved",
        actions: ["Review monthly"],
      },
    ],
  },
  {
    id: "performance",
    label: "Performance",
    description: "See which score and movement signals deserve recognition or coaching follow-up.",
    emptyDescription: "No performance records match this view.",
    footerLabel: "performance records in view",
    metricColumnLabel: "Performance signal",
    nextStepColumnLabel: "Coach or member action",
    primaryFilterPlaceholder: "All movement groups",
    secondaryFilterPlaceholder: "All signal types",
    primaryFilterOptions: [
      { value: "barbell", label: "Barbell" },
      { value: "gymnastics", label: "Gymnastics" },
      { value: "conditioning", label: "Conditioning" },
    ],
    secondaryFilterOptions: [
      { value: "pr", label: "New PR" },
      { value: "benchmark-gap", label: "Benchmark gap" },
      { value: "streak", label: "Streak" },
    ],
    queueTitle: "Performance action queue",
    queueDescription: "Signals that lead to recognition, coaching prompts, or missing data cleanup.",
    triggers: [
      {
        id: "milestones-ready",
        title: "Milestones ready",
        value: "7",
        description: "Members who deserve recognition or a touchpoint right now.",
        priority: "Use this week",
        priorityVariant: "success",
        focusLabel: "Recognition queue",
        actions: ["Recognize", "Share with coach", "Prep content"],
        previewItems: [
          { name: "Jenna Lee", note: "PR worth surfacing this week" },
          { name: "Chloe Singh", note: "Consistency streak is a retention-positive signal" },
        ],
        preset: {
          secondaryFilter: "pr",
          rangeFilter: "7d",
        },
      },
      {
        id: "benchmark-gaps",
        title: "Benchmark gaps",
        value: "6",
        description: "Missing performance data that blocks year-over-year comparison and coaching clarity.",
        priority: "Coach follow-up",
        priorityVariant: "warning",
        focusLabel: "Data gap queue",
        actions: ["Prompt coach", "Capture score", "Review block"],
        previewItems: [
          { name: "Jordan Mitchell", note: "Power clean score is stale for this block" },
          { name: "Owen Parker", note: "Strict pull-up progression not updated in 6 weeks" },
        ],
        preset: {
          secondaryFilter: "benchmark-gap",
          rangeFilter: "30d",
        },
      },
      {
        id: "coach-notes",
        title: "Coach notes logged",
        value: "81%",
        description: "If this slips, programming refinement gets weaker and member issues stay hidden.",
        priority: "Watch closely",
        priorityVariant: "info",
        focusLabel: "Coach feedback health",
        actions: ["Review missing notes", "Prompt coaches"],
        previewItems: [
          { name: "Last 2 weeks", note: "Still healthy, but not high enough to ignore" },
          { name: "Programming loop", note: "Notes feed future refinement and class prep" },
        ],
        preset: {
          rangeFilter: "30d",
        },
      },
      {
        id: "new-prs",
        title: "New PRs",
        value: "12",
        description: "A positive signal only if it gets converted into recognition and retention energy.",
        priority: "Opportunity",
        priorityVariant: "neutral",
        focusLabel: "Positive momentum",
        actions: ["Celebrate", "Flag for content"],
        previewItems: [
          { name: "Across 8 members", note: "Good source for culture and Instagram moments" },
          { name: "This week", note: "Best used while still fresh" },
        ],
        preset: {
          secondaryFilter: "pr",
          rangeFilter: "7d",
        },
      },
    ],
    rows: [
      {
        id: "performance-jenna",
        title: "Jenna Lee",
        subtitle: "Back squat · strength block 2",
        segment: "Barbell",
        metric: "New 5RM at 185 lb",
        signal: "Up 10 lb from the previous cycle",
        state: "New PR",
        stateVariant: "success",
        nextStep: "Surface in member recognition list",
        nextStepMeta: "Good candidate for Instagram milestone content.",
        range: "7d",
        primaryFilter: "barbell",
        secondaryFilter: "pr",
        actions: ["Recognize", "Share"],
      },
      {
        id: "performance-jordan-clean",
        title: "Jordan Mitchell",
        subtitle: "Power clean benchmark not logged this block",
        segment: "Barbell",
        metric: "Last result is 143 days old",
        signal: "Movement library continuity is intact but comparison is stale",
        state: "Benchmark gap",
        stateVariant: "warning",
        nextStep: "Prompt coach to capture a new score this month",
        nextStepMeta: "Use next power-focused class to close the gap.",
        range: "30d",
        primaryFilter: "barbell",
        secondaryFilter: "benchmark-gap",
        actions: ["Prompt coach", "Capture score"],
      },
      {
        id: "performance-chloe",
        title: "Chloe Singh",
        subtitle: "Attendance and score streak across conditioning pieces",
        segment: "Conditioning",
        metric: "8 logged results in a row",
        signal: "Consistency is up even though absolute times are flat",
        state: "Streak",
        stateVariant: "info",
        nextStep: "Celebrate streak in Katie follow-up list",
        nextStepMeta: "Positive reinforcement fits her current goal-setting plan.",
        range: "30d",
        primaryFilter: "conditioning",
        secondaryFilter: "streak",
        actions: ["Recognize", "Follow up"],
      },
      {
        id: "performance-owen-pullups",
        title: "Owen Parker",
        subtitle: "Strict pull-up progression",
        segment: "Gymnastics",
        metric: "No progression update in 6 weeks",
        signal: "Coach notes mention grip fatigue but nothing is structured yet",
        state: "Benchmark gap",
        stateVariant: "warning",
        nextStep: "Add a progression marker after next skill session",
        nextStepMeta: "Preps the ground for future progression tracking.",
        range: "90d",
        primaryFilter: "gymnastics",
        secondaryFilter: "benchmark-gap",
        actions: ["Prompt coach", "Review progression"],
      },
    ],
  },
  {
    id: "followups",
    label: "Follow-ups",
    description: "Pull member outreach, hold-return reminders, and milestone nudges into one queue.",
    emptyDescription: "No follow-ups match this view.",
    footerLabel: "follow-up items in view",
    metricColumnLabel: "Why it surfaced",
    nextStepColumnLabel: "Next owner action",
    primaryFilterPlaceholder: "All queues",
    secondaryFilterPlaceholder: "All owners",
    primaryFilterOptions: [
      { value: "retention", label: "Retention" },
      { value: "milestones", label: "Milestones" },
      { value: "billing", label: "Billing" },
    ],
    secondaryFilterOptions: [
      { value: "katie", label: "Katie" },
      { value: "coach", label: "Coach" },
      { value: "system", label: "System" },
    ],
    queueTitle: "Follow-up queue",
    queueDescription: "A unified place for the outreach, recognition, and win-back work Katie should move this week.",
    triggers: [
      {
        id: "needs-outreach",
        title: "Needs outreach",
        value: "11",
        description: "The active queue of people who need a call, message, or personal follow-up.",
        priority: "Act now",
        priorityVariant: "warning",
        focusLabel: "Katie queue",
        actions: ["Call list", "Send messages", "Schedule follow-up"],
        previewItems: [
          { name: "Jordan Mitchell", note: "Retention risk that needs a same-week touchpoint" },
          { name: "Marcus Webb", note: "Billing issue that needs personal contact" },
        ],
        preset: {
          secondaryFilter: "katie",
          rangeFilter: "7d",
        },
      },
      {
        id: "milestones-week",
        title: "Milestones this week",
        value: "7",
        description: "Recognition moments that help Katie reinforce connection and progress.",
        priority: "This week",
        priorityVariant: "success",
        focusLabel: "Recognition queue",
        actions: ["Prep shout-outs", "Assign coach", "Message members"],
        previewItems: [
          { name: "Sarah Chen", note: "5th class moment worth calling out in person" },
          { name: "Milestone list", note: "Use while it is timely, not retroactively" },
        ],
        preset: {
          primaryFilter: "milestones",
          rangeFilter: "7d",
        },
      },
      {
        id: "new-members",
        title: "New members <10 classes",
        value: "6",
        description: "The highest-leverage members to encourage before habits harden.",
        priority: "Protect",
        priorityVariant: "info",
        focusLabel: "Early retention",
        actions: ["Check in", "Coach handoff", "Book next class"],
        previewItems: [
          { name: "Sarah Chen", note: "Early consistency should be reinforced" },
          { name: "New cohort", note: "Best handled with warmth, not automation-sounding copy" },
        ],
        preset: {
          primaryFilter: "retention",
          rangeFilter: "7d",
        },
      },
      {
        id: "win-back",
        title: "60-day win-back tasks",
        value: "2",
        description: "Former members who should get a timely reactivation touchpoint.",
        priority: "Opportunity",
        priorityVariant: "neutral",
        focusLabel: "Reactivation",
        actions: ["Send draft", "Offer return path"],
        previewItems: [
          { name: "Tom Bracken", note: "Schedule conflict may be solvable with Open Gym timing" },
          { name: "Cancelled members", note: "Use reasons and preferred class times in outreach" },
        ],
        preset: {
          primaryFilter: "retention",
          secondaryFilter: "system",
          rangeFilter: "30d",
        },
      },
    ],
    rows: [
      {
        id: "followup-jordan",
        title: "Jordan Mitchell",
        subtitle: "Retention queue",
        segment: "Retention",
        metric: "Attendance dropped below 2 / week",
        signal: "Previous high-consistency member now trending away",
        state: "Katie",
        stateVariant: "warning",
        nextStep: "Phone call today",
        nextStepMeta: "Use missed morning classes as the conversation opener.",
        range: "7d",
        primaryFilter: "retention",
        secondaryFilter: "katie",
        actions: ["Call", "Message", "Schedule"],
        memberId: "1",
        classHref: "/admin/classes/thu-0600",
      },
      {
        id: "followup-sarah",
        title: "Sarah Chen",
        subtitle: "Milestones queue",
        segment: "Milestones",
        metric: "5th class coming up tomorrow",
        signal: "Postpartum and new-member context makes recognition more meaningful",
        state: "Coach",
        stateVariant: "info",
        nextStep: "Coach shout-out in class",
        nextStepMeta: "Keep it warm and lightweight, not ceremonial.",
        range: "7d",
        primaryFilter: "milestones",
        secondaryFilter: "coach",
        actions: ["Coach handoff", "Message"],
        memberId: "2",
        classHref: "/admin/classes/fri-0915",
      },
      {
        id: "followup-marcus",
        title: "Marcus Webb",
        subtitle: "Billing queue",
        segment: "Billing",
        metric: "Stripe retry pending",
        signal: "Failed payment is blocking a clean renewal",
        state: "Katie",
        stateVariant: "danger",
        nextStep: "Confirm new card before tomorrow's retry",
        nextStepMeta: "Escalate access pause only if contact attempt fails.",
        range: "7d",
        primaryFilter: "billing",
        secondaryFilter: "katie",
        actions: ["Call", "Retry plan"],
        memberId: "3",
      },
      {
        id: "followup-tom",
        title: "Tom Bracken",
        subtitle: "Retention queue",
        segment: "Retention",
        metric: "60-day post-cancel follow-up is due",
        signal: "Reason logged as schedule conflict, not dissatisfaction",
        state: "System",
        stateVariant: "neutral",
        nextStep: "Send reactivation prompt draft to Katie",
        nextStepMeta: "Offer Open Gym timing as the easiest re-entry point.",
        range: "30d",
        primaryFilter: "retention",
        secondaryFilter: "system",
        actions: ["Send draft", "Offer return"],
        memberId: "5",
        classHref: "/admin/classes/fri-1200",
      },
    ],
  },
];

const SAVED_FILTERS_STORAGE_KEY = "rssc-reports-saved-filter-sets";

const REPORT_TABS = REPORTS.map((report) => ({
  id: report.id,
  label: report.label,
}));

function rangeLabel(value: string) {
  return RANGE_OPTIONS.find((option) => option.value === value)?.label ?? value;
}

function findMember(memberId?: string, rowTitle?: string): MemberDetail | undefined {
  if (memberId) {
    return MEMBERS.find((member) => member.id === memberId);
  }
  if (rowTitle) {
    return MEMBERS.find((member) => member.name === rowTitle);
  }
  return undefined;
}

function normalizeAction(action: string) {
  return action.trim().toLowerCase();
}

function memberFocusForAction(action: string): "contact" | "membership" | "attendance" | "notes" {
  const normalized = normalizeAction(action);

  if (["call", "message", "talk to member", "check in", "send draft", "offer return"].includes(normalized)) {
    return "contact";
  }

  if (["retry", "pause access", "approve", "set restart", "retry plan", "review monthly"].includes(normalized)) {
    return "membership";
  }

  if (["review history"].includes(normalized)) {
    return "attendance";
  }

  return "notes";
}

function buildMemberHref(memberId?: string, action?: string) {
  if (!memberId || !action) return null;
  const focus = memberFocusForAction(action);
  return `/admin/members/${memberId}?focus=${focus}`;
}

function actionModalCopy(action: string, row: ReportRow, report: ReportDefinition, member?: MemberDetail) {
  const normalized = normalizeAction(action);

  if (["call", "message", "talk to member", "check in", "follow up", "set follow-up", "send draft", "offer return"].includes(normalized)) {
    return {
      title: `${action} — ${row.title}`,
      intro: "This action is handled manually in the MVP. Use the member record and contact details below, then log the outcome in notes.",
      destinationLabel: member ? "Open member profile" : row.classHref ? "Open classes" : null,
    };
  }

  if (["schedule", "book return", "coach handoff", "book first class", "capture score", "review progression", "prompt coach"].includes(normalized)) {
    return {
      title: `${action} — ${row.title}`,
      intro: "This action needs a class or coach workflow rather than a dedicated reports screen. Jump to the related schedule or class record to continue.",
      destinationLabel: row.classHref ? "Open related class" : "Open classes",
    };
  }

  if (["retry", "pause access", "approve", "set restart", "retry plan", "review monthly"].includes(normalized)) {
    return {
      title: `${action} — ${row.title}`,
      intro: "Billing and membership changes stay manual in the MVP. Review the member record before changing status or access.",
      destinationLabel: member ? "Open membership details" : null,
    };
  }

  if (["recognize", "share", "coach note"].includes(normalized)) {
    return {
      title: `${action} — ${row.title}`,
      intro: "Use this signal to prepare a note, coach handoff, or recognition touchpoint. The app surfaces the trigger; Katie or the coach carries it forward.",
      destinationLabel: member ? "Open notes" : row.classHref ? "Open related class" : null,
    };
  }

  return {
    title: `${action} — ${row.title}`,
    intro: `Use this ${report.label.toLowerCase()} signal to decide the next manual step.`,
    destinationLabel: member ? "Open member profile" : row.classHref ? "Open related class" : null,
  };
}

export default function ReportsPage() {
  const router = useRouter();
  const queueRef = React.useRef<HTMLDivElement>(null);
  const [activeReportId, setActiveReportId] = React.useState<ReportId>("attendance");
  const [activeTriggerId, setActiveTriggerId] = React.useState<string | null>(null);
  const [search, setSearch] = React.useState("");
  const [rangeFilter, setRangeFilter] = React.useState("");
  const [primaryFilter, setPrimaryFilter] = React.useState("");
  const [secondaryFilter, setSecondaryFilter] = React.useState("");
  const [savedFilterSets, setSavedFilterSets] = React.useState<SavedFilterSet[]>([]);
  const [activeSavedFilterId, setActiveSavedFilterId] = React.useState<string | null>(null);
  const [saveFilterModalOpen, setSaveFilterModalOpen] = React.useState(false);
  const [actionModalState, setActionModalState] = React.useState<{ action: string; row: ReportRow } | null>(null);

  const activeReport = REPORTS.find((report) => report.id === activeReportId) ?? REPORTS[0];
  const activeTrigger = activeReport.triggers.find((trigger) => trigger.id === activeTriggerId) ?? null;
  const reportSavedFilterSets = savedFilterSets.filter((filterSet) => filterSet.reportId === activeReportId);
  const hasAnyFilters = Boolean(rangeFilter || primaryFilter || secondaryFilter);

  React.useEffect(() => {
    try {
      const raw = window.localStorage.getItem(SAVED_FILTERS_STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw) as SavedFilterSet[];
      if (Array.isArray(parsed)) {
        setSavedFilterSets(parsed);
      }
    } catch {
      // Ignore malformed local filter storage in local development.
    }
  }, []);

  React.useEffect(() => {
    try {
      window.localStorage.setItem(SAVED_FILTERS_STORAGE_KEY, JSON.stringify(savedFilterSets));
    } catch {
      // Ignore storage failures in local development.
    }
  }, [savedFilterSets]);

  React.useEffect(() => {
    setActiveTriggerId(null);
    setActiveSavedFilterId(null);
    setSearch("");
    setRangeFilter("");
    setPrimaryFilter("");
    setSecondaryFilter("");
  }, [activeReportId]);

  React.useEffect(() => {
    if (!activeSavedFilterId) return;
    const activeSavedFilter = savedFilterSets.find((filterSet) => filterSet.id === activeSavedFilterId);
    if (!activeSavedFilter) {
      setActiveSavedFilterId(null);
      return;
    }

    const stillMatches =
      activeSavedFilter.reportId === activeReportId &&
      activeSavedFilter.rangeFilter === rangeFilter &&
      activeSavedFilter.primaryFilter === primaryFilter &&
      activeSavedFilter.secondaryFilter === secondaryFilter;

    if (!stillMatches) {
      setActiveSavedFilterId(null);
    }
  }, [activeReportId, activeSavedFilterId, primaryFilter, rangeFilter, savedFilterSets, secondaryFilter]);

  function applyTrigger(trigger: ReportTrigger) {
    setActiveTriggerId(trigger.id);
    setActiveSavedFilterId(null);
    setRangeFilter(trigger.preset?.rangeFilter ?? "");
    setPrimaryFilter(trigger.preset?.primaryFilter ?? "");
    setSecondaryFilter(trigger.preset?.secondaryFilter ?? "");
    queueRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function clearFocus() {
    setActiveTriggerId(null);
    setActiveSavedFilterId(null);
    setRangeFilter("");
    setPrimaryFilter("");
    setSecondaryFilter("");
  }

  function handleApplySavedFilter(filterSet: SavedFilterSet) {
    setActiveTriggerId(null);
    setActiveSavedFilterId(filterSet.id);
    setRangeFilter(filterSet.rangeFilter);
    setPrimaryFilter(filterSet.primaryFilter);
    setSecondaryFilter(filterSet.secondaryFilter);
    queueRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function handleDeleteSavedFilter(filterSetId: string) {
    setSavedFilterSets((current) => current.filter((filterSet) => filterSet.id !== filterSetId));
    if (activeSavedFilterId === filterSetId) {
      setActiveSavedFilterId(null);
    }
  }

  function handleExportCsv() {
    const headers = [
      "Report",
      "Item",
      "Subtitle",
      "Queue",
      "Range",
      "Signal",
      "Signal detail",
      "Status",
      "Recommended action",
      "Action detail",
    ];

    const lines = filteredRows.map((row) => [
      activeReport.label,
      row.title,
      row.subtitle,
      row.segment,
      rangeLabel(row.range),
      row.metric,
      row.signal,
      row.state,
      row.nextStep,
      row.nextStepMeta,
    ]);

    const csv = [headers, ...lines]
      .map((columns) =>
        columns
          .map((value) => `"${String(value).replaceAll("\"", "\"\"")}"`)
          .join(",")
      )
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `rssc-${activeReport.id}-report.csv`;
    link.click();
    window.URL.revokeObjectURL(url);
  }

  function handleRowAction(action: string, row: ReportRow) {
    setActionModalState({ action, row });
  }

  function handleActionNavigation(action: string, row: ReportRow) {
    const memberHref = buildMemberHref(row.memberId, action);
    const normalized = normalizeAction(action);

    if (["schedule", "book return", "coach handoff", "book first class", "capture score", "review progression", "prompt coach"].includes(normalized)) {
      router.push(row.classHref ?? "/admin/classes");
      setActionModalState(null);
      return;
    }

    if (memberHref) {
      router.push(memberHref);
      setActionModalState(null);
      return;
    }

    if (row.classHref) {
      router.push(row.classHref);
      setActionModalState(null);
      return;
    }

    router.push("/admin/classes");
    setActionModalState(null);
  }

  const filteredRows = activeReport.rows.filter((row) => {
    const normalizedQuery = search.trim().toLowerCase();
    const matchesSearch =
      normalizedQuery.length === 0 ||
      [row.title, row.subtitle, row.metric, row.signal, row.nextStep, row.nextStepMeta]
        .join(" ")
        .toLowerCase()
        .includes(normalizedQuery);

    const matchesRange = !rangeFilter || row.range === rangeFilter;
    const matchesPrimary = !primaryFilter || row.primaryFilter === primaryFilter;
    const matchesSecondary = !secondaryFilter || row.secondaryFilter === secondaryFilter;

    return matchesSearch && matchesRange && matchesPrimary && matchesSecondary;
  });

  return (
    <PageLayout
      className="rssc-reports-layout"
      header={
        <PageHeader
          title="Reports"
          description="Attendance, billing, performance, and follow-up signals — updated daily."
          actions={
            <div className="rssc-reports-header-actions">
              <Button
                size="sm"
                variant="secondary"
                leadingIcon={<Download size={14} strokeWidth={1.75} />}
                onClick={handleExportCsv}
              >
                Export CSV
              </Button>
            </div>
          }
        />
      }
    >
      <div className="rssc-reports-main">
        <div className="rssc-reports-trigger-grid">
          {activeReport.triggers.map((trigger) => {
            const focused = activeTriggerId === trigger.id;

            return (
              <Card
                className="rssc-reports-trigger-card"
                data-focused={focused || undefined}
                key={trigger.id}
                onClick={() => applyTrigger(trigger)}
                variant="interactive"
              >
                <div className="rssc-reports-trigger-card__top">
                  <Badge size="sm" variant={trigger.priorityVariant}>
                    {trigger.priority}
                  </Badge>
                  <span className="rssc-reports-trigger-card__focus">{trigger.focusLabel}</span>
                </div>
                <div className="rssc-reports-trigger-card__title">{trigger.title}</div>
                <div className="rssc-reports-trigger-card__value">{trigger.value}</div>
                <div className="rssc-reports-trigger-card__description">{trigger.description}</div>
                <ul className="rssc-reports-trigger-card__actions-list">
                  {trigger.actions.map((action) => (
                    <li key={`${trigger.id}-${action}`}>{action}</li>
                  ))}
                </ul>
              </Card>
            );
          })}
        </div>

        <Card className="rssc-reports-surface">
          <div className="rssc-reports-surface-head">
            <div className="rssc-reports-surface-copy">
              <div className="rssc-reports-surface-title">Choose the operational queue</div>
              <div className="rssc-reports-surface-description">
                {activeReport.description}
              </div>
            </div>
            <Tabs items={REPORT_TABS} onValueChange={(value) => setActiveReportId(value as ReportId)} value={activeReportId} />
          </div>

          <div className="rssc-reports-list-shell" ref={queueRef}>
            <div className="rssc-reports-list-toolbar">
              <div className="rssc-reports-list-toolbar__main">
                <div className="rssc-reports-list-toolbar__heading">
                  <div className="rssc-reports-list-title">{activeReport.queueTitle}</div>
                  <div className="rssc-reports-list-description">{activeReport.queueDescription}</div>
                </div>
                <Input
                  clearLabel="Clear report search"
                  className="rssc-reports-search"
                  inputSize="sm"
                  onChange={(event) => setSearch(event.target.value)}
                  onClear={() => setSearch("")}
                  placeholder={`Search ${activeReport.label.toLowerCase()} records`}
                  value={search}
                  variant="search"
                />
                <div className="rssc-reports-list-toolbar__filters">
                  <Select
                    inputSize="sm"
                    options={RANGE_OPTIONS.map((option) => ({ ...option }))}
                    placeholder="All date ranges"
                    value={rangeFilter}
                    onValueChange={(value) => setRangeFilter(value as string)}
                  />
                  <Select
                    inputSize="sm"
                    options={activeReport.primaryFilterOptions}
                    placeholder={activeReport.primaryFilterPlaceholder}
                    value={primaryFilter}
                    onValueChange={(value) => setPrimaryFilter(value as string)}
                  />
                  <Select
                    inputSize="sm"
                    options={activeReport.secondaryFilterOptions}
                    placeholder={activeReport.secondaryFilterPlaceholder}
                    value={secondaryFilter}
                    onValueChange={(value) => setSecondaryFilter(value as string)}
                  />
                </div>
              </div>
              <div className="rssc-reports-list-toolbar__actions">
                {activeTrigger ? (
                  <Button size="sm" variant="ghost" onClick={clearFocus}>
                    Clear focus
                  </Button>
                ) : null}
                <Button
                  size="sm"
                  variant="ghost"
                  leadingIcon={<ListFilter size={14} strokeWidth={1.75} />}
                  disabled={!hasAnyFilters}
                  onClick={() => setSaveFilterModalOpen(true)}
                >
                  Save filter set
                </Button>
              </div>
            </div>

            {reportSavedFilterSets.length > 0 ? (
              <div className="rssc-reports-saved-filters">
                <div className="rssc-reports-saved-filters__label">Saved filter sets</div>
                <div className="rssc-reports-saved-filters__list">
                  {reportSavedFilterSets.map((filterSet) => {
                    const active = filterSet.id === activeSavedFilterId;

                    return (
                      <div
                        className="rssc-reports-saved-filter-chip"
                        data-active={active || undefined}
                        key={filterSet.id}
                      >
                        <button
                          className="rssc-reports-saved-filter-chip__button"
                          onClick={() => handleApplySavedFilter(filterSet)}
                          type="button"
                        >
                          {filterSet.name}
                        </button>
                        <button
                          aria-label={`Delete ${filterSet.name}`}
                          className="rssc-reports-saved-filter-chip__remove"
                          onClick={() => handleDeleteSavedFilter(filterSet.id)}
                          type="button"
                        >
                          <X size={12} strokeWidth={1.75} />
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            ) : null}

            {activeTrigger ? (
              <div className="rssc-reports-focus-banner">
                <div className="rssc-reports-focus-banner__label">Focused trigger</div>
                <div className="rssc-reports-focus-banner__title">{activeTrigger.title}</div>
                <div className="rssc-reports-focus-banner__description">{activeTrigger.description}</div>
              </div>
            ) : null}

            {filteredRows.length === 0 ? (
              <div className="rssc-reports-empty">
                <EmptyState
                  description={activeReport.emptyDescription}
                  title="No records found"
                  variant="table-empty"
                />
              </div>
            ) : (
              <>
                <div className="rssc-reports-list-head">
                  <span>Member or item</span>
                  <span>{activeReport.metricColumnLabel}</span>
                  <span>{activeReport.nextStepColumnLabel}</span>
                </div>

                <div className="rssc-reports-list-body">
                  {filteredRows.map((row) => (
                    <article className="rssc-reports-row" key={row.id}>
                      <div className="rssc-reports-row__identity">
                        <div className="rssc-reports-row__title">{row.title}</div>
                        <div className="rssc-reports-row__subtitle">{row.subtitle}</div>
                        <div className="rssc-reports-row__meta">
                          <span className="rssc-reports-meta-pill">{row.segment}</span>
                          <span className="rssc-reports-meta-text">{rangeLabel(row.range)}</span>
                          <Badge size="sm" variant={row.stateVariant}>
                            {row.state}
                          </Badge>
                        </div>
                      </div>

                      <div className="rssc-reports-row__block">
                        <div className="rssc-reports-row__eyebrow">{activeReport.metricColumnLabel}</div>
                        <div className="rssc-reports-row__primary">{row.metric}</div>
                        <div className="rssc-reports-row__secondary">{row.signal}</div>
                      </div>

                      <div className="rssc-reports-row__block">
                        <div className="rssc-reports-row__eyebrow">{activeReport.nextStepColumnLabel}</div>
                        <div className="rssc-reports-row__primary">{row.nextStep}</div>
                        <div className="rssc-reports-row__secondary">{row.nextStepMeta}</div>
                        <div className="rssc-reports-row__actions">
                          {row.actions.map((action, index) => (
                            <Button
                              key={`${row.id}-${action}`}
                              onClick={() => handleRowAction(action, row)}
                              size="sm"
                              variant={index === 0 ? "secondary" : "ghost"}
                            >
                              {action}
                            </Button>
                          ))}
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </>
            )}

            <div className="rssc-reports-table-footer">
              <span>
                {filteredRows.length} {activeReport.footerLabel}
              </span>
              <span>Last refreshed Apr 7 at 09:12</span>
            </div>
          </div>
        </Card>
      </div>

      <ReportsActionModal
        action={actionModalState?.action ?? null}
        member={findMember(actionModalState?.row.memberId, actionModalState?.row.title)}
        onClose={() => setActionModalState(null)}
        onNavigate={handleActionNavigation}
        open={Boolean(actionModalState)}
        report={activeReport}
        row={actionModalState?.row ?? null}
      />

      <SaveFilterSetModal
        onClose={() => setSaveFilterModalOpen(false)}
        onSave={(name) => {
          const normalizedName = name.trim();
          if (!normalizedName) return;

          setSavedFilterSets((current) => {
            const existing = current.find(
              (filterSet) =>
                filterSet.reportId === activeReportId &&
                filterSet.name.toLowerCase() === normalizedName.toLowerCase()
            );

            if (existing) {
              const updated = current.map((filterSet) =>
                filterSet.id === existing.id
                  ? {
                      ...filterSet,
                      name: normalizedName,
                      rangeFilter,
                      primaryFilter,
                      secondaryFilter,
                    }
                  : filterSet
              );
              setActiveSavedFilterId(existing.id);
              return updated;
            }

            const nextFilterSet: SavedFilterSet = {
              id: `${activeReportId}-${Date.now()}`,
              name: normalizedName,
              reportId: activeReportId,
              rangeFilter,
              primaryFilter,
              secondaryFilter,
            };

            setActiveSavedFilterId(nextFilterSet.id);
            return [nextFilterSet, ...current];
          });

          setSaveFilterModalOpen(false);
        }}
        open={saveFilterModalOpen}
        reportLabel={activeReport.label}
      />
    </PageLayout>
  );
}

function SaveFilterSetModal({
  onClose,
  onSave,
  open,
  reportLabel,
}: {
  onClose: () => void;
  onSave: (name: string) => void;
  open: boolean;
  reportLabel: string;
}) {
  const [name, setName] = React.useState("");

  React.useEffect(() => {
    if (!open) {
      setName("");
      return;
    }

    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }

    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose, open]);

  React.useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  if (!open) return null;

  return (
    <div
      className="rssc-modal-overlay"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      role="presentation"
    >
      <div
        aria-labelledby="save-filter-set-title"
        aria-modal="true"
        className="rssc-modal-dialog rssc-reports-modal"
        role="dialog"
      >
        <div className="rssc-modal-header">
          <span className="rssc-modal-title" id="save-filter-set-title">
            Save filter set
          </span>
          <button
            aria-label="Close"
            className="rssc-modal-close"
            onClick={onClose}
            type="button"
          >
            <X size={16} strokeWidth={1.75} />
          </button>
        </div>

        <div className="rssc-modal-body">
          <p className="rssc-modal-intro">
            Give this {reportLabel.toLowerCase()} filter set a name so Katie can reopen the same queue later.
          </p>
          <Input
            autoFocus
            fullWidth
            inputSize="md"
            label="Filter set name"
            onChange={(event) => setName(event.target.value)}
            placeholder="Morning at-risk members"
            value={name}
          />
        </div>

        <div className="rssc-modal-footer">
          <Button onClick={onClose} size="md" variant="secondary">
            Cancel
          </Button>
          <Button
            disabled={!name.trim()}
            onClick={() => onSave(name)}
            size="md"
            variant="primary"
          >
            Save filter set
          </Button>
        </div>
      </div>
    </div>
  );
}

function ReportsActionModal({
  action,
  member,
  onClose,
  onNavigate,
  open,
  report,
  row,
}: {
  action: string | null;
  member: MemberDetail | undefined;
  onClose: () => void;
  onNavigate: (action: string, row: ReportRow) => void;
  open: boolean;
  report: ReportDefinition;
  row: ReportRow | null;
}) {
  React.useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose, open]);

  React.useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  if (!open || !action || !row) return null;

  const copy = actionModalCopy(action, row, report, member);
  const memberHref = buildMemberHref(row.memberId, action);
  const normalized = normalizeAction(action);
  const destinationLabel =
    copy.destinationLabel ??
    (memberHref ? "Open member profile" : row.classHref ? "Open related class" : "Open classes");

  return (
    <div
      className="rssc-modal-overlay"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      role="presentation"
    >
      <div
        aria-labelledby="reports-action-title"
        aria-modal="true"
        className="rssc-modal-dialog rssc-reports-modal"
        role="dialog"
      >
        <div className="rssc-modal-header">
          <span className="rssc-modal-title" id="reports-action-title">
            {copy.title}
          </span>
          <button
            aria-label="Close"
            className="rssc-modal-close"
            onClick={onClose}
            type="button"
          >
            <X size={16} strokeWidth={1.75} />
          </button>
        </div>

        <div className="rssc-modal-body">
          <p className="rssc-modal-intro">{copy.intro}</p>

          <div className="rssc-reports-modal-section">
            <div className="rssc-modal-section-label">Current signal</div>
            <div className="rssc-reports-modal-card">
              <div className="rssc-reports-modal-card__title">{row.metric}</div>
              <div className="rssc-reports-modal-card__body">{row.signal}</div>
            </div>
          </div>

          <div className="rssc-reports-modal-section">
            <div className="rssc-modal-section-label">Recommended next step</div>
            <div className="rssc-reports-modal-card">
              <div className="rssc-reports-modal-card__title">{row.nextStep}</div>
              <div className="rssc-reports-modal-card__body">{row.nextStepMeta}</div>
            </div>
          </div>

          <div className="rssc-modal-row">
            <div className="rssc-reports-modal-field">
              <div className="rssc-modal-section-label">Member or item</div>
              <div className="rssc-reports-modal-field__value">{row.title}</div>
              <div className="rssc-reports-modal-field__meta">{row.subtitle}</div>
            </div>
            <div className="rssc-reports-modal-field">
              <div className="rssc-modal-section-label">Queue</div>
              <div className="rssc-reports-modal-field__value">{row.segment}</div>
              <div className="rssc-reports-modal-field__meta">{rangeLabel(row.range)}</div>
            </div>
          </div>

          {member ? (
            <div className="rssc-modal-row">
              <div className="rssc-reports-modal-field">
                <div className="rssc-modal-section-label">Phone</div>
                <div className="rssc-reports-modal-field__value">{member.phone}</div>
                <div className="rssc-reports-modal-field__meta">Displayed as static contact data only</div>
              </div>
              <div className="rssc-reports-modal-field">
                <div className="rssc-modal-section-label">Email</div>
                <div className="rssc-reports-modal-field__value">{member.email}</div>
                <div className="rssc-reports-modal-field__meta">Use the member record to log what happened</div>
              </div>
            </div>
          ) : null}

          <div className="rssc-reports-modal-note">
            {["call", "message", "talk to member"].includes(normalized)
              ? "Direct calling or messaging is not built into the MVP. Use this as an action prompt and continue in the member record."
              : "This report action surfaces the next step; the detailed workflow continues in the existing member or class records."}
          </div>
        </div>

        <div className="rssc-modal-footer">
          <Button onClick={onClose} size="md" variant="secondary">
            Close
          </Button>
          {(memberHref || row.classHref || row.memberId) ? (
            <Button
              onClick={() => onNavigate(action, row)}
              size="md"
              variant="primary"
            >
              {destinationLabel}
            </Button>
          ) : null}
        </div>
      </div>
    </div>
  );
}
