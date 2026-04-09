"use client";

import * as React from "react";
import { X } from "lucide-react";

import { Button } from "@/design-system/components/Button";
import { Input } from "@/design-system/components/Input";
import { Select } from "@/design-system/components/Select";
import { Textarea } from "@/design-system/components/Textarea";

import "./modal.css";

type Props = {
  onClose: () => void;
  open: boolean;
};

const EMPTY_FORM = {
  firstName:  "",
  lastName:   "",
  email:      "",
  phone:      "",
  type:       "",
  startDate:  "",
  notes:      "",
};

export function AddMemberModal({ onClose, open }: Props) {
  const [form, setForm]       = React.useState(EMPTY_FORM);
  const [loading, setLoading] = React.useState(false);

  // Close on Escape
  React.useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  // Lock body scroll while open
  React.useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  function set(field: keyof typeof EMPTY_FORM) {
    return (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((prev) => ({ ...prev, [field]: e.target.value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    // Simulate save — replace with real API call
    setTimeout(() => {
      setLoading(false);
      setForm(EMPTY_FORM);
      onClose();
    }, 800);
  }

  function handleClose() {
    setForm(EMPTY_FORM);
    onClose();
  }

  if (!open) return null;

  return (
    <div
      className="rssc-modal-overlay"
      onClick={(e) => { if (e.target === e.currentTarget) handleClose(); }}
      role="presentation"
    >
      <div
        className="rssc-modal-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="add-member-title"
      >
        {/* Header */}
        <div className="rssc-modal-header">
          <span className="rssc-modal-title" id="add-member-title">
            Add member
          </span>
          <button
            className="rssc-modal-close"
            aria-label="Close"
            onClick={handleClose}
            type="button"
          >
            <X size={16} strokeWidth={1.75} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} noValidate>
          <div className="rssc-modal-body">
            {/* Name row */}
            <div className="rssc-modal-row">
              <Input
                label="First name"
                inputSize="md"
                fullWidth
                value={form.firstName}
                onChange={set("firstName")}
                placeholder="Jordan"
                autoComplete="given-name"
                required
              />
              <Input
                label="Last name"
                inputSize="md"
                fullWidth
                value={form.lastName}
                onChange={set("lastName")}
                placeholder="Mitchell"
                autoComplete="family-name"
                required
              />
            </div>

            {/* Email */}
            <Input
              label="Email"
              type="email"
              inputSize="md"
              fullWidth
              value={form.email}
              onChange={set("email")}
              placeholder="jordan@email.com"
              autoComplete="email"
              required
            />

            {/* Phone */}
            <Input
              label="Phone"
              type="tel"
              inputSize="md"
              fullWidth
              value={form.phone}
              onChange={set("phone")}
              placeholder="+1 555 000 0000"
              autoComplete="tel"
              helperText="Optional"
            />

            {/* Membership type + Start date */}
            <div className="rssc-modal-row">
              <Select
                label="Membership type"
                inputSize="md"
                fullWidth
                placeholder="Select type"
                value={form.type}
                onValueChange={(v) => setForm((prev) => ({ ...prev, type: v as string }))}
                options={[
                  { value: "regular",  label: "Regular"  },
                  { value: "senior",   label: "Senior"   },
                  { value: "student",  label: "Student"  },
                  { value: "open-gym", label: "Open gym" },
                ]}
              />
              <Input
                label="Start date"
                type="date"
                inputSize="md"
                fullWidth
                value={form.startDate}
                onChange={set("startDate")}
              />
            </div>

            {/* Notes */}
            <Textarea
              label="Notes"
              fullWidth
              value={form.notes}
              onChange={set("notes")}
              placeholder="Any relevant context for Katie and coaches…"
              helperText="Optional — visible to admin and coaches only"
            />
          </div>

          {/* Footer */}
          <div className="rssc-modal-footer">
            <Button
              variant="secondary"
              size="md"
              type="button"
              onClick={handleClose}
              disabled={loading}
            >
              Cancel
            </Button>
            <Button
              variant="primary"
              size="md"
              type="submit"
              loading={loading}
            >
              Add member
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
