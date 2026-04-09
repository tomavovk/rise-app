import type { BadgeVariant } from "@/design-system/components/Badge";

export type BillingViewId = "action-queue" | "upcoming" | "all-memberships";
export type BillingStatus = "attention" | "due-soon" | "scheduled" | "on-hold" | "cancelled";
export type BillingSyncState = "synced" | "pending" | "blocked";
export type BillingOwner = "Katie" | "System" | "Stripe";
export type PaymentHistoryState = "paid" | "failed" | "refunded" | "scheduled";
export type RetryOutcome = "success" | "failed" | "blocked";

export type BillingAccount = {
  id: string;
  memberId: string;
  planLabel: string;
  amount: number;
  cadenceLabel: string;
  nextCharge: string;
  lastCharge: string;
  status: BillingStatus;
  statusLabel: string;
  statusVariant: BadgeVariant;
  quickbooksState: BillingSyncState;
  quickbooksLabel: string;
  quickbooksVariant: BadgeVariant;
  owner: BillingOwner;
  actionRequired: boolean;
  summary: string;
  nextAction: string;
  note: string;
  stripeCustomerId: string;
  timeline: { date: string; text: string }[];
};

export type PaymentHistoryEntry = {
  id: string;
  date: string;
  title: string;
  detail: string;
  amount: number;
  state: PaymentHistoryState;
  stateLabel: string;
  stateVariant: BadgeVariant;
};

export type RetryLogEntry = {
  id: string;
  date: string;
  attemptLabel: string;
  detail: string;
  outcome: RetryOutcome;
  outcomeLabel: string;
  outcomeVariant: BadgeVariant;
};

export type QuickbooksExportRun = {
  id: string;
  date: string;
  batchLabel: string;
  detail: string;
  state: BillingSyncState;
  stateLabel: string;
  stateVariant: BadgeVariant;
  affectedAccountIds: string[];
};

const MONTHS: Record<string, number> = {
  Jan: 0,
  Feb: 1,
  Mar: 2,
  Apr: 3,
  May: 4,
  Jun: 5,
  Jul: 6,
  Aug: 7,
  Sep: 8,
  Oct: 9,
  Nov: 10,
  Dec: 11,
};

