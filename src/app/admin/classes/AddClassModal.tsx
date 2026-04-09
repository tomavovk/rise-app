"use client";

import * as React from "react";
import { X } from "lucide-react";

import { Button } from "@/design-system/components/Button";
import { Input } from "@/design-system/components/Input";
import { Select } from "@/design-system/components/Select";

import { CLASS_TYPE_LABEL, COACHES, type ClassType, type GymClass } from "./data";
import "../members/modal.css";

// ─── Types ────────────────────────────────────────────────────────────────────

export type NewClassFields = {
  type:        ClassType;
  coach:       string;
  dateKey:     string; // "2026-04-07"
  time:        string; // "06:00"
  durationMin: number;
  capacity:    number;
};

type Props = {
  open:           boolean;
  defaultDateKey: string; // pre-fills from calendar selection
  onAdd:          (cls: GymClass) => void;
  onClose:        () => void;
};

// ─── Helpers ──────────────────────────────────────────────────────────────────

function dateKeyToInputValue(key: string) {
  // "2026-04-07" → "2026-04-07" (already ISO format, works with input type="date")
  return key;
}

function dateKeyToDisplay(key: string) {
  const [y, m, d] = key.split("-").map(Number);
  const NAMES = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  return `${NAMES[m - 1]} ${d}`;
}

let _id = 1;
function genId(dateKey: string, time: string) {
  return `custom-${dateKey}-${time.replace(":", "")}-${_id++}`;
}

// ─── Component ────────────────────────────────────────────────────────────────

export function AddClassModal({ open, defaultDateKey, onAdd, onClose }: Props) {
  const [type,        setType]        = React.useState<ClassType>("crossfit");
  const [coach,       setCoach]       = React.useState<string>(COACHES[0]);
  const [date,        setDate]        = React.useState(defaultDateKey);
  const [time,        setTime]        = React.useState("06:00");
  const [durationMin, setDurationMin] = React.useState("60");
  const [capacity,    setCapacity]    = React.useState("12");

  // Sync date when default changes (calendar selection)
  React.useEffect(() => {
    if (open) setDate(defaultDateKey);
  }, [open, defaultDateKey]);

  // Escape key
  React.useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) { if (e.key === "Escape") onClose(); }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  // Lock scroll
  React.useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const [y, m, d] = date.split("-").map(Number);
    const DOW_KEYS = ["sun","mon","tue","wed","thu","fri","sat"] as const;
    const dow = DOW_KEYS[new Date(y, m - 1, d).getDay()];

    const newClass: GymClass = {
      id:          genId(date, time),
      dateKey:     date,
      name:        CLASS_TYPE_LABEL[type],
      type,
      day:         dow,
      date:        dateKeyToDisplay(date),
      time,
      durationMin: Math.max(1, parseInt(durationMin) || 60),
      coach,
      capacity:    Math.max(1, parseInt(capacity) || 12),
      booked:      0,
      waitlist:    0,
      recurring:   false,
      roster:      [],
    };

    onAdd(newClass);
    handleClose();
  }

  function handleClose() {
    setType("crossfit");
    setCoach(COACHES[0]);
    setTime("06:00");
    setDurationMin("60");
    setCapacity("12");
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
        aria-labelledby="add-class-title"
      >
        <div className="rssc-modal-header">
          <span className="rssc-modal-title" id="add-class-title">Add class</span>
          <button
            className="rssc-modal-close"
            aria-label="Close"
            onClick={handleClose}
            type="button"
          >
            <X size={16} strokeWidth={1.75} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="rssc-modal-body">

            {/* Type + Coach */}
            <div className="rssc-modal-row">
              <Select
                label="Type"
                inputSize="md"
                value={type}
                onValueChange={(v) => setType(v as ClassType)}
                options={[
                  { value: "crossfit",  label: "CrossFit"  },
                  { value: "open-gym",  label: "Open Gym"  },
                ]}
              />
              <Select
                label="Coach"
                inputSize="md"
                value={coach}
                onValueChange={(v) => setCoach(v as string)}
                options={COACHES.map((c) => ({ value: c, label: c }))}
              />
            </div>

            {/* Date + Time */}
            <div className="rssc-modal-row">
              <Input
                label="Date"
                type="date"
                inputSize="md"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
              />
              <Input
                label="Time"
                inputSize="md"
                placeholder="06:00"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                pattern="^\d{2}:\d{2}$"
                title="Format: HH:MM"
                required
              />
            </div>

            {/* Duration + Capacity */}
            <div className="rssc-modal-row">
              <Input
                label="Duration (min)"
                variant="number"
                inputSize="md"
                value={durationMin}
                onChange={(e) => setDurationMin(e.target.value)}
                min={1}
                required
              />
              <Input
                label="Capacity"
                variant="number"
                inputSize="md"
                value={capacity}
                onChange={(e) => setCapacity(e.target.value)}
                min={1}
                required
              />
            </div>

          </div>

          <div className="rssc-modal-footer">
            <Button variant="secondary" size="md" type="button" onClick={handleClose}>
              Cancel
            </Button>
            <Button variant="primary" size="md" type="submit">
              Add class
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
