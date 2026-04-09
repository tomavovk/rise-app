"use client";

import * as React from "react";
import { ArrowLeft, PauseCircle, PlayCircle } from "lucide-react";
import { useParams, useSearchParams } from "next/navigation";

import { Badge } from "@/design-system/components/Badge";
import { Button } from "@/design-system/components/Button";
import { Card } from "@/design-system/components/Card";
import { Textarea } from "@/design-system/components/Textarea";
import { PageHeader, PageLayout } from "@/design-system/patterns/PageLayout";

import { getBillingAccountByMemberId } from "../../billing/data";
import type { NoteEntry } from "../data";
import { FLAG_CONFIG, STATUS_CONFIG, TYPE_LABEL, getMemberById } from "../data";
import { CancelMembershipModal } from "./CancelMembershipModal";
import { EditMemberModal } from "./EditMemberModal";
import { PutOnHoldModal } from "./PutOnHoldModal";

import "./profile.css";

export default function MemberProfilePage() {
  const { id } = useParams<{ id: string }>();
  const searchParams = useSearchParams();
  const member = getMemberById(id);
  const focus = searchParams.get("focus");

  const [noteInput, setNoteInput] = React.useState("");
  const [noteSaved, setNoteSaved] = React.useState(false);
  const [noteLog, setNoteLog] = React.useState<NoteEntry[]>(
    () => member?.noteLog ?? (member?.notes ? [{ text: member.notes, author: "Katie (GM)", date: member.joined }] : [])
  );
  const [editOpen,         setEditOpen]         = React.useState(false);
  const [putOnHoldOpen,    setPutOnHoldOpen]    = React.useState(false);
  const [cancelOpen,       setCancelOpen]       = React.useState(false);
  const [memberCancelled,  setMemberCancelled]  = React.useState(member.status === "cancelled");
  const [focusedSection, setFocusedSection] = React.useState<string | null>(null);

  const contactRef = React.useRef<HTMLDivElement>(null);
  const membershipRef = React.useRef<HTMLDivElement>(null);
  const attendanceRef = React.useRef<HTMLDivElement>(null);
  const notesRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (!focus) return;

    const sectionMap: Record<string, React.RefObject<HTMLDivElement | null>> = {
      contact: contactRef,
      membership: membershipRef,
      attendance: attendanceRef,
      notes: notesRef,
    };

    const targetRef = sectionMap[focus];
    if (!targetRef?.current) return;

    setFocusedSection(focus);
    targetRef.current.scrollIntoView({ behavior: "smooth", block: "start" });

    const timeout = window.setTimeout(() => setFocusedSection(null), 2200);
    return () => window.clearTimeout(timeout);
  }, [focus]);

  if (!member) {
    return (
      <PageLayout header={<PageHeader title="Member not found" />}>
        <p style={{ color: "#8C8A80", fontSize: 14 }}>
          No member found with this ID.{" "}
          <a href="/admin/members" style={{ color: "#3D5AFE" }}>
            Back to members
          </a>
        </p>
      </PageLayout>
    );
  }

  const status = STATUS_CONFIG[member.status];
  const billingAccount = getBillingAccountByMemberId(member.id);
  const isOnHold    = member.status === "on-hold";
  const isActive    = member.status === "active";
  const isCancelled = memberCancelled || member.status === "cancelled";

  function handleSaveNote() {
    const text = noteInput.trim();
    if (!text) return;
    const now = new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
    setNoteLog((prev) => [{ text, author: "Katie (GM)", date: now }, ...prev]);
    setNoteInput("");
    setNoteSaved(true);
    setTimeout(() => setNoteSaved(false), 2000);
  }

  return (
    <PageLayout
      header={
        <>
          <a href="/admin/members" className="rssc-profile-back">
            <ArrowLeft size={14} strokeWidth={1.75} />
            Members
          </a>
          <PageHeader
            title={
              <div className="rssc-profile-heading">
                {member.name}
                <Badge variant={status.variant} size="sm" dot>
                  {status.label}
                </Badge>
                {member.flags.length > 0 && (
                  <div className="rssc-profile-flags-inline">
                    {member.flags.map((flag) => {
                      const cfg = FLAG_CONFIG[flag];
                      return (
                        <Badge key={flag} variant={cfg.variant} size="sm">
                          {cfg.label}
                        </Badge>
                      );
                    })}
                  </div>
                )}
              </div>
            }
            description={`${member.email} · Member since ${member.joined}`}
            actions={
              <div className="rssc-profile-header-actions">
                {!isCancelled && (
                  <Button variant="secondary" size="sm" onClick={() => setEditOpen(true)}>
                    Edit
                  </Button>
                )}
                {isActive && (
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => setPutOnHoldOpen(true)}
                    leadingIcon={<PauseCircle size={15} strokeWidth={1.75} />}
                  >
                    Put on hold
                  </Button>
                )}
                {isOnHold && (
                  <Button
                    variant="secondary"
                    size="sm"
                    leadingIcon={<PlayCircle size={15} strokeWidth={1.75} />}
                  >
                    Activate
                  </Button>
                )}
                {!isCancelled && (
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => setCancelOpen(true)}
                    style={{ color: "#DC2626", borderColor: "#FECACA" }}
                  >
                    Cancel membership
                  </Button>
                )}
              </div>
            }
          />
        </>
      }
    >
      <div className="rssc-profile-grid">
        {/* ── Main column ── */}
        <div className="rssc-profile-main">

          {/* Hold banner */}
          {isOnHold && member.holdReason && (
            <div className="rssc-profile-hold-banner">
              <PauseCircle size={16} strokeWidth={1.75} />
              <span>
                On hold · {member.holdReason}
                {member.holdUntil ? ` · Until ${member.holdUntil}` : ""}
              </span>
            </div>
          )}

          {/* Contact */}
          <Card
            data-focused={focusedSection === "contact" || undefined}
            ref={contactRef}
            title="Contact"
          >
            <div className="rssc-profile-info-grid rssc-profile-info-grid--3">
              <div className="rssc-profile-field">
                <span className="rssc-profile-label">Email</span>
                <span className="rssc-profile-value">{member.email}</span>
              </div>
              <div className="rssc-profile-field">
                <span className="rssc-profile-label">Phone</span>
                <span className="rssc-profile-value">{member.phone}</span>
              </div>
              <div className="rssc-profile-field">
                <span className="rssc-profile-label">Emergency contact</span>
                <span className="rssc-profile-value">{member.emergency.name}</span>
                <span className="rssc-profile-value rssc-profile-value--muted">
                  {member.emergency.relation} · {member.emergency.phone}
                </span>
              </div>
            </div>
          </Card>

          {/* Membership */}
          <Card
            data-focused={focusedSection === "membership" || undefined}
            ref={membershipRef}
            title="Membership"
            headerAction={
              billingAccount ? (
                <a
                  href={`/admin/billing?view=all-memberships&account=${billingAccount.id}`}
                  className="rssc-profile-card-link"
                >
                  Open billing
                </a>
              ) : null
            }
          >
            <div className="rssc-profile-info-grid">
              <div className="rssc-profile-field">
                <span className="rssc-profile-label">Type</span>
                <span className="rssc-profile-value">{TYPE_LABEL[member.type]}</span>
              </div>
              <div className="rssc-profile-field">
                <span className="rssc-profile-label">Status</span>
                <div style={{ marginTop: 2 }}>
                  <Badge variant={status.variant} size="sm" dot>
                    {status.label}
                  </Badge>
                </div>
              </div>
              <div className="rssc-profile-field">
                <span className="rssc-profile-label">Monthly rate</span>
                <span className="rssc-profile-value">
                  {member.billingAmount > 0 ? `$${member.billingAmount}/mo` : "—"}
                </span>
              </div>
              <div className="rssc-profile-field">
                <span className="rssc-profile-label">Next billing</span>
                <span className="rssc-profile-value">{member.nextBilling}</span>
              </div>
            </div>
          </Card>

          {/* Attendance */}
          <Card
            data-focused={focusedSection === "attendance" || undefined}
            ref={attendanceRef}
            title="Attendance"
          >
            <div className="rssc-profile-info-grid" style={{ marginBottom: 16 }}>
              <div className="rssc-profile-field">
                <span className="rssc-profile-label">Classes this month</span>
                <span className="rssc-profile-value">{member.classesThisMonth}</span>
              </div>
              <div className="rssc-profile-field">
                <span className="rssc-profile-label">Total classes</span>
                <span className="rssc-profile-value">{member.totalClasses}</span>
              </div>
              <div className="rssc-profile-field">
                <span className="rssc-profile-label">Attendance rate</span>
                <span className="rssc-profile-value">{member.attendanceRate}%</span>
              </div>
              <div className="rssc-profile-field">
                <span className="rssc-profile-label">Last seen</span>
                <span className="rssc-profile-value">{member.lastSeen}</span>
              </div>
            </div>

            {member.recentClasses.length > 0 && (
              <div className="rssc-profile-attendance-list">
                {member.recentClasses.map((cls, i) => (
                  <div key={i} className="rssc-profile-attendance-row">
                    <span className="rssc-profile-att-date">{cls.date}</span>
                    <span className="rssc-profile-att-name">{cls.name}</span>
                    <span className="rssc-profile-att-coach">{cls.coach}</span>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </div>

        {/* ── Rail ── */}
        <div className="rssc-profile-rail">

          {/* Quick stats */}
          <Card title="Stats">
            <div className="rssc-profile-stat-grid">
              <div className="rssc-profile-stat">
                <span className="rssc-profile-stat-value">{member.totalClasses}</span>
                <span className="rssc-profile-stat-label">Total classes</span>
              </div>
              <div className="rssc-profile-stat">
                <span className="rssc-profile-stat-value">{member.attendanceRate}%</span>
                <span className="rssc-profile-stat-label">Attendance rate</span>
              </div>
              <div className="rssc-profile-stat">
                <span className="rssc-profile-stat-value">{member.classesThisMonth}</span>
                <span className="rssc-profile-stat-label">This month</span>
              </div>
              <div className="rssc-profile-stat">
                <span className="rssc-profile-stat-value">
                  {member.currentStreak > 0 ? `${member.currentStreak}w` : "—"}
                </span>
                <span className="rssc-profile-stat-label">Current streak</span>
              </div>
            </div>
          </Card>

          {/* Flags */}
          <Card title="Flags">
            {member.flags.length === 0 ? (
              <span className="rssc-profile-no-flags">No active flags</span>
            ) : (
              <div className="rssc-profile-flag-list">
                {member.flags.map((flag) => {
                  const cfg = FLAG_CONFIG[flag];
                  return (
                    <div key={flag} className="rssc-profile-flag-row">
                      <div
                        className={`rssc-profile-flag-dot rssc-profile-flag-dot--${cfg.variant}`}
                      />
                      <div className="rssc-profile-flag-info">
                        <span className="rssc-profile-flag-name">{cfg.label}</span>
                        <span className="rssc-profile-flag-source">{cfg.source}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </Card>

          {/* Notes */}
          <Card
            data-focused={focusedSection === "notes" || undefined}
            ref={notesRef}
            title="Notes"
          >
            <Textarea
              fullWidth
              value={noteInput}
              onChange={(e) => { setNoteInput(e.target.value); setNoteSaved(false); }}
              placeholder="Add a note visible to admin and coaches…"
              textareaSize="md"
              variant="resizable"
            />
            <div className="rssc-profile-notes-footer">
              <Button
                variant="secondary"
                size="sm"
                onClick={handleSaveNote}
                disabled={noteSaved || !noteInput.trim()}
              >
                {noteSaved ? "Saved" : "Save note"}
              </Button>
            </div>

            {noteLog.length > 0 && (
              <div className="rssc-profile-note-log">
                <div className="rssc-profile-note-log-header">Previous notes</div>
                {noteLog.map((entry, i) => (
                  <div key={i} className="rssc-profile-note-entry">
                    <span className="rssc-profile-note-meta">{entry.date} · {entry.author}</span>
                    <span className="rssc-profile-note-text">{entry.text}</span>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </div>
      </div>

      {!isCancelled && (
        <EditMemberModal
          member={member}
          open={editOpen}
          onClose={() => setEditOpen(false)}
        />
      )}

      {isActive && (
        <PutOnHoldModal
          member={member}
          open={putOnHoldOpen}
          onClose={() => setPutOnHoldOpen(false)}
        />
      )}

      {!isCancelled && (
        <CancelMembershipModal
          member={member}
          open={cancelOpen}
          onClose={() => setCancelOpen(false)}
          onConfirm={() => setMemberCancelled(true)}
        />
      )}
    </PageLayout>
  );
}