export const BILLING_ACCOUNTS: BillingAccount[] = [
  {
    id: "billing-marcus-webb",
    memberId: "3",
    planLabel: "Regular membership",
    amount: 130,
    cadenceLabel: "Monthly",
    nextCharge: "Apr 10, 2026",
    lastCharge: "Apr 1, 2026",
    status: "attention",
    statusLabel: "Payment failed",
    statusVariant: "danger",
    quickbooksState: "pending",
    quickbooksLabel: "Pending export",
    quickbooksVariant: "warning",
    owner: "Katie",
    actionRequired: true,
    summary: "Card declined on the Apr 1 renewal and the retry window lands before the weekend.",
    nextAction: "Get an updated payment method before the Apr 10 retry runs.",
    note: "Keep the account visible to coaches, but Katie should close the loop before the next class block.",
    stripeCustomerId: "cus_rssc_1003",
    timeline: [
      { date: "Apr 8", text: "Reminder email queued with a direct Stripe update link." },
      { date: "Apr 2", text: "Katie logged follow-up after the first decline." },
      { date: "Apr 1", text: "Auto-charge failed with a card declined response." },
    ],
  },
  {
    id: "billing-tom-bracken",
    memberId: "5",
    planLabel: "Regular membership",
    amount: 130,
    cadenceLabel: "Monthly",
    nextCharge: "May 6, 2026",
    lastCharge: "Mar 1, 2026",
    status: "on-hold",
    statusLabel: "Hold ending soon",
    statusVariant: "warning",
    quickbooksState: "synced",
    quickbooksLabel: "Synced",
    quickbooksVariant: "success",
    owner: "Katie",
    actionRequired: true,
    summary: "Hold ends May 5, so billing should restart only after Katie confirms the member is coming back.",
    nextAction: "Reach out this week and either resume billing or extend the hold.",
    note: "This is a retention touchpoint, not a passive billing restart.",
    stripeCustomerId: "cus_rssc_1005",
    timeline: [
      { date: "Apr 8", text: "Return reminder added to Katie's follow-up queue." },
      { date: "Mar 29", text: "Membership placed on hold for work travel until May." },
      { date: "Mar 1", text: "Last successful recurring payment collected." },
    ],
  },
  {
    id: "billing-mia-thornton",
    memberId: "8",
    planLabel: "Regular membership",
    amount: 130,
    cadenceLabel: "Monthly",
    nextCharge: "Apr 18, 2026",
    lastCharge: "Mar 18, 2026",
    status: "attention",
    statusLabel: "Card update needed",
    statusVariant: "warning",
    quickbooksState: "pending",
    quickbooksLabel: "Pending export",
    quickbooksVariant: "warning",
    owner: "System",
    actionRequired: true,
    summary: "Payment method expires before the next renewal, so the system has already queued a card update request.",
    nextAction: "Confirm the member updates the card before Apr 18.",
    note: "A quiet pre-failure recovery flow is better than waiting for a decline.",
    stripeCustomerId: "cus_rssc_1008",
    timeline: [
      { date: "Apr 8", text: "Card expiry alert triggered from Stripe billing data." },
      { date: "Apr 8", text: "Member update link sent automatically by email." },
      { date: "Mar 18", text: "Last monthly renewal processed successfully." },
    ],
  },
  {
    id: "billing-sarah-chen",
    memberId: "2",
    planLabel: "Regular membership",
    amount: 130,
    cadenceLabel: "Monthly",
    nextCharge: "Apr 15, 2026",
    lastCharge: "Mar 15, 2026",
    status: "due-soon",
    statusLabel: "Due this week",
    statusVariant: "info",
    quickbooksState: "pending",
    quickbooksLabel: "Pending export",
    quickbooksVariant: "warning",
    owner: "System",
    actionRequired: false,
    summary: "First full renewal after onboarding. No manual action unless the payment method changes.",
    nextAction: "Watch the Apr 15 renewal and let automation do the work.",
    note: "Useful for validating the new-member onboarding to first-renewal path.",
    stripeCustomerId: "cus_rssc_1002",
    timeline: [
      { date: "Apr 7", text: "Upcoming charge reminder will send 48 hours before renewal." },
      { date: "Mar 15", text: "Starter month payment captured successfully." },
      { date: "Mar 27", text: "Member created with recurring billing enabled." },
    ],
  },
  {
    id: "billing-priya-nair",
    memberId: "4",
    planLabel: "Student membership",
    amount: 85,
    cadenceLabel: "Monthly",
    nextCharge: "Apr 20, 2026",
    lastCharge: "Mar 20, 2026",
    status: "scheduled",
    statusLabel: "Scheduled",
    statusVariant: "success",
    quickbooksState: "synced",
    quickbooksLabel: "Synced",
    quickbooksVariant: "success",
    owner: "Stripe",
    actionRequired: false,
    summary: "Recurring billing is healthy and the next renewal sits outside the near-term action window.",
    nextAction: "No follow-up needed.",
    note: "Good example of a low-noise recurring member account.",
    stripeCustomerId: "cus_rssc_1004",
    timeline: [
      { date: "Apr 1", text: "Charge schedule confirmed for the Apr 20 renewal." },
      { date: "Mar 20", text: "Recurring student membership renewed successfully." },
      { date: "Feb 20", text: "Initial payment method captured in Stripe." },
    ],
  },
  {
    id: "billing-aoife-kelly",
    memberId: "12",
    planLabel: "Student membership",
    amount: 85,
    cadenceLabel: "Monthly",
    nextCharge: "Apr 28, 2026",
    lastCharge: "Mar 28, 2026",
    status: "scheduled",
    statusLabel: "Scheduled",
    statusVariant: "success",
    quickbooksState: "synced",
    quickbooksLabel: "Synced",
    quickbooksVariant: "success",
    owner: "Stripe",
    actionRequired: false,
    summary: "Newer student account with a clean billing history so far.",
    nextAction: "No follow-up needed.",
    note: "Monitor for first 90-day consistency, but billing is healthy.",
    stripeCustomerId: "cus_rssc_1012",
    timeline: [
      { date: "Apr 3", text: "Next recurring payment queued for Apr 28." },
      { date: "Mar 28", text: "Latest student membership renewal succeeded." },
      { date: "Feb 28", text: "Recurring billing profile created." },
    ],
  },
  {
    id: "billing-jordan-mitchell",
    memberId: "1",
    planLabel: "Regular membership",
    amount: 130,
    cadenceLabel: "Monthly",
    nextCharge: "May 1, 2026",
    lastCharge: "Apr 1, 2026",
    status: "scheduled",
    statusLabel: "Scheduled",
    statusVariant: "success",
    quickbooksState: "synced",
    quickbooksLabel: "Synced",
    quickbooksVariant: "success",
    owner: "Stripe",
    actionRequired: false,
    summary: "Billing is healthy even though attendance needs attention on the member side.",
    nextAction: "No billing action needed.",
    note: "Keep billing and retention workflows separate unless payment friction appears.",
    stripeCustomerId: "cus_rssc_1001",
    timeline: [
      { date: "Apr 1", text: "Monthly charge captured successfully." },
      { date: "Mar 1", text: "Recurring billing renewed." },
      { date: "Feb 1", text: "Recurring billing renewed." },
    ],
  },
  {
    id: "billing-elena-vasquez",
    memberId: "6",
    planLabel: "Regular membership",
    amount: 130,
    cadenceLabel: "Monthly",
    nextCharge: "May 1, 2026",
    lastCharge: "Apr 1, 2026",
    status: "scheduled",
    statusLabel: "Scheduled",
    statusVariant: "success",
    quickbooksState: "synced",
    quickbooksLabel: "Synced",
    quickbooksVariant: "success",
    owner: "Stripe",
    actionRequired: false,
    summary: "Stable recurring account with no finance-side friction.",
    nextAction: "No follow-up needed.",
    note: "Keep coaching flags separate from billing unless a hold is requested.",
    stripeCustomerId: "cus_rssc_1006",
    timeline: [
      { date: "Apr 1", text: "Monthly charge captured successfully." },
      { date: "Mar 1", text: "Recurring renewal completed." },
      { date: "Feb 1", text: "Recurring renewal completed." },
    ],
  },
  {
    id: "billing-james-okafor",
    memberId: "7",
    planLabel: "Senior membership",
    amount: 100,
    cadenceLabel: "Monthly",
    nextCharge: "May 1, 2026",
    lastCharge: "Apr 1, 2026",
    status: "scheduled",
    statusLabel: "Scheduled",
    statusVariant: "success",
    quickbooksState: "synced",
    quickbooksLabel: "Synced",
    quickbooksVariant: "success",
    owner: "Stripe",
    actionRequired: false,
    summary: "Long-running membership with a predictable monthly cadence.",
    nextAction: "No follow-up needed.",
    note: "Strong example of recurring revenue the system should keep quiet and stable.",
    stripeCustomerId: "cus_rssc_1007",
    timeline: [
      { date: "Apr 1", text: "Senior membership renewal succeeded." },
      { date: "Mar 1", text: "Senior membership renewal succeeded." },
      { date: "Feb 1", text: "Senior membership renewal succeeded." },
    ],
  },
  {
    id: "billing-raj-patel",
    memberId: "9",
    planLabel: "Open gym membership",
    amount: 60,
    cadenceLabel: "Monthly",
    nextCharge: "May 1, 2026",
    lastCharge: "Apr 1, 2026",
    status: "scheduled",
    statusLabel: "Scheduled",
    statusVariant: "success",
    quickbooksState: "synced",
    quickbooksLabel: "Synced",
    quickbooksVariant: "success",
    owner: "Stripe",
    actionRequired: false,
    summary: "Lean open-gym plan with a clean recurring history.",
    nextAction: "No follow-up needed.",
    note: "Useful low-price recurring account to keep visible in MRR calculations.",
    stripeCustomerId: "cus_rssc_1009",
    timeline: [
      { date: "Apr 1", text: "Open gym renewal captured successfully." },
      { date: "Mar 1", text: "Open gym renewal captured successfully." },
      { date: "Feb 1", text: "Open gym renewal captured successfully." },
    ],
  },
  {
    id: "billing-mike-ruiz",
    memberId: "11",
    planLabel: "Regular membership",
    amount: 130,
    cadenceLabel: "Monthly",
    nextCharge: "May 1, 2026",
    lastCharge: "Apr 1, 2026",
    status: "scheduled",
    statusLabel: "Scheduled",
    statusVariant: "success",
    quickbooksState: "synced",
    quickbooksLabel: "Synced",
    quickbooksVariant: "success",
    owner: "Stripe",
    actionRequired: false,
    summary: "Stable regular membership with no billing exceptions.",
    nextAction: "No follow-up needed.",
    note: "Keep his member billing separate from any coach payroll tracking.",
    stripeCustomerId: "cus_rssc_1011",
    timeline: [
      { date: "Apr 1", text: "Regular renewal succeeded." },
      { date: "Mar 1", text: "Regular renewal succeeded." },
      { date: "Feb 1", text: "Regular renewal succeeded." },
    ],
  },
  {
    id: "billing-caitlin-burns",
    memberId: "10",
    planLabel: "Regular membership",
    amount: 0,
    cadenceLabel: "Cancelled",
    nextCharge: "—",
    lastCharge: "Feb 1, 2026",
    status: "cancelled",
    statusLabel: "Cancelled",
    statusVariant: "neutral",
    quickbooksState: "synced",
    quickbooksLabel: "Synced",
    quickbooksVariant: "success",
    owner: "Katie",
    actionRequired: false,
    summary: "Membership closed after the member moved away; kept for history and export continuity.",
    nextAction: "No billing action needed.",
    note: "Cancelled members stay visible for reporting, retention lookback, and Wodify migration validation.",
    stripeCustomerId: "cus_rssc_1010",
    timeline: [
      { date: "Feb 28", text: "Membership cancelled by Katie after member conversation." },
      { date: "Feb 14", text: "Final attended class logged." },
      { date: "Feb 1", text: "Final recurring payment collected." },
    ],
  },
];

