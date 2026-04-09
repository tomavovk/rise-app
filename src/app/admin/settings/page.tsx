"use client";

import * as React from "react";
import { AlertTriangle } from "lucide-react";

import { Badge } from "@/design-system/components/Badge";
import { Button } from "@/design-system/components/Button";
import { Card } from "@/design-system/components/Card";
import { Input } from "@/design-system/components/Input";
import { Select } from "@/design-system/components/Select";
import { Tabs } from "@/design-system/components/Tabs";
import { Textarea } from "@/design-system/components/Textarea";
import { Toggle } from "@/design-system/components/Toggle";
import { PageHeader, PageLayout } from "@/design-system/patterns/PageLayout";

import "../members/modal.css";
import "./settings.css";

type SettingsTabId =
  | "general"
  | "membership"
  | "flags"
  | "classes"
  | "billing"
  | "api";

type SettingsForm = {
  allowMobileBrowserAccess: boolean;
  allowSelfServeHolds: boolean;
  apiMode: string;
  atRiskTrigger: string;
  attendanceDropWindow: string;
  bookingWindow: string;
  coachAssignmentMode: string;
  coveredEntities: string;
  defaultClassCapacity: string;
  defaultFollowUpOffset: string;
  defaultHoldReasonRequired: string;
  exportFormats: string;
  financialKpiNote: string;
  gymName: string;
  keepPaymentHistory: boolean;
  location: string;
  memberAppUrl: string;
  memberSupportNote: string;
  newMemberThreshold: string;
  payrollExportCadence: string;
  postCancelOutreachInterval: string;
  processor: string;
  quickbooksSyncMode: string;
  retryCadence: string;
  showLeaderboardDefault: boolean;
  singleStepReserveCheckIn: boolean;
  stripeAutoFlagFailedPayments: boolean;
  supportEmail: string;
  supportPhone: string;
  syncSchedule: string;
  timezone: string;
  waitlistBehavior: string;
  webhookAttendanceMilestone: boolean;
  webhookCancellationRequest: boolean;
  webhookClassBooking: boolean;
  webhookEndpoint: string;
  webhookNewMember: boolean;
  webhookPaymentFailure: boolean;
};

type SaveState = "idle" | "saving" | "saved";

type PendingAction =
  | { type: "href"; href: string }
  | { type: "tab"; tab: SettingsTabId }
  | null;

const SETTINGS_TABS = [
  { id: "general", label: "General" },
  { id: "membership", label: "Membership" },
  { id: "flags", label: "Flags & Retention" },
  { id: "classes", label: "Classes" },
  { id: "billing", label: "Billing & Integrations" },
  { id: "api", label: "API & Data" },
] as const;

const INITIAL_FORM: SettingsForm = {
  allowMobileBrowserAccess: true,
  allowSelfServeHolds: true,
  apiMode: "Authenticated REST",
  atRiskTrigger: "Frequency declined significantly",
  attendanceDropWindow: "Last 14 days",
  bookingWindow: "7 days in advance",
  coachAssignmentMode: "required",
  coveredEntities:
    "Members, attendance, scores, billing, classes, coaches, workouts, programming blocks.",
  defaultClassCapacity: "12",
  defaultFollowUpOffset: "14 days",
  defaultHoldReasonRequired: "required",
  exportFormats: "CSV, JSON",
  financialKpiNote:
    "Chris still needs to confirm the KPI set that defines whether the gym is winning.",
  gymName: "Rise Stronger Strength & Conditioning",
  keepPaymentHistory: true,
  location: "Elmira, ON",
  memberAppUrl: "app.risestronger.ca",
  memberSupportNote:
    "Questions about billing, holds, or cancellations should go through Katie.",
  newMemberThreshold: "Fewer than 10 classes",
  payrollExportCadence: "Weekly",
  postCancelOutreachInterval: "60 days",
  processor: "Stripe",
  quickbooksSyncMode: "export",
  retryCadence: "3 retries over 7 days",
  showLeaderboardDefault: true,
  singleStepReserveCheckIn: true,
  stripeAutoFlagFailedPayments: true,
  supportEmail: "katie@risestronger.ca",
  supportPhone: "+1 519 555 0182",
  syncSchedule: "Daily at 6:00 PM",
  timezone: "America/Toronto",
  waitlistBehavior: "auto-notify",
  webhookAttendanceMilestone: true,
  webhookCancellationRequest: true,
  webhookClassBooking: true,
  webhookEndpoint: "https://automation.risestronger.ca/hooks/rssc",
  webhookNewMember: true,
  webhookPaymentFailure: true,
};

