"use client";

import * as React from "react";
import { X } from "lucide-react";

import { Button } from "@/design-system/components/Button";
import { Input } from "@/design-system/components/Input";
import { Select } from "@/design-system/components/Select";

import type { MemberDetail } from "../data";
import "../modal.css";

type Props = {
  member: MemberDetail;
  onClose: () => void;
  open: boolean;
};

const HOLD_REASON_OPTIONS = [
  { value: "travel", label: "Travel" },
  { value: "injury", label: "Injury" },
  { value: "medical", label: "Medical" },
  { value: "financial", label: "Financial" },
  { value: "other", label: "Other" },
] as const;

const EMPTY_FORM = {
  reason: "",
  returnDate: "",
  followUpDate: "",
};

export function PutOnHoldModal({ member, onClose, open }: Props) {
  const [form, setForm] = React.useState(EMPTY_FORM);
  const [loading, setLoading] = React.useState(false);
  const canSubmit = Boolean(form.reason && form.returnDate && form.followUpDate);

  React.useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  React.useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  React.useEffect(() => {
    if (!open) return;
    setForm(EMPTY_FORM);
    setLoading(false);
  }, [open, member.id]);

  function set(field: keyof typeof EMPTY_FORM) {
    return (event: React.ChangeEvent<HTMLInputElement>) =>
      setForm((prev) => ({ ...prev, [field]: event.target.value }));
  }

  function handleClose() {
    setForm(EMPTY_FORM);
    setLoading(false);
    onClose();
  }

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      handleClose();
    }, 700);
  }

  if (!open) return null;

  return (
    <div
      className="rssc-modal-overlay"
      onClick={(event) => { if (event.target === event.currentTarget) handleClose(); }}
      role="presentation"
    >
      <div
        className="rssc-modal-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="put-on-hold-title"
      >
        <div className="rssc-modal-header">
          <span className="rssc-modal-title" id="put-on-hold-title">
            Put on hold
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

        <form onSubmit={handleSubmit} noValidate>
          <div className="rssc-modal-body">
            <p className="rssc-modal-intro">
              Pause membership access for {member.name} and capture the hold details the team
              needs for follow-up.
            </p>

            <Select
              label="Reason"
              inputSize="md"
              fullWidth
              placeholder="Select reason"
              value={form.reason}
              onValueChange={(value) =>
                setForm((prev) => ({ ...prev, reason: value as string }))
              }
              options={HOLD_REASON_OPTIONS.map((option) => ({
                value: option.value,
                label: option.label,
              }))}
              helperText="Required for structured hold tracking"
            />

            <div className="rssc-modal-row">
              <Input
                label="Return date"
                type="date"
                inputSize="md"
                fullWidth
                value={form.returnDate}
                onChange={set("returnDate")}
                helperText="Expected return to training"
                required
              />
              <Input
                label="Follow-up date"
                type="date"
                inputSize="md"
                fullWidth
                value={form.followUpDate}
                onChange={set("followUpDate")}
                helperText="Required by MVP hold workflow"
                required
              />
            </div>
          </div>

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
              disabled={!canSubmit}
            >
              Put member on hold
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
