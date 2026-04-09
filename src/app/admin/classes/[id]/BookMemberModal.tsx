"use client";

import * as React from "react";
import { X } from "lucide-react";

import { Badge } from "@/design-system/components/Badge";
import { Input } from "@/design-system/components/Input";

import { FLAG_CONFIG, MEMBERS, TYPE_LABEL } from "../../members/data";
import type { RosterEntry } from "../data";

import "../../members/modal.css";
import "./book-member-modal.css";

type Props = {
  existingRoster: RosterEntry[];
  onBook: (entry: RosterEntry) => void;
  onClose: () => void;
  open: boolean;
};

export function BookMemberModal({ existingRoster, onBook, onClose, open }: Props) {
  const [search, setSearch] = React.useState("");

  const bookedIds = new Set(existingRoster.map((r) => r.memberId).filter(Boolean));

  const available = MEMBERS.filter((m) => {
    if (bookedIds.has(m.id)) return false;
    if (m.status === "cancelled") return false;
    if (!search.trim()) return true;
    return m.name.toLowerCase().includes(search.toLowerCase());
  });

  // Escape to close
  React.useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  // Lock body scroll
  React.useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  function handleBook(member: typeof MEMBERS[number]) {
    onBook({
      memberId: member.id,
      name: member.name,
      flags: member.flags,
      checkedIn: false,
      waitlisted: false,
    });
    setSearch("");
  }

  function handleClose() {
    setSearch("");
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
        className="rssc-modal-dialog rssc-book-modal-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="book-member-title"
      >
        {/* Header */}
        <div className="rssc-modal-header">
          <span className="rssc-modal-title" id="book-member-title">
            Book member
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

        {/* Search */}
        <div className="rssc-book-modal-search">
          <Input
            variant="search"
            inputSize="sm"
            placeholder="Search members…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onClear={() => setSearch("")}
            fullWidth
            autoFocus
          />
        </div>

        {/* Member list */}
        <div className="rssc-book-modal-list">
          {available.length === 0 ? (
            <div className="rssc-book-modal-empty">
              {search ? "No members match your search." : "All active members are already booked."}
            </div>
          ) : (
            available.map((member) => (
              <button
                key={member.id}
                type="button"
                className="rssc-book-modal-row"
                onClick={() => handleBook(member)}
              >
                <div className="rssc-book-modal-avatar">
                  {member.name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase()}
                </div>
                <div className="rssc-book-modal-info">
                  <span className="rssc-book-modal-name">{member.name}</span>
                  <span className="rssc-book-modal-meta">
                    {TYPE_LABEL[member.type]}
                    {member.flags.length > 0 && " · "}
                    {member.flags.slice(0, 2).map((flag) => FLAG_CONFIG[flag].label).join(", ")}
                  </span>
                </div>
                <div className="rssc-book-modal-flags">
                  {member.flags.slice(0, 2).map((flag) => {
                    const cfg = FLAG_CONFIG[flag];
                    return (
                      <Badge key={flag} variant={cfg.variant} size="sm">
                        {cfg.label}
                      </Badge>
                    );
                  })}
                </div>
                <span className="rssc-book-modal-action">Book →</span>
              </button>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="rssc-modal-footer">
          <span className="rssc-book-modal-footer-note">
            {available.length} member{available.length !== 1 ? "s" : ""} available
          </span>
          <button
            type="button"
            className="rssc-book-modal-cancel"
            onClick={handleClose}
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