function cloneForm(form: SettingsForm): SettingsForm {
  return { ...form };
}

export default function AdminSettingsPage() {
  const [activeTab, setActiveTab] = React.useState<SettingsTabId>("general");
  const [form, setForm] = React.useState<SettingsForm>(INITIAL_FORM);
  const [savedSnapshot, setSavedSnapshot] = React.useState<SettingsForm>(() => cloneForm(INITIAL_FORM));
  const [saveState, setSaveState] = React.useState<SaveState>("idle");
  const [pendingAction, setPendingAction] = React.useState<PendingAction>(null);
  const [unsavedModalOpen, setUnsavedModalOpen] = React.useState(false);

  const formRef = React.useRef(form);
  const currentActionRef = React.useRef<number | null>(null);

  React.useEffect(() => {
    formRef.current = form;
  }, [form]);

  React.useEffect(() => {
    return () => {
      if (currentActionRef.current) {
        window.clearTimeout(currentActionRef.current);
      }
    };
  }, []);

  const hasUnsavedChanges = React.useMemo(
    () => JSON.stringify(form) !== JSON.stringify(savedSnapshot),
    [form, savedSnapshot],
  );

  React.useEffect(() => {
    if (!hasUnsavedChanges) return;

    function handleBeforeUnload(event: BeforeUnloadEvent) {
      event.preventDefault();
      event.returnValue = "";
    }

    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => window.removeEventListener("beforeunload", handleBeforeUnload);
  }, [hasUnsavedChanges]);

  React.useEffect(() => {
    if (!hasUnsavedChanges) return;

    function handleDocumentClick(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      const target = event.target as HTMLElement | null;
      const link = target?.closest("a[href]") as HTMLAnchorElement | null;
      if (!link || link.target === "_blank" || link.hasAttribute("download")) return;

      const nextUrl = new URL(link.href, window.location.href);
      if (nextUrl.href === window.location.href) return;

      event.preventDefault();
      setPendingAction({ type: "href", href: nextUrl.href });
      setUnsavedModalOpen(true);
    }

    document.addEventListener("click", handleDocumentClick, true);
    return () => document.removeEventListener("click", handleDocumentClick, true);
  }, [hasUnsavedChanges]);

  function updateForm<K extends keyof SettingsForm>(field: K, value: SettingsForm[K]) {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (saveState !== "idle") {
      setSaveState("idle");
    }
  }

  function completePendingAction(action: PendingAction) {
    if (!action) return;

    if (action.type === "tab") {
      setActiveTab(action.tab);
      return;
    }

    window.location.assign(action.href);
  }

  function runSave(nextAction?: PendingAction) {
    if (!hasUnsavedChanges && !nextAction) {
      return;
    }

    if (currentActionRef.current) {
      window.clearTimeout(currentActionRef.current);
    }

    setSaveState("saving");

    const snapshot = cloneForm(formRef.current);
    currentActionRef.current = window.setTimeout(() => {
      setSavedSnapshot(snapshot);
      setSaveState("saved");
      setUnsavedModalOpen(false);
      setPendingAction(null);

      if (nextAction) {
        completePendingAction(nextAction);
        return;
      }

      currentActionRef.current = window.setTimeout(() => {
        setSaveState("idle");
      }, 1600);
    }, 420);
  }

  function requestTabChange(nextTab: SettingsTabId) {
    if (nextTab === activeTab) return;

    if (hasUnsavedChanges) {
      setPendingAction({ type: "tab", tab: nextTab });
      setUnsavedModalOpen(true);
      return;
    }

    setActiveTab(nextTab);
  }

  function handleDiscardChanges() {
    const action = pendingAction;
    setForm(cloneForm(savedSnapshot));
    setSaveState("idle");
    setPendingAction(null);
    setUnsavedModalOpen(false);
    completePendingAction(action);
  }

  function handleStayHere() {
    setPendingAction(null);
    setUnsavedModalOpen(false);
  }

  return (
    <PageLayout
      header={
        <PageHeader
          title="Settings"
          description="System configuration for membership, classes, billing, and integrations."
          actions={
            <div className="rssc-settings-header-actions">
              {hasUnsavedChanges ? (
                <Badge variant="warning" size="sm">
                  Unsaved changes
                </Badge>
              ) : (
                <Badge variant="info" size="sm">
                  MVP config
                </Badge>
              )}
              <Button
                variant={hasUnsavedChanges ? "primary" : "secondary"}
                size="sm"
                onClick={() => runSave()}
                loading={saveState === "saving"}
                disabled={!hasUnsavedChanges && saveState !== "saving"}
              >
                {saveState === "saved" && !hasUnsavedChanges ? "Saved" : "Save changes"}
              </Button>
            </div>
          }
        />
      }
    >
      <div className="rssc-settings-page">
        <div className="rssc-settings-tabs-wrap">
          <Tabs
            items={SETTINGS_TABS.map((tab) => ({ id: tab.id, label: tab.label }))}
            value={activeTab}
            onValueChange={(value) => requestTabChange(value as SettingsTabId)}
            className="rssc-settings-tabs"
          />
        </div>

        <div className="rssc-settings-panel">
          {activeTab === "general" && (
            <GeneralSettings form={form} onChange={updateForm} />
          )}
          {activeTab === "membership" && (
            <MembershipSettings form={form} onChange={updateForm} />
          )}
          {activeTab === "flags" && (
            <FlagsSettings form={form} onChange={updateForm} />
          )}
          {activeTab === "classes" && (
            <ClassesSettings form={form} onChange={updateForm} />
          )}
          {activeTab === "billing" && (
            <BillingSettings form={form} onChange={updateForm} />
          )}
          {activeTab === "api" && (
            <ApiSettings form={form} onChange={updateForm} />
          )}
        </div>
      </div>

      <UnsavedChangesModal
        open={unsavedModalOpen}
        onClose={handleStayHere}
        onDiscard={handleDiscardChanges}
        onSave={() => runSave(pendingAction)}
        saving={saveState === "saving"}
      />
    </PageLayout>
  );
}

