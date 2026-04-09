"use client";

import * as React from "react";
import { X } from "lucide-react";

import { Button } from "@/design-system/components/Button";
import { Input } from "@/design-system/components/Input";
import { Select } from "@/design-system/components/Select";

import { CLASS_TYPE_LABEL, COACHES, type ClassType, type GymClass } from "../data";
import "../../members/modal.css";

export type EditableClassFields = {
  name: string;
  type: ClassType;
  time: string;
  durationMin: number;
  coach: string;
  capacity: number;
};

type Props = {
  cls: GymClass;
  open: boolean;
  onSave: (fields: EditableClassFields) => void;
  onClose: () => void;
};

export function EditClassModal({ cls, open, onSave, onClose }: Props) {
  const [type,        setType]        = React.useState<ClassType>(cls.type);
  const [time,        setTime]        = React.useState(cls.time);
  const [durationMin, setDurationMin] = React.useState(String(cls.durationMin));
  const [coach,       setCoach]       = React.useState(cls.coach);
  const [capacity,    setCapacity]    = React.useState(String(cls.capacity));

  // Sync form when the modal opens
  React.useEffect(() => {
    if (open) {
      setType(cls.type);
      setTime(cls.time);
      setDurationMin(String(cls.durationMin));
      setCoach(cls.coach);
      setCapacity(String(cls.capacity));
    }
  }, [open, cls]);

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
    onSave({
      name:        CLASS_TYPE_LABEL[type],
      type,
      time,
      durationMin: Math.max(1, parseInt(durationMin) || cls.durationMin),
      coach,
      capacity:    Math.max(1, parseInt(capacity)    || cls.capacity),
    });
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
        aria-labelledby="edit-class-title"
      >
        <div className="rssc-modal-header">
          <span className="rssc-modal-title" id="edit-class-title">Edit class</span>
          <button className="rssc-modal-close" aria-label="Close" onClick={onClose} type="button">
            <X size={16} strokeWidth={1.75} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="rssc-modal-body">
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

            <div className="rssc-modal-row">
              <Input
                label="Time"
                inputSize="md"
                placeholder="06:00"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                required
              />
              <Input
                label="Duration (min)"
                variant="number"
                inputSize="md"
                value={durationMin}
                onChange={(e) => setDurationMin(e.target.value)}
                min={1}
                required
              />
            </div>

            <div className="rssc-modal-row">
              <Input
                label="Capacity"
                variant="number"
                inputSize="md"
                value={capacity}
                onChange={(e) => setCapacity(e.target.value)}
                min={1}
                required
              />
              <Input
                label="Date"
                inputSize="md"
                value={cls.date}
                disabled
                helperText="Date is set by the schedule"
              />
            </div>
          </div>

          <div className="rssc-modal-footer">
            <Button variant="secondary" size="md" type="button" onClick={onClose}>
              Cancel
            </Button>
            <Button variant="primary" size="md" type="submit">
              Save changes
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