export const BILLING_VIEW_LABELS: Record<BillingViewId, string> = {
  "action-queue": "Action queue",
  upcoming: "Upcoming renewals",
  "all-memberships": "All memberships",
};

export const STATUS_FILTER_OPTIONS = [
  { value: "attention", label: "Needs attention" },
  { value: "due-soon", label: "Due soon" },
  { value: "scheduled", label: "Scheduled" },
  { value: "on-hold", label: "On hold" },
  { value: "cancelled", label: "Cancelled" },
] as const;

export const SYNC_FILTER_OPTIONS = [
  { value: "pending", label: "Pending export" },
  { value: "blocked", label: "Blocked" },
  { value: "synced", label: "Synced" },
] as const;

export const PAYMENT_HISTORY_BY_ACCOUNT: Record<string, PaymentHistoryEntry[]> = {
  "billing-marcus-webb": [
    {
      id: "marcus-pay-1",
      date: "Apr 1, 2026",
      title: "Recurring charge attempted",
      detail: "Monthly membership renewal tried automatically in Stripe.",
      amount: 130,
      state: "failed",
      stateLabel: "Failed",
      stateVariant: "danger",
    },
    {
      id: "marcus-pay-2",
      date: "Mar 1, 2026",
      title: "Recurring charge collected",
      detail: "Visa ending in 4242 charged successfully.",
      amount: 130,
      state: "paid",
      stateLabel: "Paid",
      stateVariant: "success",
    },
    {
      id: "marcus-pay-3",
      date: "Feb 1, 2026",
      title: "Recurring charge collected",
      detail: "Monthly membership renewal.",
      amount: 130,
      state: "paid",
      stateLabel: "Paid",
      stateVariant: "success",
    },
  ],
  "billing-tom-bracken": [
    {
      id: "tom-pay-1",
      date: "Mar 1, 2026",
      title: "Recurring charge collected",
      detail: "Final payment before the travel hold started.",
      amount: 130,
      state: "paid",
      stateLabel: "Paid",
      stateVariant: "success",
    },
    {
      id: "tom-pay-2",
      date: "Apr 1, 2026",
      title: "Billing paused",
      detail: "Hold blocked the scheduled renewal for April.",
      amount: 0,
      state: "scheduled",
      stateLabel: "Paused",
      stateVariant: "neutral",
    },
  ],
  "billing-mia-thornton": [
    {
      id: "mia-pay-1",
      date: "Apr 18, 2026",
      title: "Upcoming renewal",
      detail: "System is waiting for a fresh payment method before renewal.",
      amount: 130,
      state: "scheduled",
      stateLabel: "Scheduled",
      stateVariant: "info",
    },
    {
      id: "mia-pay-2",
      date: "Mar 18, 2026",
      title: "Recurring charge collected",
      detail: "Mastercard renewal completed without issue.",
      amount: 130,
      state: "paid",
      stateLabel: "Paid",
      stateVariant: "success",
    },
  ],
  "billing-sarah-chen": [
    {
      id: "sarah-pay-1",
      date: "Apr 15, 2026",
      title: "Upcoming renewal",
      detail: "First full recurring month after onboarding.",
      amount: 130,
      state: "scheduled",
      stateLabel: "Scheduled",
      stateVariant: "info",
    },
    {
      id: "sarah-pay-2",
      date: "Mar 15, 2026",
      title: "Starter month collected",
      detail: "Initial recurring payment captured.",
      amount: 130,
      state: "paid",
      stateLabel: "Paid",
      stateVariant: "success",
    },
  ],
};