function GeneralSettings({
  form,
  onChange,
}: {
  form: SettingsForm;
  onChange: <K extends keyof SettingsForm>(field: K, value: SettingsForm[K]) => void;
}) {
  return (
    <div className="rssc-settings-section">
      <Card
        title="Gym profile"
        description="Core business details used across admin, member-facing, and billing surfaces."
      >
        <div className="rssc-settings-form-grid rssc-settings-form-grid--2">
          <Input
            label="Gym name"
            value={form.gymName}
            onChange={(event) => onChange("gymName", event.target.value)}
            fullWidth
          />
          <Input
            label="Timezone"
            value={form.timezone}
            onChange={(event) => onChange("timezone", event.target.value)}
            fullWidth
          />
          <Input
            label="Location"
            value={form.location}
            onChange={(event) => onChange("location", event.target.value)}
            fullWidth
          />
          <Input
            label="Support email"
            value={form.supportEmail}
            onChange={(event) => onChange("supportEmail", event.target.value)}
            fullWidth
          />
          <Input
            label="Support phone"
            value={form.supportPhone}
            onChange={(event) => onChange("supportPhone", event.target.value)}
            fullWidth
          />
          <Input
            label="Member web app URL"
            value={form.memberAppUrl}
            onChange={(event) => onChange("memberAppUrl", event.target.value)}
            fullWidth
          />
        </div>
      </Card>

      <Card
        title="Member-facing defaults"
        description="Quiet defaults that shape the member app without forcing daily staff work."
      >
        <div className="rssc-settings-stack">
          <Toggle
            checked={form.showLeaderboardDefault}
            onChange={(event) => onChange("showLeaderboardDefault", event.target.checked)}
            label="Show leaderboard by default"
            description="Members can still opt out individually on their profile."
          />
          <Toggle
            checked={form.allowMobileBrowserAccess}
            onChange={(event) => onChange("allowMobileBrowserAccess", event.target.checked)}
            label="Allow mobile browser access"
            description="Supports the MVP requirement for a mobile-responsive web app."
          />
          <Textarea
            label="Member support note"
            value={form.memberSupportNote}
            onChange={(event) => onChange("memberSupportNote", event.target.value)}
            fullWidth
          />
        </div>
      </Card>
    </div>
  );
}

