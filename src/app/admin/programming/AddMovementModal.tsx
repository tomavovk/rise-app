"use client";

import * as React from "react";
import { X } from "lucide-react";

import { Button } from "@/design-system/components/Button";
import { Input } from "@/design-system/components/Input";
import { Select } from "@/design-system/components/Select";

import { CATEGORY_LABEL, type Movement, type MovementCategory } from "./data";
import "../members/modal.css";

type Props = {
  movement: Movement | null;
  onClose: () => void;
  onSave: (movement: Movement) => void;
  open: boolean;
};

const EMPTY: { name: string; category: MovementCategory | "" } = { name: "", category: "" };

export function AddMovementModal({ movement, onClose, onSave, open }: Props) {
  const [form,    setForm]    = React.useState(EMPTY);
  const [loading, setLoading] = React.useState(false);

  React.useEffect(() => {
    setForm(movement ? { name: movement.name, category: movement.category } : EMPTY);
  }, [movement, open]);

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

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name.trim() || !form.category) return;
    setLoading(true);
    setTimeout(() => {
      const saved: Movement = {
        id: movement?.id ?? `m-${Date.now()}`,
        name: form.name.trim(),
        category: form.category as MovementCategory,
        usageCount: movement?.usageCount ?? 0,
        archived: false,
      };
      setLoading(false);
      onSave(saved);
      onClose();
    }, 400);
  }

  if (!open) return null;

  const isEditing = !!movement;
  const categoryOptions = (Object.keys(CATEGORY_LABEL) as MovementCategory[]).map((k) => ({
    value: k,
    label: CATEGORY_LABEL[k],
  }));
  const canSubmit = form.name.trim().length > 0 && form.category !== "";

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
        aria-labelledby="add-movement-title"
      >
        <div className="rssc-modal-header">
          <span className="rssc-modal-title" id="add-movement-title">
            {isEditing ? "Edit movement" : "Add movement"}
          </span>
          <button className="rssc-modal-close" aria-label="Close" onClick={onClose} type="button">
            <X size={16} strokeWidth={1.75} />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div className="rssc-modal-body">
            <Input
              label="Movement name"
              inputSize="md"
              fullWidth
              value={form.name}
              onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
              placeholder="e.g. Back Squat"
              required
              autoFocus
            />
            <Select
              label="Category"
              inputSize="md"
              fullWidth
              placeholder="Select category"
              value={form.category}
              onValueChange={(v) => setForm((p) => ({ ...p, category: v as MovementCategory }))}
              options={categoryOptions}
            />
          </div>
          <div className="rssc-modal-footer">
            <Button variant="secondary" size="md" type="button" onClick={onClose} disabled={loading}>
              Cancel
            </Button>
            <Button
              variant="primary"
              size="md"
              type="submit"
              loading={loading}
              disabled={!canSubmit}
            >
              {isEditing ? "Save changes" : "Add movement"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