export const RETRY_LOG_BY_ACCOUNT: Record<string, RetryLogEntry[]> = {
  "billing-marcus-webb": [
    {
      id: "marcus-retry-1",
      date: "Apr 2, 2026",
      attemptLabel: "Auto retry scheduled",
      detail: "Stripe scheduled a smart retry for Apr 10 based on prior success windows.",
      outcome: "blocked",
      outcomeLabel: "Waiting",
      outcomeVariant: "warning",
    },
  ],
  "billing-mia-thornton": [
    {
      id: "mia-retry-1",
      date: "Apr 8, 2026",
      attemptLabel: "Pre-failure outreach",
      detail: "Not a charge attempt yet. Waiting on a card update before the renewal date.",
      outcome: "blocked",
      outcomeLabel: "Blocked",
      outcomeVariant: "warning",
    },
  ],
};

export const QUICKBOOKS_EXPORT_RUNS: QuickbooksExportRun[] = [
  {
    id: "qb-run-2026-04-08-am",
    date: "Apr 8, 2026 · 05:30",
    batchLabel: "Daily recurring export",
    detail: "Collected healthy renewals and membership changes from the previous day.",
    state: "synced",
    stateLabel: "Synced",
    stateVariant: "success",
    affectedAccountIds: ["billing-priya-nair", "billing-jordan-mitchell", "billing-elena-vasquez"],
  },
  {
    id: "qb-run-2026-04-08-review",
    date: "Apr 8, 2026 · 09:10",
    batchLabel: "Manual review queue",
    detail: "Failed payments awaiting verification.",
    state: "pending",
    stateLabel: "Pending",
    stateVariant: "warning",
    affectedAccountIds: ["billing-marcus-webb", "billing-mia-thornton", "billing-sarah-chen"],
  },
  {
    id: "qb-run-2026-04-07-blocked",
    date: "Apr 7, 2026 · 17:45",
    batchLabel: "Exception queue",
    detail: "Billing state errors blocking sync.",
    state: "blocked",
    stateLabel: "Blocked",
    stateVariant: "danger",
    affectedAccountIds: ["billing-marcus-webb"],
  },
];