function MembershipSettings({
  form,
  onChange,
}: {
  form: SettingsForm;
  onChange: <K extends keyof SettingsForm>(field: K, value: SettingsForm[K]) => void;
}) {
  return (
    <div className="rssc-settings-section">
      <Card
        title="Membership tiers"
        description="Pricing and defaults for the membership types named in the MVP."
      >
        <div className="rssc-settings-tier-list">
          {[
            { label: "Regular", price: "$130 / month", status: "Default" },
            { label: "Senior", price: "$100 / month", status: "Active" },
            { label: "Student", price: "$85 / month", status: "Active" },
            { label: "Open gym", price: "$60 / month", status: "Active" },
          ].map((tier) => (
            <div key={tier.label} className="rssc-settings-tier-row">
              <div className="rssc-settings-tier-copy">
                <span className="rssc-settings-tier-title">{tier.label}</span>
                <span className="rssc-settings-tier-meta">{tier.price}</span>
              </div>
              <Badge variant={tier.status === "Default" ? "info" : "neutral"} size="sm">
                {tier.status}
              </Badge>
            </div>
          ))}
        </div>
      </Card>

      <Card
        title="Hold & cancellation defaults"
        description="Structured rules for M-03 so staff can process holds and cancellations consistently."
      >
        <div className="rssc-settings-form-grid rssc-settings-form-grid--2">
          <Select
            label="Default hold reason required"
            value={form.defaultHoldReasonRequired}
            onValueChange={(value) => onChange("defaultHoldReasonRequired", value as string)}
            fullWidth
            options={[
              { value: "required", label: "Required" },
              { value: "optional", label: "Optional" },
            ]}
          />
          <Input
            label="Post-cancel outreach interval"
            value={form.postCancelOutreachInterval}
            onChange={(event) => onChange("postCancelOutreachInterval", event.target.value)}
            fullWidth
            helperText="Matches the example in the MVP doc"
          />
          <Input
            label="Default follow-up offset"
            value={form.defaultFollowUpOffset}
            onChange={(event) => onChange("defaultFollowUpOffset", event.target.value)}
            fullWidth
          />
          <Toggle
            checked={form.allowSelfServeHolds}
            onChange={(event) => onChange("allowSelfServeHolds", event.target.checked)}
            label="Allow self-serve holds"
            description="Still captures structured data and routes follow-up to staff."
          />
        </div>
      </Card>
    </div>
  );
}

function FlagsSettings({
  form,
  onChange,
}: {
  form: SettingsForm;
  onChange: <K extends keyof SettingsForm>(field: K, value: SettingsForm[K]) => void;
}) {
  return (
    <div className="rssc-settings-section">
      <Card
        title="Self-reported flags"
        description="Flags members can control on their own profile for coach visibility."
      >
        <div className="rssc-settings-chip-list">
          {["Pregnant", "Postpartum", "Injured", "High stress", "Menstrual cycle phase"].map((item) => (
            <Badge key={item} variant="neutral" size="sm">
              {item}
            </Badge>
          ))}
        </div>
      </Card>

      <Card
        title="System-generated retention rules"
        description="Operational thresholds for risk flags and outreach surfacing."
      >
        <div className="rssc-settings-form-grid rssc-settings-form-grid--2">
          <Input
            label="New member threshold"
            value={form.newMemberThreshold}
            onChange={(event) => onChange("newMemberThreshold", event.target.value)}
            fullWidth
          />
          <Input
            label="Attendance drop window"
            value={form.attendanceDropWindow}
            onChange={(event) => onChange("attendanceDropWindow", event.target.value)}
            fullWidth
          />
          <Input
            label="At-risk trigger"
            value={form.atRiskTrigger}
            onChange={(event) => onChange("atRiskTrigger", event.target.value)}
            fullWidth
          />
          <Toggle
            checked={form.stripeAutoFlagFailedPayments}
            onChange={(event) => onChange("stripeAutoFlagFailedPayments", event.target.checked)}
            label="Auto-flag failed payments"
            description="Surfaces billing issues for Katie without manual review."
          />
        </div>
      </Card>
    </div>
  );
}

