import { BILLING_ACCOUNTS, formatCadCurrency } from "../billing/data";
import { MEMBERS } from "../members/data";

export type SearchResultType = "member" | "class" | "payment";

export type SearchResult = {
  id: string;
  type: SearchResultType;
  title: string;
  meta?: string;
  href: string;
  keywords: string[];
};

// ─── Members ──────────────────────────────────────────────────────────────────

const TYPE_LABELS: Record<string, string> = {
  regular:    "Regular",
  senior:     "Senior",
  student:    "Student",
  "open-gym": "Open gym",
};

const STATUS_LABELS: Record<string, string> = {
  active:    "Active",
  "on-hold": "On hold",
  cancelled: "Cancelled",
};

const MEMBER_RESULTS: SearchResult[] = MEMBERS.map((m) => ({
  id:       `member-${m.id}`,
  type:     "member",
  title:    m.name,
  meta:     `${TYPE_LABELS[m.type] ?? m.type} · ${STATUS_LABELS[m.status] ?? m.status}`,
  href:     `/admin/members/${m.id}`,
  keywords: [m.name, m.email, m.type, m.status, ...m.flags],
}));

// ─── Classes ──────────────────────────────────────────────────────────────────

const CLASS_RESULTS: SearchResult[] = [
  {
    id:       "c1",
    type:     "class",
    title:    "CrossFit · 06:00",
    meta:     "Mike R. · 8/12",
    href:     "/admin/classes",
    keywords: ["crossfit", "06:00", "mike", "mike r", "class"],
  },
  {
    id:       "c2",
    type:     "class",
    title:    "CrossFit · 09:15",
    meta:     "Sarah T. · Full",
    href:     "/admin/classes",
    keywords: ["crossfit", "09:15", "sarah", "sarah t", "class", "full"],
  },
  {
    id:       "c3",
    type:     "class",
    title:    "Open Gym · 12:00",
    meta:     "Mike R. · 4/12",
    href:     "/admin/classes",
    keywords: ["open gym", "open", "gym", "12:00", "mike", "class"],
  },
  {
    id:       "c4",
    type:     "class",
    title:    "CrossFit · 17:30",
    meta:     "Bronwyn K. · 10/12",
    href:     "/admin/classes",
    keywords: ["crossfit", "17:30", "bronwyn", "bronwyn k", "class"],
  },
];

// ─── Payments ─────────────────────────────────────────────────────────────────

const PAYMENT_RESULTS: SearchResult[] = BILLING_ACCOUNTS.map((account) => {
  const member = MEMBERS.find((candidate) => candidate.id === account.memberId);
  const view =
    account.actionRequired ? "action-queue" :
    account.status === "due-soon" ? "upcoming" :
    "all-memberships";

  return {
    id: `payment-${account.id}`,
    type: "payment" as const,
    title: `${member?.name ?? "Unknown member"} · ${account.statusLabel}`,
    meta:
      account.amount > 0
        ? `${account.nextCharge} · ${formatCadCurrency(account.amount)}`
        : `${account.statusLabel} · Archived`,
    href: `/admin/billing?view=${view}&account=${account.id}`,
    keywords: [
      member?.name ?? "",
      member?.email ?? "",
      account.planLabel,
      account.status,
      account.statusLabel,
      account.nextCharge,
      account.nextAction,
      "payment",
      "billing",
      "stripe",
      "quickbooks",
    ],
  };
});

// ─── Full index ───────────────────────────────────────────────────────────────

export const SEARCH_INDEX: SearchResult[] = [
  ...MEMBER_RESULTS,
  ...CLASS_RESULTS,
  ...PAYMENT_RESULTS,
];

export function searchIndex(query: string): SearchResult[] {
  const q = query.toLowerCase().trim();
  if (!q) return [];
  return SEARCH_INDEX.filter((item) =>
    item.keywords.some((k) => k.toLowerCase().includes(q))
  );
}