export function parseDateLabel(value: string): Date | null {
  if (!value || value === "—") return null;

  const [monthLabel, dayLabel, yearLabel] = value.replace(",", "").split(" ");
  const month = MONTHS[monthLabel];
  const day = Number.parseInt(dayLabel ?? "", 10);
  const year = Number.parseInt(yearLabel ?? "", 10);

  if (month === undefined || Number.isNaN(day) || Number.isNaN(year)) return null;

  return new Date(year, month, day);
}

export function daysUntilDate(value: string, from: Date): number | null {
  const date = parseDateLabel(value);
  if (!date) return null;

  const start = new Date(from.getFullYear(), from.getMonth(), from.getDate()).getTime();
  const end = new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime();

  return Math.round((end - start) / 86_400_000);
}

export function formatCadCurrency(value: number): string {
  return new Intl.NumberFormat("en-CA", {
    style: "currency",
    currency: "CAD",
    maximumFractionDigits: 0,
  }).format(value);
}

export function getBillingAccountById(id: string): BillingAccount | undefined {
  return BILLING_ACCOUNTS.find((account) => account.id === id);
}

export function getBillingAccountByMemberId(memberId: string): BillingAccount | undefined {
  return BILLING_ACCOUNTS.find((account) => account.memberId === memberId);
}

export function formatDateInput(date: Date): string {
  const year = date.getFullYear();
  const month = `${date.getMonth() + 1}`.padStart(2, "0");
  const day = `${date.getDate()}`.padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function formatDateLabelFromInput(value: string): string {
  const [yearLabel, monthLabel, dayLabel] = value.split("-").map(Number);
  const month = new Date(yearLabel, (monthLabel ?? 1) - 1, 1).toLocaleDateString("en-US", { month: "short" });
  return `${month} ${dayLabel}, ${yearLabel}`;
}