function ClassesSettings({
  form,
  onChange,
}: {
  form: SettingsForm;
  onChange: <K extends keyof SettingsForm>(field: K, value: SettingsForm[K]) => void;
}) {
  return (
    <div className="rssc-settings-section">
      <Card
        title="Schedule defaults"
        description="Global class behavior before staff configure the day-to-day schedule."
      >
        <div className="rssc-settings-form-grid rssc-settings-form-grid--2">
          <Input
            label="Default class capacity"
            value={form.defaultClassCapacity}
            onChange={(event) => onChange("defaultClassCapacity", event.target.value)}
            fullWidth
          />
          <Input
            label="Booking window"
            value={form.bookingWindow}
            onChange={(event) => onChange("bookingWindow", event.target.value)}
            fullWidth
          />
          <Select
            label="Waitlist behavior"
            value={form.waitlistBehavior}
            onValueChange={(value) => onChange("waitlistBehavior", value as string)}
            fullWidth
            options={[
              { value: "auto-notify", label: "Auto-notify when a spot opens" },
              { value: "manual", label: "Manual waitlist review" },
            ]}
          />
          <Toggle
            checked={form.singleStepReserveCheckIn}
            onChange={(event) => onChange("singleStepReserveCheckIn", event.target.checked)}
            label="Single-step reserve + check-in"
            description="Keeps the member flow simpler than Wodify."
          />
        </div>
      </Card>

      <Card
        title="Coach assignment defaults"
        description="Baseline scheduling rules that support payroll and class ownership."
      >
        <div className="rssc-settings-form-grid rssc-settings-form-grid--2">
          <Select
            label="Coach assignment mode"
            value={form.coachAssignmentMode}
            onValueChange={(value) => onChange("coachAssignmentMode", value as string)}
            fullWidth
            options={[
              { value: "required", label: "Coach required on every class" },
              { value: "optional", label: "Allow unassigned class shells" },
            ]}
          />
          <Input
            label="Payroll export cadence"
            value={form.payrollExportCadence}
            onChange={(event) => onChange("payrollExportCadence", event.target.value)}
            fullWidth
          />
        </div>
      </Card>
    </div>
  );
}

function BillingSettings({
  form,
  onChange,
}: {
  form: SettingsForm;
  onChange: <K extends keyof SettingsForm>(field: K, value: SettingsForm[K]) => void;
}) {
  return (
    <div className="rssc-settings-section">
      <Card
        title="Stripe billing"
        description="Recurring membership billing and failed payment handling for the MVP."
      >
        <div className="rssc-settings-form-grid rssc-settings-form-grid--2">
          <Input
            label="Processor"
            value={form.processor}
            onChange={(event) => onChange("processor", event.target.value)}
            fullWidth
          />
          <Input
            label="Retry cadence"
            value={form.retryCadence}
            onChange={(event) => onChange("retryCadence", event.target.value)}
            fullWidth
          />
          <Toggle
            checked={form.stripeAutoFlagFailedPayments}
            onChange={(event) => onChange("stripeAutoFlagFailedPayments", event.target.checked)}
            label="Auto-flag failed payments"
            description="Required so issues surface for Katie without manual checks."
          />
          <Toggle
            checked={form.keepPaymentHistory}
            onChange={(event) => onChange("keepPaymentHistory", event.target.checked)}
            label="Keep payment history on member profile"
            description="Needed for member-level billing visibility."
          />
        </div>
      </Card>

      <Card
        title="QuickBooks integration"
        description="Financial sync can start export-based in MVP and move API-based later."
      >
        <div className="rssc-settings-form-grid rssc-settings-form-grid--2">
          <Select
            label="Sync mode"
            value={form.quickbooksSyncMode}
            onValueChange={(value) => onChange("quickbooksSyncMode", value as string)}
            fullWidth
            options={[
              { value: "export", label: "Export-based" },
              { value: "api", label: "Direct API sync" },
            ]}
          />
          <Input
            label="Sync schedule"
            value={form.syncSchedule}
            onChange={(event) => onChange("syncSchedule", event.target.value)}
            fullWidth
          />
          <Textarea
            label="Financial KPI note"
            value={form.financialKpiNote}
            onChange={(event) => onChange("financialKpiNote", event.target.value)}
            fullWidth
          />
        </div>
      </Card>
    </div>
  );
}

