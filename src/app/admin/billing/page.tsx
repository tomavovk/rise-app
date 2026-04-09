"use client";

import * as React from "react";
import {
  ArrowUpRight,
  CheckCheck,
  PauseCircle,
  PlayCircle,
  X,
} from "lucide-react";
import { useSearchParams } from "next/navigation";

import { Badge, type BadgeVariant } from "@/design-system/components/Badge";
import { Button } from "@/design-system/components/Button";
import { Card } from "@/design-system/components/Card";
import { EmptyState } from "@/design-system/components/EmptyState";
import { Input } from "@/design-system/components/Input";
import { Select } from "@/design-system/components/Select";
import { Tabs } from "@/design-system/components/Tabs";
import { Textarea } from "@/design-system/components/Textarea";
import { PageHeader, PageLayout } from "@/design-system/patterns/PageLayout";
import { FLAG_CONFIG, getMemberById } from "../members/data";
import "../members/modal.css";
import {
  BILLING_ACCOUNTS,
  BILLING_VIEW_LABELS,
  PAYMENT_HISTORY_BY_ACCOUNT,
  QUICKBOOKS_EXPORT_RUNS,
  RETRY_LOG_BY_ACCOUNT,
  SYNC_FILTER_OPTIONS,
  STATUS_FILTER_OPTIONS,
  type BillingAccount,
  type BillingViewId,
  type PaymentHistoryEntry,
  type QuickbooksExportRun,
  type RetryLogEntry,
  daysUntilDate,
  formatCadCurrency,
  formatDateInput,
  formatDateLabelFromInput,
  parseDateLabel,
} from "./data";

import "./billing.css";

const TODAY = new Date(2026, 3, 8);
const TODAY_LABEL = "Apr 8, 2026";

type TriggerCard = {
  id: string;
  title: string;
  value: string;
  description: string;
  badgeLabel: string;
  badgeVariant: BadgeVariant;
  onClick: () => void;
  focused: boolean;
};

type BillingActionType = "hold" | "resume" | "cancel";

type BillingActionState = {
  accountId: string;
  type: BillingActionType;
} | null;

type BillingActionDraft = {
  effectiveDate: string;
  followUpDate: string;
  resumeDate: string;
  reason: string;
};

function matchesView(account: BillingAccount, view: BillingViewId, reviewedIds: string[]) {
  const reviewed = reviewedIds.includes(account.id);
  const daysUntil = daysUntilDate(account.nextCharge, TODAY);

  if (view === "action-queue") {
    return account.actionRequired && !reviewed;
  }

  if (view === "upcoming") {
    return account.status !== "cancelled" && daysUntil !== null && daysUntil >= 0 && daysUntil <= 14;
  }

  return true;
}

function sortAccounts(a: BillingAccount, b: BillingAccount) {
  const aDate = parseDateLabel(a.nextCharge)?.getTime() ?? Number.MAX_SAFE_INTEGER;
  const bDate = parseDateLabel(b.nextCharge)?.getTime() ?? Number.MAX_SAFE_INTEGER;

  if (a.actionRequired !== b.actionRequired) {
    return a.actionRequired ? -1 : 1;
  }

  return aDate - bDate;
}

function statusFromChargeDate(nextCharge: string): Pick<BillingAccount, "status" | "statusLabel" | "statusVariant"> {
  const daysUntil = daysUntilDate(nextCharge, TODAY);

  if (daysUntil !== null && daysUntil <= 7) {
    return {
      status: "due-soon",
      statusLabel: "Due this week",
      statusVariant: "info",
    };
  }

  return {
    status: "scheduled",
    statusLabel: "Scheduled",
    statusVariant: "success",
  };
}

function createExportRun(
  batchLabel: string,
  detail: string,
  state: QuickbooksExportRun["state"],
  affectedAccountIds: string[],
): QuickbooksExportRun {
  const variant: Record<QuickbooksExportRun["state"], BadgeVariant> = {
    synced: "success",
    pending: "warning",
    blocked: "danger",
  };

  const label: Record<QuickbooksExportRun["state"], string> = {
    synced: "Synced",
    pending: "Pending",
    blocked: "Blocked",
  };

  return {
    id: `qb-run-${Date.now()}-${affectedAccountIds.join("-")}`,
    date: `${TODAY_LABEL} · 19:04`,
    batchLabel,
    detail,
    state,
    stateLabel: label[state],
    stateVariant: variant[state],
    affectedAccountIds,
  };
}

function defaultDraftForAction(type: BillingActionType, account: BillingAccount): BillingActionDraft {
  if (type === "hold") {
    return {
      effectiveDate: formatDateInput(TODAY),
      followUpDate: "2026-05-01",
      resumeDate: "2026-05-06",
      reason: account.status === "on-hold" ? account.note : "",
    };
  }

  if (type === "resume") {
    return {
      effectiveDate: "2026-05-06",
      followUpDate: formatDateInput(TODAY),
      resumeDate: "2026-05-06",
      reason: "Member confirmed return and billing can restart.",
    };
  }

  return {
    effectiveDate: formatDateInput(TODAY),
    followUpDate: "2026-06-07",
    resumeDate: "",
    reason: "Member requested cancellation after a direct conversation with Katie.",
  };
}

