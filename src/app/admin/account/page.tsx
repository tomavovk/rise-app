"use client";

import * as React from "react";
import { ArrowLeft } from "lucide-react";

import { Button } from "@/design-system/components/Button";
import { Input } from "@/design-system/components/Input";
import { Select } from "@/design-system/components/Select";
import { Toggle } from "@/design-system/components/Toggle";
import { PageHeader, PageLayout } from "@/design-system/patterns/PageLayout";

import "../members/modal.css";
import "./account.css";

const EMPTY = {
  firstName: "Katie",
  lastName:  "Martin",
  email:     "katie@risestronger.ca",
  phone:     "+1 519 555 0142",
  role:      "gm",
  timezone:  "America/Toronto",
  currentPassword: "",
  newPassword:     "",
  confirmPassword: "",
  emailDigest:     true,
  flagAlerts:      true,
  billingAlerts:   true,
  classAlerts:     false,
};

export default function AccountPage() {
  const [form,    setForm]    = React.useState(EMPTY);
  const [saved,   setSaved]   = React.useState(false);
  const [loading, setLoading] = React.useState(false);

  function set(field: keyof typeof EMPTY) {
    return (e: React.ChangeEvent<HTMLInputElement>) => {
      setSaved(false);
      setForm((prev) => ({ ...prev, [field]: e.target.value }));
    };
  }

  function toggle(field: keyof typeof EMPTY) {
    return (e: React.ChangeEvent<HTMLInputElement>) => {
      setSaved(false);
      setForm((prev) => ({ ...prev, [field]: e.target.checked }));
    };
  }

  function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSaved(true);
    }, 600);
  }

  return (
    <PageLayout
      variant="centered-form"
      header={
        <>
          <a href="/admin" className="rssc-account-back">
            <ArrowLeft size={14} strokeWidth={1.75} />
            Back
          </a>
          <PageHeader
            title="Account"
            description="Your profile, password, and notification preferences."
          />
        </>
      }
    >
      <form onSubmit={handleSave} noValidate>

        {/* ── Profile ── */}
        <div className="rssc-account-section">
          <div className="rssc-account-section-header">
            <span className="rssc-account-section-title">Profile</span>
          </div>

          {/* Avatar */}
          <div className="rssc-account-avatar-row">
            <div className="rssc-account-avatar">
              {form.firstName[0]}{form.lastName[0]}
            </div>
            <div className="rssc-account-avatar-meta">
              <span className="rssc-account-avatar-name">{form.firstName} {form.lastName}</span>
              <span className="rssc-account-avatar-role">General Manager</span>
            </div>
          </div>

          <div className="rssc-modal-row">
            <Input
              label="First name"
              inputSize="md"
              fullWidth
              value={form.firstName}
              onChange={set("firstName")}
            />
            <Input
              label="Last name"
              inputSize="md"
              fullWidth
              value={form.lastName}
              onChange={set("lastName")}
            />
          </div>
          <Input
            label="Email"
            type="email"
            inputSize="md"
            fullWidth
            value={form.email}
            onChange={set("email")}
          />
          <Input
            label="Phone"
            type="tel"
            inputSize="md"
            fullWidth
            value={form.phone}
            onChange={set("phone")}
            helperText="Optional"
          />
          <Select
            label="Timezone"
            inputSize="md"
            fullWidth
            value={form.timezone}
            onValueChange={(v) => { setSaved(false); setForm((p) => ({ ...p, timezone: v as string })); }}
            options={[
              { value: "America/Toronto",    label: "Eastern Time (Toronto)"    },
              { value: "America/Winnipeg",   label: "Central Time (Winnipeg)"   },
              { value: "America/Edmonton",   label: "Mountain Time (Edmonton)"  },
              { value: "America/Vancouver",  label: "Pacific Time (Vancouver)"  },
            ]}
          />
        </div>

        {/* ── Password ── */}
        <div className="rssc-account-section">
          <div className="rssc-account-section-header">
            <span className="rssc-account-section-title">Password</span>
          </div>
          <Input
            label="Current password"
            type="password"
            inputSize="md"
            fullWidth
            value={form.currentPassword}
            onChange={set("currentPassword")}
            placeholder="••••••••"
          />
          <div className="rssc-modal-row">
            <Input
              label="New password"
              type="password"
              inputSize="md"
              fullWidth
              value={form.newPassword}
              onChange={set("newPassword")}
              placeholder="••••••••"
            />
            <Input
              label="Confirm password"
              type="password"
              inputSize="md"
              fullWidth
              value={form.confirmPassword}
              onChange={set("confirmPassword")}
              placeholder="••••••••"
            />
          </div>
        </div>

        {/* ── Notifications ── */}
        <div className="rssc-account-section">
          <div className="rssc-account-section-header">
            <span className="rssc-account-section-title">Notifications</span>
            <span className="rssc-account-section-desc">Choose what sends you an alert.</span>
          </div>
          <div className="rssc-account-toggles">
            <Toggle
              label="Daily digest"
              description="Morning summary of flags, holds, and billing issues"
              checked={form.emailDigest}
              onChange={toggle("emailDigest")}
            />
            <Toggle
              label="Member flags"
              description="New at-risk, payment failure, or hold alerts"
              checked={form.flagAlerts}
              onChange={toggle("flagAlerts")}
            />
            <Toggle
              label="Billing alerts"
              description="Failed payments and upcoming billing events"
              checked={form.billingAlerts}
              onChange={toggle("billingAlerts")}
            />
            <Toggle
              label="Class alerts"
              description="Classes at capacity or with waitlist activity"
              checked={form.classAlerts}
              onChange={toggle("classAlerts")}
            />
          </div>
        </div>

        {/* ── Footer ── */}
        <div className="rssc-account-footer">
          {saved && (
            <span className="rssc-account-saved">Changes saved</span>
          )}
          <Button variant="primary" size="md" type="submit" loading={loading}>
            Save changes
          </Button>
        </div>

      </form>
    </PageLayout>
  );
}
