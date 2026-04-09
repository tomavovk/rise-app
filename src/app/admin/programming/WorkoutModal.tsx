"use client";

import * as React from "react";
import { X } from "lucide-react";

import { Button } from "@/design-system/components/Button";
import { Select } from "@/design-system/components/Select";
import { Textarea } from "@/design-system/components/Textarea";
import { Toggle } from "@/design-system/components/Toggle";
import { Input } from "@/design-system/components/Input";

import { MOVEMENTS, type Workout } from "./data";
import "../members/modal.css";
import "./programming.css";

// ─── Helpers ───────────────────────────────────────────────────────────────────

const MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
const DOW_FULL = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

function formatDateTitle(dateKey: string): string {
  const [y, m, d] = dateKey.split("-").map(Number);
  const date = new Date(y, m - 1, d);
  return `${DOW_FULL[date.getDay()]}, ${MONTH_NAMES[m - 1]} ${d}`;
}

// ─── Component ─────────────────────────────────────────────────────────────────

type Props = {
  dateKey: string | null;
  onClose: () => void;
  onSave: (workout: Workout) => void;
  open: boolean;
  workout: Workout | null;
};

export function WorkoutModal({ dateKey, onClose, onSave, open, workout }: Props) {
  const [isRestDay,    setIsRestDay]    = React.useState(false);
  const [movementId,   setMovementId]   = React.useState("");
  const [prescription, setPrescription] = React.useState("");
  const [partANotes,   setPartANotes]   = React.useState("");
  const [partB,        setPartB]        = React.useState("");
  const [coachNotes,   setCoachNotes]   = React.useState("");
  const [loading,      setLoading]      = React.useState(false);

  // Populate from existing workout
  React.useEffect(() => {
    if (workout) {
      setIsRestDay(workout.isRestDay);
      setMovementId(workout.partA?.movementId ?? "");
      setPrescription(workout.partA?.prescription ?? "");
      setPartANotes(workout.partA?.notes ?? "");
      setPartB(workout.partB);
      setCoachNotes(workout.coachingNotes);
    } else {
      setIsRestDay(false);
      setMovementId("");
      setPrescription("");
      setPartANotes("");
      setPartB("");
      setCoachNotes("");
    }
  }, [workout, open]);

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
    if (!dateKey) return;
    setLoading(true);

    const selectedMovement = MOVEMENTS.find((m) => m.id === movementId);

    const saved: Workout = {
      id: workout?.id ?? `w-${dateKey}`,
      dateKey,
      blockId: workout?.blockId ?? "block-2",
      isRestDay,
      partA: (!isRestDay && movementId)
        ? { movementId, movementName: selectedMovement?.name ?? "", prescription, notes: partANotes }
        : null,
      partB: isRestDay ? "" : partB,
      coachingNotes: coachNotes,
    };

    setTimeout(() => {
      setLoading(false);
      onSave(saved);
      onClose();
    }, 500);
  }

  if (!open || !dateKey) return null;

  const movementOptions = MOVEMENTS
    .filter((m) => !m.archived)
    .map((m) => ({ value: m.id, label: m.name }));

  const isEditing = !!workout;

  return (
    <div
      className="rssc-modal-overlay"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
      role="presentation"
    >
      <div
        className="rssc-modal-dialog rssc-modal-dialog--wide"
        role="dialog"
        aria-modal="true"
        aria-labelledby="workout-modal-title"
      >
        {/* Header */}
        <div className="rssc-modal-header">
          <div className="rssc-workout-modal-heading">
            <span className="rssc-modal-title" id="workout-modal-title">
              {isEditing ? "Edit workout" : "Add workout"}
            </span>
            <span className="rssc-workout-modal-date">{formatDateTitle(dateKey)}</span>
          </div>
          <button className="rssc-modal-close" aria-label="Close" onClick={onClose} type="button">
            <X size={16} strokeWidth={1.75} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} noValidate>
          <div className="rssc-modal-body">

            {/* Rest day toggle */}
            <div className="rssc-workout-toggle-row">
              <Toggle
                checked={isRestDay}
                onChange={(e) => setIsRestDay(e.target.checked)}
                label="Rest day"
                description="No workout scheduled for this day"
              />
            </div>

            {!isRestDay && (
              <>
                {/* Part A — Strength */}
                <div className="rssc-workout-section">
                  <div className="rssc-workout-section-label">Part A — Strength</div>
                  <Select
                    label="Movement"
                    inputSize="md"
                    fullWidth
                    placeholder="Select from library"
                    value={movementId}
                    onValueChange={(v) => setMovementId(v as string)}
                    options={movementOptions}
                  />
                  <Input
                    label="Prescription"
                    inputSize="md"
                    fullWidth
                    value={prescription}
                    onChange={(e) => setPrescription(e.target.value)}
                    placeholder="e.g. 5 sets × 5 reps @ 75% 1RM"
                    helperText="Sets, reps, load, tempo"
                  />
                  <Textarea
                    label="Coaching cues"
                    fullWidth
                    value={partANotes}
                    onChange={(e) => setPartANotes(e.target.value)}
                    placeholder="Cues, scaling options, things to watch for…"
                    helperText="Optional — visible in coach prep view"
                  />
                </div>

                {/* Part B — Conditioning */}
                <div className="rssc-workout-section">
                  <div className="rssc-workout-section-label">Part B — Conditioning</div>
                  <Textarea
                    label="Workout"
                    fullWidth
                    value={partB}
                    onChange={(e) => setPartB(e.target.value)}
                    placeholder={"3 rounds for time:\n400m run\n21 KB swings (24/16 kg)\n12 pull-ups"}
                    rows={5}
                    helperText="Free text — format however you normally write it"
                  />
                </div>
              </>
            )}

            {/* Post-class notes */}
            <div className="rssc-workout-section">
              <div className="rssc-workout-section-label">Post-class notes</div>
              <Textarea
                label="Coach notes"
                fullWidth
                value={coachNotes}
                onChange={(e) => setCoachNotes(e.target.value)}
                placeholder="How did the class go? Time domain right? What to adjust next year?"
                helperText="Filled after class — feeds AI programming refinement year-over-year"
              />
            </div>
          </div>

          {/* Footer */}
          <div className="rssc-modal-footer">
            <Button variant="secondary" size="md" type="button" onClick={onClose} disabled={loading}>
              Cancel
            </Button>
            <Button variant="primary" size="md" type="submit" loading={loading}>
              {isEditing ? "Save changes" : "Add workout"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