function ApiSettings({
  form,
  onChange,
}: {
  form: SettingsForm;
  onChange: <K extends keyof SettingsForm>(field: K, value: SettingsForm[K]) => void;
}) {
  return (
    <div className="rssc-settings-section">
      <Card
        title="API access"
        description="The MVP calls for full read/write API coverage across operational entities."
      >
        <div className="rssc-settings-form-grid rssc-settings-form-grid--2">
          <Input
            label="API mode"
            value={form.apiMode}
            onChange={(event) => onChange("apiMode", event.target.value)}
            fullWidth
          />
          <Input
            label="Export formats"
            value={form.exportFormats}
            onChange={(event) => onChange("exportFormats", event.target.value)}
            fullWidth
            helperText="Supports the 'we own the data' requirement."
          />
          <Textarea
            label="Covered entities"
            value={form.coveredEntities}
            onChange={(event) => onChange("coveredEntities", event.target.value)}
            fullWidth
          />
        </div>
      </Card>

      <Card
        title="Webhooks & event triggers"
        description="Outbound events that let Claude and future automations react in real time."
      >
        <div className="rssc-settings-stack">
          <Toggle
            checked={form.webhookNewMember}
            onChange={(event) => onChange("webhookNewMember", event.target.checked)}
            label="New member signup"
          />
          <Toggle
            checked={form.webhookCancellationRequest}
            onChange={(event) => onChange("webhookCancellationRequest", event.target.checked)}
            label="Cancellation request"
          />
          <Toggle
            checked={form.webhookPaymentFailure}
            onChange={(event) => onChange("webhookPaymentFailure", event.target.checked)}
            label="Payment failure"
          />
          <Toggle
            checked={form.webhookAttendanceMilestone}
            onChange={(event) => onChange("webhookAttendanceMilestone", event.target.checked)}
            label="Attendance milestone"
          />
          <Toggle
            checked={form.webhookClassBooking}
            onChange={(event) => onChange("webhookClassBooking", event.target.checked)}
            label="Class booking"
          />
          <Input
            label="Webhook endpoint"
            value={form.webhookEndpoint}
            onChange={(event) => onChange("webhookEndpoint", event.target.value)}
            fullWidth
          />
        </div>
      </Card>
    </div>
  );
}

function UnsavedChangesModal({
  onClose,
  onDiscard,
  onSave,
  open,
  saving,
}: {
  onClose: () => void;
  onDiscard: () => void;
  onSave: () => void;
  open: boolean;
  saving: boolean;
}) {
  React.useEffect(() => {
    if (!open) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape" && !saving) {
        onClose();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [onClose, open, saving]);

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
        if (event.target === event.currentTarget && !saving) {
          onClose();
        }
      }}
      role="presentation"
    >
      <div
        className="rssc-modal-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="settings-unsaved-title"
      >
        <div className="rssc-modal-header">
          <span className="rssc-modal-title" id="settings-unsaved-title">
            Unsaved changes
          </span>
        </div>
        <div className="rssc-modal-body">
          <div className="rssc-settings-unsaved-icon">
            <AlertTriangle size={16} strokeWidth={1.75} />
          </div>
          <p className="rssc-modal-intro">
            You have unsaved changes in Settings. Save them before leaving this screen, or
            discard them and continue.
          </p>
        </div>
        <div className="rssc-modal-footer">
          <Button variant="ghost" size="md" onClick={onClose} disabled={saving}>
            Stay here
          </Button>
          <Button variant="secondary" size="md" onClick={onDiscard} disabled={saving}>
            Discard
          </Button>
          <Button variant="primary" size="md" onClick={onSave} loading={saving}>
            Save and continue
          </Button>
        </div>
      </div>
    </div>
  );
}
