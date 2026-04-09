"use client";

import * as React from "react";
import { X } from "lucide-react";

import { Button } from "@/design-system/components/Button";
import { Input } from "@/design-system/components/Input";
import { Select } from "@/design-system/components/Select";
import { Textarea } from "@/design-system/components/Textarea";

import type { MemberDetail } from "../data";
import "../modal.css";

type Props = {
  member: MemberDetail;
  onClose: () => void;
  onConfirm: () => void;
  open: boolean;
};

const CANCEL_REASON_OPTIONS = [
  { value: "moving",    label: "Moving away"         },
  { value: "financial", label: "Financial"            },
  { value: "injury",    label: "Injury / health"      },
  { value: "life",      label: "Life change"          },
  { value: "pause",     label: "Taking a break"       },
  { value: "unhappy",   label: "Dissatisfied"         },
  { value: "other",     label: "Other"                },
] as const;

// Default follow-up: 60 days from today
function defaultFollowUp(): string {
  const d = new Date();
  d.setDate(d.getDate() + 60);
  return d.toISOString().split("T")[0];
}

export function CancelMembershipModal({ member, onClose, onConfirm, open }: Props) {
  const [reason,      setReason]      = React.useState("");
  const [followUpDate, setFollowUpDate] = React.useState(defaultFollowUp);
  const [note,        setNote]        = React.useState("");
  const [loading,     setLoading]     = React.useState(false);

  const canSubmit = Boolean(reason && followUpDate);

  React.useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) { if (e.key === "Escape") onClose(); }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  React.useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  React.useEffect(() => {
    if (open) {
      setReason("");
      setFollowUpDate(defaultFollowUp());
      setNote("");
      setLoading(false);
    }
  }, [open]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onConfirm();
      onClose();
    }, 700);
  }

  if (!open) return null;

  return (
    <div
      className="rssc-modal-overlay"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
      role="presentation"
    >
      <div
        className="rssc-modal-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cancel-membership-title"
      >
        <div className="rssc-modal-header">
          <span className="rssc-modal-title" id="cancel-membership-title">
            Cancel membership
          </span>
          <button className="rssc-modal-close" aria-label="Close" onClick={onClose} type="button">
            <X size={16} strokeWidth={1.75} />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div className="rssc-modal-body">
            <p className="rssc-modal-intro">
              You're cancelling <strong>{member.name}</strong>'s membership. This removes billing
              access and sets a follow-up flag for re-engagement outreach.
            </p>

            <Select
              label="Cancellation reason"
              inputSize="md"
              fullWidth
              placeholder="Select reason"
              value={reason}
              onValueChange={(v) => setReason(v as string)}
              options={CANCEL_REASON_OPTIONS.map((o) => ({ value: o.value, label: o.label }))}
              helperText="Required — captured for reporting and AI outreach"
            />

            <Input
              label="Re-engagement follow-up date"
              type="date"
              inputSize="md"
              fullWidth
              value={followUpDate}
              onChange={(e) => setFollowUpDate(e.target.value)}
              helperText="Default 60 days — system will flag this member for outreach"
              required
            />

            <Textarea
              label="Internal note"
              fullWidth
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Any context from the conversation with the member…"
              helperText="Optional — visible to admins only"
              rows={3}
            />
          </div>

          <div className="rssc-modal-footer">
            <Button variant="secondary" size="md" type="button" onClick={onClose} disabled={loading}>
              Keep member
            </Button>
            <Button
              variant="primary"
              size="md"
              type="submit"
              loading={loading}
              disabled={!canSubmit}
              style={{ background: "#DC2626" }}
            >
              Cancel membership
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