export default function BillingPage() {
  const searchParams = useSearchParams();
  const workbenchRef = React.useRef<HTMLElement>(null);
  const [accounts, setAccounts] = React.useState(BILLING_ACCOUNTS);
  const [paymentHistoryByAccount, setPaymentHistoryByAccount] = React.useState<Record<string, PaymentHistoryEntry[]>>(
    PAYMENT_HISTORY_BY_ACCOUNT,
  );
  const [retryLogByAccount, setRetryLogByAccount] = React.useState<Record<string, RetryLogEntry[]>>(
    RETRY_LOG_BY_ACCOUNT,
  );
  const [exportRuns, setExportRuns] = React.useState<QuickbooksExportRun[]>(QUICKBOOKS_EXPORT_RUNS);
  const [activeView, setActiveView] = React.useState<BillingViewId>("action-queue");
  const [statusFilter, setStatusFilter] = React.useState("");
  const [syncFilter, setSyncFilter] = React.useState("");
  const [query, setQuery] = React.useState("");
  const [reviewedIds, setReviewedIds] = React.useState<string[]>([]);
  const [selectedId, setSelectedId] = React.useState(BILLING_ACCOUNTS[0]?.id ?? "");
  const [actionState, setActionState] = React.useState<BillingActionState>(null);

  const searchParamsKey = searchParams.toString();

  const openIssueCount = accounts.filter(
    (account) => account.actionRequired && !reviewedIds.includes(account.id),
  ).length;
  const holdRestartCount = accounts.filter(
    (account) => account.status === "on-hold" && !reviewedIds.includes(account.id),
  ).length;
  const chargesThisWeek = accounts.filter((account) => {
    const daysUntil = daysUntilDate(account.nextCharge, TODAY);
    return daysUntil !== null && daysUntil >= 0 && daysUntil <= 7 && account.status !== "cancelled";
  });
  const chargesThisWeekRevenue = chargesThisWeek.reduce((sum, account) => sum + account.amount, 0);
  const projectedMrr = accounts.filter((account) => account.status !== "cancelled").reduce(
    (sum, account) => sum + account.amount,
    0,
  );
  const pendingSyncCount = accounts.filter((account) => account.quickbooksState !== "synced").length;

  const visibleAccounts = accounts.filter((account) => {
    const member = getMemberById(account.memberId);
    const searchText = [
      member?.name,
      member?.email,
      account.planLabel,
      account.statusLabel,
      account.summary,
      account.nextAction,
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();

    const matchesSearch = !query.trim() || searchText.includes(query.trim().toLowerCase());
    const matchesStatus = !statusFilter || account.status === statusFilter;
    const matchesSync = !syncFilter || account.quickbooksState === syncFilter;

    return matchesView(account, activeView, reviewedIds) && matchesSearch && matchesStatus && matchesSync;
  }).sort(sortAccounts);

  React.useEffect(() => {
    if (visibleAccounts.length === 0) {
      if (selectedId) setSelectedId("");
      return;
    }

    if (!visibleAccounts.some((account) => account.id === selectedId)) {
      setSelectedId(visibleAccounts[0].id);
    }
  }, [selectedId, visibleAccounts]);

  React.useEffect(() => {
    const nextView = searchParams.get("view");
    const nextStatus = searchParams.get("status");
    const nextSync = searchParams.get("sync");
    const nextAccount = searchParams.get("account");

    if (nextView === "action-queue" || nextView === "upcoming" || nextView === "all-memberships") {
      setActiveView(nextView);
    }

    setStatusFilter(
      STATUS_FILTER_OPTIONS.some((option) => option.value === nextStatus) ? nextStatus ?? "" : "",
    );
    setSyncFilter(
      SYNC_FILTER_OPTIONS.some((option) => option.value === nextSync) ? nextSync ?? "" : "",
    );

    if (nextAccount && accounts.some((account) => account.id === nextAccount)) {
      setSelectedId(nextAccount);
    }
  }, [accounts, searchParams, searchParamsKey]);

  const selectedAccount = visibleAccounts.find((account) => account.id === selectedId)
    ?? (activeView === "action-queue" ? null : accounts.find((account) => account.id === selectedId) ?? null);
  const selectedMember = selectedAccount ? getMemberById(selectedAccount.memberId) : undefined;
  const selectedReviewed = selectedAccount ? reviewedIds.includes(selectedAccount.id) : false;
  const selectedPaymentHistory = selectedAccount ? paymentHistoryByAccount[selectedAccount.id] ?? [] : [];
  const selectedRetryLog = selectedAccount ? retryLogByAccount[selectedAccount.id] ?? [] : [];
  const selectedExportRuns = selectedAccount
    ? exportRuns.filter((run) => run.affectedAccountIds.includes(selectedAccount.id))
    : [];
  const exportQueueAccounts = accounts.filter((account) => account.quickbooksState !== "synced").sort(sortAccounts);
  const pendingExportRuns = exportRuns.filter((run) => run.state !== "synced");

  function resetFilters(nextView?: BillingViewId) {
    setQuery("");
    setStatusFilter("");
    setSyncFilter("");
    if (nextView) setActiveView(nextView);
  }

  function applyPreset(nextView: BillingViewId, nextStatus = "", nextSync = "") {
    setActiveView(nextView);
    setStatusFilter(nextStatus);
    setSyncFilter(nextSync);
    setQuery("");
  }

  function handleMarkReviewed(accountId: string) {
    const nextReviewedIds = reviewedIds.includes(accountId)
      ? reviewedIds
      : [...reviewedIds, accountId];

    const currentIndex = visibleAccounts.findIndex((account) => account.id === accountId);
    const orderedCandidates = [
      ...visibleAccounts.slice(currentIndex + 1),
      ...visibleAccounts.slice(0, currentIndex),
    ];

    const nextVisibleInQueue = accounts
      .filter((account) => {
        const member = getMemberById(account.memberId);
        const searchText = [
          member?.name,
          member?.email,
          account.planLabel,
          account.statusLabel,
          account.summary,
          account.nextAction,
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();

        const matchesSearch = !query.trim() || searchText.includes(query.trim().toLowerCase());
        const matchesStatus = !statusFilter || account.status === statusFilter;
        const matchesSync = !syncFilter || account.quickbooksState === syncFilter;

        return matchesView(account, activeView, nextReviewedIds) && matchesSearch && matchesStatus && matchesSync;
      })
      .sort(sortAccounts)
      .find((account) => account.id !== accountId);

    const nextAccount =
      activeView === "action-queue"
        ? nextVisibleInQueue
        : orderedCandidates.find((account) => account.id !== accountId) ?? null;

    setReviewedIds(nextReviewedIds);
    setSelectedId(nextAccount?.id ?? "");
  }

  function prependPaymentHistory(accountId: string, entry: PaymentHistoryEntry) {
    setPaymentHistoryByAccount((current) => ({
      ...current,
      [accountId]: [entry, ...(current[accountId] ?? [])],
    }));
  }

  function prependRetryLog(accountId: string, entry: RetryLogEntry) {
    setRetryLogByAccount((current) => ({
      ...current,
      [accountId]: [entry, ...(current[accountId] ?? [])],
    }));
  }

  function markQuickbooksSynced(accountId: string) {
    setAccounts((current) =>
      current.map((account) =>
        account.id === accountId
          ? {
              ...account,
              quickbooksState: "synced",
              quickbooksLabel: "Synced",
              quickbooksVariant: "success",
            }
          : account,
      ),
    );
    setExportRuns((current) => [
      createExportRun(
        "Manual QuickBooks sync",
        "Katie cleared the account and pushed it into the synced batch.",
        "synced",
        [accountId],
      ),
      ...current,
    ]);
  }

  function handleRunRetry(accountId: string) {
    const account = accounts.find((item) => item.id === accountId);
    if (!account) return;

    if (account.statusLabel === "Payment failed") {
      prependRetryLog(accountId, {
        id: `retry-${Date.now()}`,
        date: TODAY_LABEL,
        attemptLabel: "Manual retry run",
        detail: "Katie triggered a same-day retry after confirming the member updated the card.",
        outcome: "success",
        outcomeLabel: "Success",
        outcomeVariant: "success",
      });
      prependPaymentHistory(accountId, {
        id: `payment-${Date.now()}`,
        date: TODAY_LABEL,
        title: "Recovered payment collected",
        detail: "Manual retry succeeded and the member is back in good standing.",
        amount: account.amount,
        state: "paid",
        stateLabel: "Paid",
        stateVariant: "success",
      });
      setAccounts((current) =>
        current.map((item) =>
          item.id === accountId
            ? {
                ...item,
                ...statusFromChargeDate("May 8, 2026"),
                nextCharge: "May 8, 2026",
                lastCharge: TODAY_LABEL,
                quickbooksState: "pending",
                quickbooksLabel: "Pending export",
                quickbooksVariant: "warning",
                owner: "Stripe",
                actionRequired: false,
                summary: "Manual retry recovered the failed renewal, so the account is healthy again.",
                nextAction: "Push the recovered payment through the next QuickBooks export.",
                note: "Katie confirmed the updated card before retrying, so coaches do not need to follow up here.",
                timeline: [
                  { date: TODAY_LABEL, text: "Manual retry succeeded and the renewal was recovered." },
                  ...item.timeline,
                ],
              }
            : item,
        ),
      );
      setReviewedIds((current) => current.filter((id) => id !== accountId));
      setExportRuns((current) => [
        createExportRun(
          "Recovered payment queue",
          "A recovered renewal is waiting for the next accounting export.",
          "pending",
          [accountId],
        ),
        ...current,
      ]);
      return;
    }

    prependRetryLog(accountId, {
      id: `retry-${Date.now()}`,
      date: TODAY_LABEL,
      attemptLabel: "Manual retry blocked",
      detail: "Retry skipped because the account still needs a fresh payment method.",
      outcome: "blocked",
      outcomeLabel: "Blocked",
      outcomeVariant: "warning",
    });
    setAccounts((current) =>
      current.map((item) =>
        item.id === accountId
          ? {
              ...item,
              timeline: [
                { date: TODAY_LABEL, text: "Manual retry was blocked until the payment method is updated." },
                ...item.timeline,
              ],
            }
          : item,
      ),
    );
  }

  function handleSubmitAction(type: BillingActionType, draft: BillingActionDraft) {
    const accountId = actionState?.accountId;
    if (!accountId) return;

    const account = accounts.find((item) => item.id === accountId);
    if (!account) return;

    const effectiveLabel = draft.effectiveDate ? formatDateLabelFromInput(draft.effectiveDate) : TODAY_LABEL;
    const followUpLabel = draft.followUpDate ? formatDateLabelFromInput(draft.followUpDate) : "";
    const resumeLabel = draft.resumeDate ? formatDateLabelFromInput(draft.resumeDate) : "";

    if (type === "hold") {
      setAccounts((current) =>
        current.map((item) =>
          item.id === accountId
            ? {
                ...item,
                status: "on-hold",
                statusLabel: daysUntilDate(resumeLabel, TODAY) !== null && (daysUntilDate(resumeLabel, TODAY) ?? 0) <= 14
                  ? "Hold ending soon"
                  : "On hold",
                statusVariant: "warning",
                nextCharge: resumeLabel || item.nextCharge,
                quickbooksState: "pending",
                quickbooksLabel: "Pending export",
                quickbooksVariant: "warning",
                owner: "Katie",
                actionRequired: true,
                summary: `Membership is on hold starting ${effectiveLabel} with billing paused until the return date is confirmed.`,
                nextAction: resumeLabel
                  ? `Confirm the member return before ${resumeLabel} and restart billing intentionally.`
                  : "Confirm a return date before billing resumes.",
                note: draft.reason.trim() || item.note,
                timeline: [
                  { date: TODAY_LABEL, text: `Membership placed on hold effective ${effectiveLabel}.` },
                  ...item.timeline,
                ],
              }
            : item,
        ),
      );
      prependPaymentHistory(accountId, {
        id: `payment-${Date.now()}`,
        date: TODAY_LABEL,
        title: "Billing paused",
        detail: resumeLabel
          ? `Hold entered from Billing. Planned return date: ${resumeLabel}.`
          : "Hold entered from Billing.",
        amount: 0,
        state: "scheduled",
        stateLabel: "Paused",
        stateVariant: "neutral",
      });
      setExportRuns((current) => [
        createExportRun(
          "Membership hold change",
          `A hold was created in Billing${followUpLabel ? ` with follow-up due ${followUpLabel}` : ""}.`,
          "pending",
          [accountId],
        ),
        ...current,
      ]);
    }

    if (type === "resume") {
      const nextCharge = resumeLabel || effectiveLabel;
      const nextStatus = statusFromChargeDate(nextCharge);

      setAccounts((current) =>
        current.map((item) =>
          item.id === accountId
            ? {
                ...item,
                ...nextStatus,
                cadenceLabel: "Monthly",
                nextCharge,
                quickbooksState: "pending",
                quickbooksLabel: "Pending export",
                quickbooksVariant: "warning",
                owner: "Katie",
                actionRequired: false,
                summary: `Membership was reactivated in Billing and recurring charges can resume on ${nextCharge}.`,
                nextAction: `Make sure the reactivation lands in the next QuickBooks export and the member gets the expected charge date.`,
                note: draft.reason.trim() || item.note,
                timeline: [
                  { date: TODAY_LABEL, text: `Membership reactivated with billing resuming on ${nextCharge}.` },
                  ...item.timeline,
                ],
              }
            : item,
        ),
      );
      prependPaymentHistory(accountId, {
        id: `payment-${Date.now()}`,
        date: TODAY_LABEL,
        title: "Membership resumed",
        detail: `Recurring billing is back on the calendar for ${nextCharge}.`,
        amount: account.amount,
        state: "scheduled",
        stateLabel: "Scheduled",
        stateVariant: "info",
      });
      setExportRuns((current) => [
        createExportRun(
          "Membership resume change",
          "Billing resume needs to flow to QuickBooks in the next manual review batch.",
          "pending",
          [accountId],
        ),
        ...current,
      ]);
    }

    if (type === "cancel") {
      setAccounts((current) =>
        current.map((item) =>
          item.id === accountId
            ? {
                ...item,
                status: "cancelled",
                statusLabel: "Cancelled",
                statusVariant: "neutral",
                cadenceLabel: "Cancelled",
                amount: 0,
                nextCharge: "—",
                quickbooksState: "pending",
                quickbooksLabel: "Pending export",
                quickbooksVariant: "warning",
                owner: "Katie",
                actionRequired: false,
                summary: `Membership was cancelled effective ${effectiveLabel} after a direct conversation.`,
                nextAction: "Push the cancellation to QuickBooks and leave a clean history trail for retention follow-up.",
                note: draft.reason.trim() || item.note,
                timeline: [
                  { date: TODAY_LABEL, text: `Membership cancelled effective ${effectiveLabel}.` },
                  ...item.timeline,
                ],
              }
            : item,
        ),
      );
      prependPaymentHistory(accountId, {
        id: `payment-${Date.now()}`,
        date: TODAY_LABEL,
        title: "Membership cancelled",
        detail: followUpLabel
          ? `Cancellation recorded. Follow-up reminder scheduled for ${followUpLabel}.`
          : "Cancellation recorded from Billing.",
        amount: 0,
        state: "refunded",
        stateLabel: "Cancelled",
        stateVariant: "neutral",
      });
      setExportRuns((current) => [
        createExportRun(
          "Membership cancellation change",
          "Cancellation is queued for accounting export and archive cleanup.",
          "pending",
          [accountId],
        ),
        ...current,
      ]);
      setReviewedIds((current) => current.filter((id) => id !== accountId));
    }

    setActionState(null);
  }

  const triggerCards: TriggerCard[] = [
    {
      id: "open-issues",
      title: "Open issues",
      value: String(openIssueCount),
      description: "Payment and hold issues",
      badgeLabel: "Act now",
      badgeVariant: openIssueCount > 0 ? "warning" : "success",
      focused: activeView === "action-queue" && !statusFilter && !syncFilter,
      onClick: () => applyPreset("action-queue"),
    },
    {
      id: "charges-this-week",
      title: "Charges this week",
      value: formatCadCurrency(chargesThisWeekRevenue),
      description: "Expected weekly revenue",
      badgeLabel: "This week",
      badgeVariant: "info",
      focused: activeView === "upcoming" && !statusFilter && !syncFilter,
      onClick: () => applyPreset("upcoming"),
    },
    {
      id: "hold-restarts",
      title: "Hold restarts",
      value: String(holdRestartCount),
      description: "Members needing reactivation",
      badgeLabel: "Retention",
      badgeVariant: holdRestartCount > 0 ? "neutral" : "success",
      focused: activeView === "action-queue" && statusFilter === "on-hold",
      onClick: () => applyPreset("action-queue", "on-hold"),
    },
    {
      id: "qb-review",
      title: "QB sync review",
      value: String(pendingSyncCount),
      description: "Exports needing review",
      badgeLabel: pendingSyncCount > 0 ? "Needs review" : "Healthy",
      badgeVariant: pendingSyncCount > 0 ? "warning" : "success",
      focused: activeView === "all-memberships" && syncFilter === "pending",
      onClick: () => applyPreset("all-memberships", "", "pending"),
    },
  ];

  return (
    <>
      <PageLayout
        variant="main-plus-rail"
        className="rssc-billing-layout"
        header={
          <PageHeader
            title="Billing"
            description="Recurring Stripe billing, failed-payment recovery, and QuickBooks visibility for Katie's daily finance queue."
          />
        }
        rail={
          <div className="rssc-billing-rail">
            {selectedAccount && selectedMember ? (
              <Card
                title={selectedMember.name}
                description={`${selectedAccount.planLabel} · ${selectedAccount.amount > 0 ? `${formatCadCurrency(selectedAccount.amount)} / mo` : selectedAccount.cadenceLabel}`}
              >
                <div className="rssc-billing-detail-stack">
                  <div className="rssc-billing-detail-badges">
                    <Badge variant={selectedAccount.statusVariant} size="sm">
                      {selectedAccount.statusLabel}
                    </Badge>
                    <Badge variant={selectedAccount.quickbooksVariant} size="sm">
                      {selectedAccount.quickbooksLabel}
                    </Badge>
                    {selectedReviewed ? (
                      <Badge variant="neutral" size="sm">
                        Reviewed
                      </Badge>
                    ) : null}
                  </div>

                  <div className="rssc-billing-member-meta">
                    <span>{selectedMember.email}</span>
                    <a href={`/admin/members/${selectedMember.id}`} className="rssc-billing-member-link">
                      Open member
                      <ArrowUpRight size={14} strokeWidth={1.75} />
                    </a>
                  </div>

                  {selectedMember.flags.length > 0 ? (
                    <div className="rssc-billing-flag-list">
                      {selectedMember.flags.map((flag) => (
                        <Badge key={flag} variant={FLAG_CONFIG[flag].variant} size="sm">
                          {FLAG_CONFIG[flag].label}
                        </Badge>
                      ))}
                    </div>
                  ) : null}

                  <div className="rssc-billing-detail-grid">
                    <div>
                      <span className="rssc-billing-detail-label">Next charge</span>
                      <span className="rssc-billing-detail-value">{selectedAccount.nextCharge}</span>
                    </div>
                    <div>
                      <span className="rssc-billing-detail-label">Last charge</span>
                      <span className="rssc-billing-detail-value">{selectedAccount.lastCharge}</span>
                    </div>
                    <div>
                      <span className="rssc-billing-detail-label">Owner</span>
                      <span className="rssc-billing-detail-value">{selectedAccount.owner}</span>
                    </div>
                    <div>
                      <span className="rssc-billing-detail-label">Stripe customer</span>
                      <span className="rssc-billing-detail-value">{selectedAccount.stripeCustomerId}</span>
                    </div>
                  </div>

                  <div className="rssc-billing-detail-section">
                    <span className="rssc-billing-detail-section-title">Membership actions</span>
                    <div className="rssc-billing-action-bar">
                      {selectedAccount.status === "on-hold" ? (
                        <Button variant="secondary" size="sm" onClick={() => setActionState({ type: "resume", accountId: selectedAccount.id })}>
                          Resume membership
                        </Button>
                      ) : selectedAccount.status !== "cancelled" ? (
                        <Button variant="secondary" size="sm" onClick={() => setActionState({ type: "hold", accountId: selectedAccount.id })}>
                          Put on hold
                        </Button>
                      ) : null}

                      {selectedAccount.status !== "cancelled" ? (
                        <Button variant="ghost" size="sm" onClick={() => setActionState({ type: "cancel", accountId: selectedAccount.id })}>
                          Cancel membership
                        </Button>
                      ) : null}

                      {selectedAccount.status === "attention" ? (
                        <Button variant="secondary" size="sm" onClick={() => handleRunRetry(selectedAccount.id)}>
                          Run retry now
                        </Button>
                      ) : null}

                      {selectedAccount.quickbooksState !== "synced" ? (
                        <Button variant="secondary" size="sm" onClick={() => markQuickbooksSynced(selectedAccount.id)}>
                          Mark QB synced
                        </Button>
                      ) : null}
                    </div>
                  </div>

                  <div className="rssc-billing-detail-section">
                    <span className="rssc-billing-detail-section-title">What's happening</span>
                    <p>{selectedAccount.summary}</p>
                  </div>

                  <div className="rssc-billing-detail-section">
                    <span className="rssc-billing-detail-section-title">Next step</span>
                    <p>{selectedAccount.nextAction}</p>
                  </div>

                  <div className="rssc-billing-detail-section">
                    <span className="rssc-billing-detail-section-title">Context for Katie</span>
                    <p>{selectedAccount.note}</p>
                  </div>

                  <div className="rssc-billing-detail-section">
                    <span className="rssc-billing-detail-section-title">Payment history</span>
                    <div className="rssc-billing-history-list">
                      {selectedPaymentHistory.length > 0 ? (
                        selectedPaymentHistory.map((entry) => (
                          <div key={entry.id} className="rssc-billing-history-item">
                            <div className="rssc-billing-history-item__top">
                              <span className="rssc-billing-history-item__title">{entry.title}</span>
                              <Badge variant={entry.stateVariant} size="sm">
                                {entry.stateLabel}
                              </Badge>
                            </div>
                            <span className="rssc-billing-history-item__meta">
                              {entry.date} · {entry.amount > 0 ? formatCadCurrency(entry.amount) : "No charge"}
                            </span>
                            <span className="rssc-billing-history-item__detail">{entry.detail}</span>
                          </div>
                        ))
                      ) : (
                        <span className="rssc-billing-empty-copy">No payment history seeded for this member yet.</span>
                      )}
                    </div>
                  </div>

                  <div className="rssc-billing-detail-section">
                    <span className="rssc-billing-detail-section-title">Retry log</span>
                    <div className="rssc-billing-history-list">
                      {selectedRetryLog.length > 0 ? (
                        selectedRetryLog.map((entry) => (
                          <div key={entry.id} className="rssc-billing-history-item">
                            <div className="rssc-billing-history-item__top">
                              <span className="rssc-billing-history-item__title">{entry.attemptLabel}</span>
                              <Badge variant={entry.outcomeVariant} size="sm">
                                {entry.outcomeLabel}
                              </Badge>
                            </div>
                            <span className="rssc-billing-history-item__meta">{entry.date}</span>
                            <span className="rssc-billing-history-item__detail">{entry.detail}</span>
                          </div>
                        ))
                      ) : (
                        <span className="rssc-billing-empty-copy">No retries have been logged for this account.</span>
                      )}
                    </div>
                  </div>

                  <div className="rssc-billing-detail-section">
                    <span className="rssc-billing-detail-section-title">Timeline</span>
                    <div className="rssc-billing-timeline">
                      {selectedAccount.timeline.map((entry) => (
                        <div key={`${selectedAccount.id}-${entry.date}-${entry.text}`} className="rssc-billing-timeline-item">
                          <span className="rssc-billing-timeline-item__dot" aria-hidden="true" />
                          <div className="rssc-billing-timeline-item__body">
                            <span className="rssc-billing-timeline-date">{entry.date}</span>
                            <span className="rssc-billing-timeline-text">{entry.text}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="rssc-billing-detail-section">
                    <span className="rssc-billing-detail-section-title">QuickBooks activity</span>
                    <div className="rssc-billing-history-list">
                      {selectedExportRuns.length > 0 ? (
                        selectedExportRuns.map((run) => (
                          <div key={run.id} className="rssc-billing-history-item">
                            <div className="rssc-billing-history-item__top">
                              <span className="rssc-billing-history-item__title">{run.batchLabel}</span>
                              <Badge variant={run.stateVariant} size="sm">
                                {run.stateLabel}
                              </Badge>
                            </div>
                            <span className="rssc-billing-history-item__meta">{run.date}</span>
                            <span className="rssc-billing-history-item__detail">{run.detail}</span>
                          </div>
                        ))
                      ) : (
                        <span className="rssc-billing-empty-copy">No QuickBooks export runs are linked to this account yet.</span>
                      )}
                    </div>
                  </div>

                  {selectedAccount.actionRequired && !selectedReviewed ? (
                    <Button
                      variant="primary"
                      size="md"
                      onClick={() => handleMarkReviewed(selectedAccount.id)}
                    >
                      Mark reviewed
                    </Button>
                  ) : null}
                </div>
              </Card>
            ) : (
              <Card title="Queue cleared" description="No billing items match the current filters.">
                <EmptyState
                  variant="section-empty"
                  title="Nothing waiting on Katie"
                  description="Clear filters or open another billing view to inspect routine memberships."
                  action={
                    <Button variant="secondary" size="md" onClick={() => resetFilters("all-memberships")}>
                      Show all memberships
                    </Button>
                  }
                />
              </Card>
            )}

          </div>
        }
      >
        <div className="rssc-billing-main">
          <div className="rssc-billing-section-label">Statistics</div>
          <div className="rssc-billing-summary-grid">
            <Card variant="stat" title="Needs action" value={String(openIssueCount)} description="Open billing items" />
            <Card variant="stat" title="Due next 7 days" value={formatCadCurrency(chargesThisWeekRevenue)} description={`${chargesThisWeek.length} renewals due`} />
            <Card variant="stat" title="Projected MRR" value={formatCadCurrency(projectedMrr)} description="Active recurring revenue" />
            <Card
              variant="stat"
              title="QuickBooks sync"
              value={pendingSyncCount > 0 ? String(pendingSyncCount) : "0"}
              description={pendingSyncCount > 0 ? "Pending exports" : "All synced"}
            />
          </div>

          <div className="rssc-billing-section-label">Action views</div>
          <div className="rssc-billing-trigger-grid">
            {triggerCards.map((card) => (
              <Card
                key={card.id}
                variant="interactive"
                className="rssc-billing-trigger-card"
                data-focused={card.focused || undefined}
                onClick={card.onClick}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    card.onClick();
                  }
                }}
              >
                <div className="rssc-billing-trigger-card__top">
                  <Badge variant={card.badgeVariant} size="sm">
                    {card.badgeLabel}
                  </Badge>
                </div>
                <span className="rssc-billing-trigger-card__title">{card.title}</span>
                <div className="rssc-billing-trigger-card__value">{card.value}</div>
                <div className="rssc-billing-trigger-card__description">{card.description}</div>
              </Card>
            ))}
          </div>

          <Card
            title="QuickBooks export queue"
            description="Accounts still waiting to sync after a payment exception or membership change."
          >
            {exportQueueAccounts.length > 0 ? (
              <div className="rssc-billing-export-list">
                {exportQueueAccounts.map((account) => {
                  const member = getMemberById(account.memberId);
                  return (
                    <div
                      key={account.id}
                      className="rssc-billing-export-row"
                      role="button"
                      tabIndex={0}
                      onClick={() => setSelectedId(account.id)}
                      onKeyDown={(event) => {
                        if (event.key === "Enter" || event.key === " ") {
                          event.preventDefault();
                          setSelectedId(account.id);
                        }
                      }}
                    >
                      <div className="rssc-billing-export-row__main">
                        <span className="rssc-billing-export-row__title">{member?.name ?? "Unknown member"}</span>
                        <span className="rssc-billing-export-row__meta">{account.quickbooksLabel} · {account.nextAction}</span>
                      </div>
                      <div className="rssc-billing-export-row__actions">
                        <Badge variant={account.quickbooksVariant} size="sm">
                          {account.quickbooksLabel}
                        </Badge>
                        <Button
                          variant="secondary"
                          size="sm"
                          onClick={(event) => {
                            event.stopPropagation();
                            markQuickbooksSynced(account.id);
                          }}
                        >
                          Mark synced
                        </Button>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <EmptyState
                variant="section-empty"
                title="QuickBooks queue is clear"
                description="All visible billing changes are already synced or waiting for a future batch."
              />
            )}

            {pendingExportRuns.length > 0 ? (
              <div className="rssc-billing-export-runs">
                {pendingExportRuns.slice(0, 3).map((run) => (
                  <div key={run.id} className="rssc-billing-export-run">
                    <div className="rssc-billing-export-run__top">
                      <span className="rssc-billing-export-run__title">{run.batchLabel}</span>
                      <Badge variant={run.stateVariant} size="sm">
                        {run.stateLabel}
                      </Badge>
                    </div>
                    <span className="rssc-billing-export-run__meta">{run.date}</span>
                    <span className="rssc-billing-export-run__detail">{run.detail}</span>
                  </div>
                ))}
              </div>
            ) : null}
          </Card>

          <section ref={workbenchRef} className="rssc-billing-list-shell">
            <div className="rssc-billing-list-toolbar">
              <div className="rssc-billing-list-toolbar__main">
                <div className="rssc-billing-list-heading">
                  <div className="rssc-billing-list-title">Billing workbench</div>
                  <div className="rssc-billing-list-description">
                    Task-first queue for failed payments, renewals, and export visibility.
                  </div>
                </div>
                <Tabs
                  className="rssc-billing-tabs"
                  items={[
                    { id: "action-queue", label: BILLING_VIEW_LABELS["action-queue"] },
                    { id: "upcoming", label: BILLING_VIEW_LABELS.upcoming },
                    { id: "all-memberships", label: BILLING_VIEW_LABELS["all-memberships"] },
                  ]}
                  value={activeView}
                  onValueChange={(value) => setActiveView(value as BillingViewId)}
                />
              </div>

              <div className="rssc-billing-list-toolbar__actions">
                <Input
                  variant="search"
                  inputSize="sm"
                  className="rssc-billing-search"
                  placeholder="Search member or plan"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  onClear={() => setQuery("")}
                />
                <Select
                  inputSize="sm"
                  placeholder="All billing states"
                  value={statusFilter}
                  onValueChange={(value) => setStatusFilter(value as string)}
                  options={STATUS_FILTER_OPTIONS.map((option) => ({ value: option.value, label: option.label }))}
                />
                <Select
                  inputSize="sm"
                  placeholder="All sync states"
                  value={syncFilter}
                  onValueChange={(value) => setSyncFilter(value as string)}
                  options={SYNC_FILTER_OPTIONS.map((option) => ({ value: option.value, label: option.label }))}
                />
                {(query || statusFilter || syncFilter) ? (
                  <Button variant="ghost" size="sm" onClick={() => resetFilters()}>
                    Clear filters
                  </Button>
                ) : null}
              </div>
            </div>

            <div className="rssc-billing-list-head">
              <span>Member</span>
              <span>Billing state</span>
              <span>Amount & timing</span>
              <span>Next step</span>
            </div>

            <div className="rssc-billing-list-body">
              {visibleAccounts.length === 0 ? (
                <EmptyState
                  variant="table-empty"
                  title="No billing accounts match this view"
                  description="Try clearing filters or switching between the queue, renewals, and the full membership list."
                  action={
                    <Button variant="secondary" size="md" onClick={() => resetFilters("all-memberships")}>
                      Reset view
                    </Button>
                  }
                />
              ) : (
                visibleAccounts.map((account) => {
                  const member = getMemberById(account.memberId);
                  const reviewed = reviewedIds.includes(account.id);
                  const daysUntil = daysUntilDate(account.nextCharge, TODAY);

                  return (
                    <button
                      key={account.id}
                      type="button"
                      className="rssc-billing-row"
                      data-selected={selectedId === account.id || undefined}
                      data-reviewed={reviewed || undefined}
                      onClick={() => setSelectedId(account.id)}
                    >
                      <div className="rssc-billing-row__member">
                        <span className="rssc-billing-row__member-name">{member?.name ?? "Unknown member"}</span>
                        <span className="rssc-billing-row__member-meta">
                          {account.planLabel}
                          {member?.email ? ` · ${member.email}` : ""}
                        </span>
                      </div>

                      <div className="rssc-billing-row__state">
                        <div className="rssc-billing-row__badges">
                          <Badge variant={account.statusVariant} size="sm">
                            {account.statusLabel}
                          </Badge>
                          <Badge variant={account.quickbooksVariant} size="sm">
                            {account.quickbooksLabel}
                          </Badge>
                          {reviewed ? (
                            <Badge variant="neutral" size="sm">
                              Reviewed
                            </Badge>
                          ) : null}
                        </div>
                        <span className="rssc-billing-row__state-copy">{account.summary}</span>
                      </div>

                      <div className="rssc-billing-row__amount">
                        <span className="rssc-billing-row__amount-value">
                          {account.amount > 0 ? formatCadCurrency(account.amount) : "—"}
                        </span>
                        <span className="rssc-billing-row__amount-meta">
                          {account.cadenceLabel}
                          {daysUntil !== null && daysUntil >= 0 ? ` · ${daysUntil} day${daysUntil === 1 ? "" : "s"} out` : ""}
                        </span>
                        <span className="rssc-billing-row__amount-subtle">
                          Next charge: {account.nextCharge}
                        </span>
                      </div>

                      <div className="rssc-billing-row__action">
                        <span className="rssc-billing-row__action-title">{account.nextAction}</span>
                        <span className="rssc-billing-row__action-meta">Owner: {account.owner}</span>
                      </div>
                    </button>
                  );
                })
              )}
            </div>

            <div className="rssc-billing-list-footer">
              <span>
                {visibleAccounts.length} account{visibleAccounts.length === 1 ? "" : "s"} in view
              </span>
              {reviewedIds.length > 0 ? (
                <button
                  type="button"
                  className="rssc-billing-reviewed-reset"
                  onClick={() => setReviewedIds([])}
                >
                  <CheckCheck size={14} strokeWidth={1.75} />
                  Reset reviewed
                </button>
              ) : null}
            </div>
          </section>
        </div>
      </PageLayout>

      <BillingActionModal
        account={actionState ? accounts.find((account) => account.id === actionState.accountId) ?? null : null}
        onClose={() => setActionState(null)}
        onSubmit={handleSubmitAction}
        open={Boolean(actionState)}
        type={actionState?.type ?? null}
      />
    </>
  );
}

function BillingActionModal({
  account,
  onClose,
  onSubmit,
  open,
  type,
}: {
  account: BillingAccount | null;
  onClose: () => void;
  onSubmit: (type: BillingActionType, draft: BillingActionDraft) => void;
  open: boolean;
  type: BillingActionType | null;
}) {
  const [draft, setDraft] = React.useState<BillingActionDraft>({
    effectiveDate: formatDateInput(TODAY),
    followUpDate: "",
    resumeDate: "",
    reason: "",
  });

  React.useEffect(() => {
    if (!open || !type || !account) return;
    setDraft(defaultDraftForAction(type, account));
  }, [account, open, type]);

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

  if (!open || !type || !account) return null;

  const modalCopy = {
    hold: {
      title: "Put membership on hold",
      intro: "Use Billing when the payment state should change right now and Katie already has context from the member conversation.",
      submit: "Save hold",
    },
    resume: {
      title: "Resume membership",
      intro: "Bring the member back into recurring billing with a clear next charge date and a clean accounting trail.",
      submit: "Resume membership",
    },
    cancel: {
      title: "Cancel membership",
      intro: "There is no self-serve cancel. This records the outcome of the conversation Katie already had with the member.",
      submit: "Confirm cancellation",
    },
  }[type];

  const showResumeDate = type === "hold" || type === "resume";

  return (
    <div
      className="rssc-modal-overlay"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      role="presentation"
    >
      <div
        aria-labelledby="billing-action-title"
        aria-modal="true"
        className="rssc-modal-dialog rssc-billing-modal"
        role="dialog"
      >
        <div className="rssc-modal-header">
          <span className="rssc-modal-title" id="billing-action-title">
            {modalCopy.title}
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
          <p className="rssc-modal-intro">{modalCopy.intro}</p>

          <div className="rssc-billing-modal-summary">
            <div>
              <span className="rssc-modal-section-label">Account</span>
              <div className="rssc-billing-modal-summary__value">{account.planLabel}</div>
              <div className="rssc-billing-modal-summary__meta">
                {account.amount > 0 ? `${formatCadCurrency(account.amount)} / mo` : account.cadenceLabel}
              </div>
            </div>
            <div>
              <span className="rssc-modal-section-label">Current next charge</span>
              <div className="rssc-billing-modal-summary__value">{account.nextCharge}</div>
              <div className="rssc-billing-modal-summary__meta">{account.statusLabel}</div>
            </div>
          </div>

          <div className="rssc-modal-row">
            <Input
              label={type === "resume" ? "Restart date" : type === "cancel" ? "Effective date" : "Hold start"}
              type="date"
              inputSize="md"
              value={draft.effectiveDate}
              onChange={(event) => setDraft((current) => ({ ...current, effectiveDate: event.target.value }))}
            />
            <Input
              label="Follow-up date"
              type="date"
              inputSize="md"
              value={draft.followUpDate}
              onChange={(event) => setDraft((current) => ({ ...current, followUpDate: event.target.value }))}
            />
          </div>

          {showResumeDate ? (
            <Input
              label={type === "hold" ? "Planned return date" : "Next charge date"}
              type="date"
              inputSize="md"
              value={draft.resumeDate}
              onChange={(event) => setDraft((current) => ({ ...current, resumeDate: event.target.value }))}
            />
          ) : null}

          <Textarea
            label={type === "cancel" ? "Reason and conversation notes" : "Context for Katie"}
            fullWidth
            textareaSize="lg"
            variant="resizable"
            value={draft.reason}
            onChange={(event) => setDraft((current) => ({ ...current, reason: event.target.value }))}
            placeholder={
              type === "cancel"
                ? "Capture the reason, what Katie learned, and when to follow up."
                : "Capture why billing is changing and anything the next staff touchpoint should know."
            }
          />
        </div>

        <div className="rssc-modal-footer">
          <Button variant="secondary" size="md" onClick={onClose}>
            Back
          </Button>
          <Button
            variant={type === "cancel" ? "primary" : "primary"}
            size="md"
            onClick={() => onSubmit(type, draft)}
          >
            {modalCopy.submit}
          </Button>
        </div>
      </div>
    </div>
  );
}
