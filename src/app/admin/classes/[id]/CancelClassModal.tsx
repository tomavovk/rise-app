"use client";

import * as React from "react";
import { X } from "lucide-react";

import { Button } from "@/design-system/components/Button";
import type { GymClass } from "../data";
import "../../members/modal.css";

type Props = {
  cls: GymClass;
  open: boolean;
  onConfirm: () => void;
  onClose: () => void;
};

export function CancelClassModal({ cls, open, onConfirm, onClose }: Props) {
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

  if (!open) return null;

  return (
    <div
      className="rssc-modal-overlay"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
      role="presentation"
    >
      <div
        className="rssc-modal-dialog rssc-cancel-class-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cancel-class-title"
      >
        <div className="rssc-modal-header">
          <span className="rssc-modal-title" id="cancel-class-title">Cancel class</span>
          <button className="rssc-modal-close" aria-label="Close" onClick={onClose} type="button">
            <X size={16} strokeWidth={1.75} />
          </button>
        </div>

        <div className="rssc-modal-body">
          <p className="rssc-modal-intro">
            Are you sure you want to cancel{" "}
            <strong>{cls.name}</strong> on{" "}
            <strong>{cls.date} at {cls.time}</strong>?
          </p>
          {cls.booked > 0 && (
            <p className="rssc-modal-intro">
              {cls.booked} booked member{cls.booked !== 1 ? "s" : ""} will be notified.
            </p>
          )}
        </div>

        <div className="rssc-modal-footer">
          <Button variant="secondary" size="md" type="button" onClick={onClose}>
            Go back
          </Button>
          <button type="button" className="rssc-modal-btn-danger" onClick={onConfirm}>
            Cancel class
          </button>
        </div>
      </div>
    </div>
  );
}
