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

export function EditMemberModal({ member, onClose, open }: Props) {
  const initialForm = React.useMemo(() => ({
    firstName:    member.name.split(" ")[0] ?? "",
    lastName:     member.name.split(" ").slice(1).join(" ") ?? "",
    email:        member.email,
    phone:        member.phone,
    type:         member.type,
    emergName:    member.emergency.name,
    emergRelation:member.emergency.relation,
    emergPhone:   member.emergency.phone,
  }), [member]);
  const [form, setForm] = React.useState(initialForm);
  const [loading, setLoading] = React.useState(false);

  React.useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  React.useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  React.useEffect(() => {
    if (!open) return;
    setForm(initialForm);
    setLoading(false);
  }, [initialForm, open]);

  function set(field: keyof typeof form) {
    return (e: React.ChangeEvent<HTMLInputElement>) =>
      setForm((prev) => ({ ...prev, [field]: e.target.value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setLoading(false); onClose(); }, 700);
  }

  if (!open) return null;

  return (
    <div
      className="rssc-modal-overlay"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
      role="presentation"
    >
      <div className="rssc-modal-dialog" role="dialog" aria-modal="true" aria-labelledby="edit-member-title">
        <div className="rssc-modal-header">
          <span className="rssc-modal-title" id="edit-member-title">Edit member</span>
          <button className="rssc-modal-close" aria-label="Close" onClick={onClose} type="button">
            <X size={16} strokeWidth={1.75} />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div className="rssc-modal-body">

            {/* Name */}
            <div className="rssc-modal-row">
              <Input label="First name" inputSize="md" fullWidth value={form.firstName} onChange={set("firstName")} />
              <Input label="Last name"  inputSize="md" fullWidth value={form.lastName}  onChange={set("lastName")}  />
            </div>

            {/* Contact */}
            <Input label="Email" type="email" inputSize="md" fullWidth value={form.email} onChange={set("email")} />
            <Input label="Phone" type="tel"   inputSize="md" fullWidth value={form.phone} onChange={set("phone")} />

            {/* Membership type */}
            <Select
              label="Membership type"
              inputSize="md"
              fullWidth
              value={form.type}
              onValueChange={(value) =>
                setForm((prev) => ({ ...prev, type: value as MemberDetail["type"] }))
              }
              options={[
                { value: "regular",  label: "Regular"  },
                { value: "senior",   label: "Senior"   },
                { value: "student",  label: "Student"  },
                { value: "open-gym", label: "Open gym" },
              ]}
            />

            {/* Emergency contact */}
            <div className="rssc-modal-section-label">Emergency contact</div>
            <div className="rssc-modal-row">
              <Input label="Name"     inputSize="md" fullWidth value={form.emergName}     onChange={set("emergName")}     />
              <Input label="Relation" inputSize="md" fullWidth value={form.emergRelation} onChange={set("emergRelation")} />
            </div>
            <Input label="Phone" type="tel" inputSize="md" fullWidth value={form.emergPhone} onChange={set("emergPhone")} />

          </div>

          <div className="rssc-modal-footer">
            <Button variant="secondary" size="md" type="button" onClick={onClose} disabled={loading}>Cancel</Button>
            <Button variant="primary"   size="md" type="submit" loading={loading}>Save changes</Button>
          </div>
        </form>
      </div>
    </div>
  );
}
