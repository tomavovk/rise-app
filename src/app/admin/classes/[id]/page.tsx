"use client";

import * as React from "react";
import { ArrowLeft, UserPlus, UserRound } from "lucide-react";
import { useParams, useRouter } from "next/navigation";

import { Badge } from "@/design-system/components/Badge";
import { Button } from "@/design-system/components/Button";
import { Card } from "@/design-system/components/Card";
import { Textarea } from "@/design-system/components/Textarea";
import { PageHeader, PageLayout } from "@/design-system/patterns/PageLayout";

import { FLAG_CONFIG } from "../../members/data";
import { getWorkoutForDate, type Workout } from "../../programming/data";
import { CLASS_TYPE_LABEL, getClassById, type GymClass, type RosterEntry } from "../data";
import { BookMemberModal } from "./BookMemberModal";
import { CancelClassModal } from "./CancelClassModal";
import { EditClassModal, type EditableClassFields } from "./EditClassModal";

import "./class-detail.css";

export default function ClassDetailPage() {
  const { id }  = useParams<{ id: string }>();
  const router  = useRouter();
  const cls     = getClassById(id);

  const [localRoster,  setLocalRoster]  = React.useState<RosterEntry[]>(() => cls?.roster ?? []);
  const [localCls,     setLocalCls]     = React.useState<GymClass | undefined>(cls);
  const [bookOpen,     setBookOpen]     = React.useState(false);
  const [editOpen,     setEditOpen]     = React.useState(false);
  const [cancelOpen,   setCancelOpen]   = React.useState(false);
  const [briefing,     setBriefing]     = React.useState(() => AI_BRIEFS[id] ?? "");
  const [coachingNotes, setCoachingNotes] = React.useState(
    () => getWorkoutForDate(cls?.dateKey ?? "")?.coachingNotes ?? ""
  );

  if (!cls || !localCls) {
    return (
      <PageLayout header={<PageHeader title="Class not found" />}>
        <p style={{ color: "#8C8A80", fontSize: 14 }}>
          No class found with this ID.{" "}
          <a href="/admin/classes" style={{ color: "#3D5AFE" }}>
            Back to classes
          </a>
        </p>
      </PageLayout>
    );
  }

  // ── Handlers ── edit & cancel ─────────────────────────────────────────────

  function handleEditSave(fields: EditableClassFields) {
    setLocalCls((prev) => prev ? { ...prev, ...fields } : prev);
    setEditOpen(false);
  }

  function handleCancelConfirm() {
    setCancelOpen(false);
    router.push("/admin/classes");
  }

  // ── Derived state ──────────────────────────────────────────────────────────

  const confirmedEntries = localRoster
    .map((entry, idx) => ({ entry, idx }))
    .filter(({ entry }) => !entry.waitlisted);

  const waitlistedEntries = localRoster
    .map((entry, idx) => ({ entry, idx }))
    .filter(({ entry }) => entry.waitlisted);

  const checkedInCount = confirmedEntries.filter(({ entry }) => entry.checkedIn).length;
  const localBooked    = confirmedEntries.length;
  const isFull         = localBooked >= cls.capacity;
  const capacityPct    = Math.round((localBooked / cls.capacity) * 100);

  // ── Handlers ───────────────────────────────────────────────────────────────

  function toggleCheckIn(rosterIdx: number) {
    setLocalRoster((prev) =>
      prev.map((entry, i) =>
        i === rosterIdx ? { ...entry, checkedIn: !entry.checkedIn } : entry
      )
    );
  }

  function handleBook(entry: RosterEntry) {
    setLocalRoster((prev) => [...prev, entry]);
    setBookOpen(false);
  }

  function promoteFromWaitlist(rosterIdx: number) {
    setLocalRoster((prev) =>
      prev.map((entry, i) =>
        i === rosterIdx ? { ...entry, waitlisted: false } : entry
      )
    );
  }

  // ── Render ─────────────────────────────────────────────────────────────────

  return (
    <>
      <PageLayout
        variant="main-plus-rail"
        header={
          <>
            <a href="/admin/classes" className="rssc-class-detail-back">
              <ArrowLeft size={14} strokeWidth={1.75} />
              Classes
            </a>
            <PageHeader
              title={
                <div className="rssc-class-detail-heading">
                  {localCls.name}
                  {isFull && <Badge variant="danger" size="sm">Full</Badge>}
                  {localCls.waitlist > 0 && (
                    <Badge variant="warning" size="sm">+{localCls.waitlist} waitlist</Badge>
                  )}
                </div>
              }
              description={`${localCls.date} · ${localCls.time} · ${localCls.durationMin} min · ${localCls.coach}`}
              actions={
                <div className="rssc-class-detail-header-actions">
                  <Button variant="secondary" size="sm" onClick={() => setEditOpen(true)}>Edit class</Button>
                  <Button variant="secondary" size="sm" onClick={() => setCancelOpen(true)}>Cancel class</Button>
                </div>
              }
            />
          </>
        }
        rail={
          <div className="rssc-class-detail-rail">
            {/* Class info */}
            <Card title="Class info">
              <div className="rssc-class-detail-info-grid">
                <div className="rssc-class-detail-field">
                  <span className="rssc-class-detail-label">Date</span>
                  <span className="rssc-class-detail-value">{localCls.date}</span>
                </div>
                <div className="rssc-class-detail-field">
                  <span className="rssc-class-detail-label">Time</span>
                  <span className="rssc-class-detail-value">{localCls.time} · {localCls.durationMin} min</span>
                </div>
                <div className="rssc-class-detail-field">
                  <span className="rssc-class-detail-label">Type</span>
                  <span className="rssc-class-detail-value">{CLASS_TYPE_LABEL[localCls.type]}</span>
                </div>
                <div className="rssc-class-detail-field">
                  <span className="rssc-class-detail-label">Coach</span>
                  <span className="rssc-class-detail-value">{localCls.coach}</span>
                </div>
              </div>
            </Card>

            {/* Capacity */}
            <Card title="Capacity">
              <div className="rssc-class-detail-cap-stats">
                <div className="rssc-class-detail-cap-row">
                  <span className="rssc-class-detail-cap-number">
                    {localBooked}
                    <span className="rssc-class-detail-cap-total">/{cls.capacity}</span>
                  </span>
                  <Badge
                    variant={isFull ? "danger" : localBooked / cls.capacity >= 0.83 ? "warning" : "success"}
                    size="sm"
                  >
                    {isFull ? "Full" : `${capacityPct}%`}
                  </Badge>
                </div>
                <div className="rssc-class-detail-cap-bar">
                  <div
                    className={`rssc-class-detail-cap-fill rssc-class-detail-cap-fill--${isFull ? "full" : localBooked / cls.capacity >= 0.83 ? "high" : "normal"}`}
                    style={{ width: `${Math.min(capacityPct, 100)}%` }}
                  />
                </div>
                <div className="rssc-class-detail-checkin-stat">
                  <span className="rssc-class-detail-checkin-stat-num">{checkedInCount}</span>
                  <span className="rssc-class-detail-checkin-stat-label">
                    of {localBooked} checked in
                  </span>
                </div>
                {cls.waitlist > 0 && (
                  <div className="rssc-class-detail-waitlist-stat">
                    +{cls.waitlist} on waitlist
                  </div>
                )}
              </div>
            </Card>
          </div>
        }
      >
        {/* ── Coach prep ── */}
        <CoachPrepSection
          dateKey={localCls.dateKey}
          workout={getWorkoutForDate(localCls.dateKey) ?? null}
          briefing={briefing}
          onBriefingChange={setBriefing}
          coachingNotes={coachingNotes}
          onCoachingNotesChange={setCoachingNotes}
        />

        {/* ── Roster ── */}
        <div className="rssc-class-detail-roster-wrap">
          <div className="rssc-class-detail-section-header">
            <span className="rssc-class-detail-section-title">Roster</span>
            <span className="rssc-class-detail-section-count">
              {confirmedEntries.length} member{confirmedEntries.length !== 1 ? "s" : ""}
            </span>
            <div className="rssc-class-detail-section-actions">
              <Button
                variant="secondary"
                size="sm"
                leadingIcon={<UserPlus size={14} strokeWidth={1.75} />}
                onClick={() => setBookOpen(true)}
                disabled={isFull}
              >
                Book member
              </Button>
            </div>
          </div>

          <div className="rssc-class-detail-roster">
            <div className="rssc-table__scroll">
              <table>
                <thead>
                  <tr>
                    <th>Member</th>
                    <th>Flags</th>
                    <th>Check-in</th>
                    <th aria-label="Actions" />
                  </tr>
                </thead>
                <tbody>
                  {confirmedEntries.length === 0 ? (
                    <tr>
                      <td colSpan={4}>
                        <div className="rssc-class-detail-empty">No members booked yet.</div>
                      </td>
                    </tr>
                  ) : (
                    confirmedEntries.map(({ entry, idx }) => (
                      <RosterRow
                        key={idx}
                        entry={entry}
                        onToggleCheckIn={() => toggleCheckIn(idx)}
                      />
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Waitlist */}
          {waitlistedEntries.length > 0 && (
            <>
              <div className="rssc-class-detail-section-header rssc-class-detail-section-header--waitlist">
                <span className="rssc-class-detail-section-title">Waitlist</span>
                <span className="rssc-class-detail-section-count">{waitlistedEntries.length}</span>
              </div>
              <div className="rssc-class-detail-roster rssc-class-detail-roster--waitlist">
                <div className="rssc-table__scroll">
                  <table>
                    <thead>
                      <tr>
                        <th>Member</th>
                        <th>Flags</th>
                        <th aria-label="Position" />
                        <th aria-label="Actions" />
                      </tr>
                    </thead>
                    <tbody>
                      {waitlistedEntries.map(({ entry, idx }, pos) => (
                        <WaitlistRow
                          key={idx}
                          entry={entry}
                          position={pos + 1}
                          isFull={isFull}
                          onPromote={() => promoteFromWaitlist(idx)}
                        />
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}

          {/* Waitlist note (count from class data, no roster entries) */}
          {cls.waitlist > 0 && waitlistedEntries.length === 0 && (
            <div className="rssc-class-detail-waitlist-note">
              <Badge variant="warning" size="sm">+{cls.waitlist} on waitlist</Badge>
              <span className="rssc-class-detail-waitlist-note-text">
                Waitlisted members will be notified if a spot opens.
              </span>
            </div>
          )}
        </div>
      </PageLayout>

      <BookMemberModal
        open={bookOpen}
        existingRoster={localRoster}
        onBook={handleBook}
        onClose={() => setBookOpen(false)}
      />

      <EditClassModal
        cls={localCls}
        open={editOpen}
        onSave={handleEditSave}
        onClose={() => setEditOpen(false)}
      />

      <CancelClassModal
        cls={localCls}
        open={cancelOpen}
        onConfirm={handleCancelConfirm}
        onClose={() => setCancelOpen(false)}
      />
    </>
  );
}

// ─── Mock AI briefs ───────────────────────────────────────────────────────────

const AI_BRIEFS: Record<string, string> = {
  "mon-0600": "8 members today, 2 flags.\n\nMarcus Webb has a failed payment on file — not your job to address it during class, but worth knowing.\n\nMia Thornton has an injury flag — check in before the workout starts and scale the back squat accordingly. Goblet squat or box squat as an alternative.\n\nSolid group overall. Push the experienced members on their percentages today. The conditioning should run 16–20 min at the intended pace.",
  "mon-0915": "12 members today, 5 flags. Key priorities:\n\nSarah Chen is 3 classes in and postpartum — keep load light, tone high. This class sets the tone for whether she sticks around. A quick personal check-in before the workout is worth more than any follow-up email.\n\nElena Vasquez is pregnant — substitute goblet squats for back squat at a comfortable load. Avoid breath-holding cues on the descent.\n\nAoife Kelly and Priya Nair are both new — introduce yourself before class, pair them near experienced members on the floor.\n\nJordan Mitchell's attendance has been dropping — make him feel seen today.\n\nBack Squat coaching cue: watch for forward lean and knee cave in newer members. Cue chest up, drive knees out. Conditioning should run 18–22 min.",
  "mon-1730": "10 members today, 3 flags.\n\nSarah Chen and Elena Vasquez are attending again — check how they felt after the morning session. Reduce load if needed, don't push it.\n\nAoife Kelly is new — she's been to two morning classes. Check in before the workout.\n\nEvening group tends to be competitive. Good energy for the strength piece — use that. Conditioning should run 17–21 min at the intended pace.",
};

// ─── Coach prep section ────────────────────────────────────────────────────────

function CoachPrepSection({
  briefing,
  coachingNotes,
  dateKey,
  onBriefingChange,
  onCoachingNotesChange,
  workout,
}: {
  briefing: string;
  coachingNotes: string;
  dateKey: string;
  onBriefingChange: (v: string) => void;
  onCoachingNotesChange: (v: string) => void;
  workout: Workout | null;
}) {
  return (
    <div className="rssc-class-prep">
      {/* Header */}
      <div className="rssc-class-detail-section-header">
        <span className="rssc-class-detail-section-title">Coach prep</span>
      </div>

      <div className="rssc-class-prep-card">

        {/* C-03 — Workout context */}
        <div className="rssc-class-prep-workout">
          <div className="rssc-class-prep-block-label">Today's workout</div>
          {!workout || workout.isRestDay ? (
            <p className="rssc-class-prep-no-workout">
              {workout?.isRestDay ? "Rest day — no workout programmed." : "No workout programmed for this date."}
            </p>
          ) : (
            <div className="rssc-class-prep-workout-content">
              {workout.partA && (
                <div className="rssc-class-prep-part">
                  <div className="rssc-class-prep-part-row">
                    <span className="rssc-class-prep-part-badge">A</span>
                    <span className="rssc-class-prep-movement">{workout.partA.movementName}</span>
                    <span className="rssc-class-prep-prescription">{workout.partA.prescription}</span>
                  </div>
                  {workout.partA.notes && (
                    <p className="rssc-class-prep-cues">{workout.partA.notes}</p>
                  )}
                </div>
              )}
              {workout.partB && (
                <div className="rssc-class-prep-part rssc-class-prep-part--b">
                  <div className="rssc-class-prep-part-row">
                    <span className="rssc-class-prep-part-badge rssc-class-prep-part-badge--b">B</span>
                    <span className="rssc-class-prep-movement">Conditioning</span>
                  </div>
                  <pre className="rssc-class-prep-part-b-text">{workout.partB}</pre>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Divider */}
        <div className="rssc-class-prep-divider" />

        {/* C-02 — AI briefing */}
        <div className="rssc-class-prep-briefing">
          <div className="rssc-class-prep-briefing-header">
            <span className="rssc-class-prep-block-label">AI briefing</span>
            <Badge variant="info" size="sm">AI-generated · editable</Badge>
          </div>
          <Textarea
            fullWidth
            value={briefing}
            onChange={(e) => onBriefingChange(e.target.value)}
            placeholder="AI briefing will appear here before class starts…"
            rows={briefing ? 8 : 3}
            helperText="Generated from roster, flags, and today's workout. Edit freely before class."
          />
        </div>

        {/* Divider */}
        <div className="rssc-class-prep-divider" />

        {/* W-05 — Post-class coaching notes */}
        <div className="rssc-class-prep-coach-notes">
          <div className="rssc-class-prep-block-label">Post-class notes</div>
          <Textarea
            fullWidth
            value={coachingNotes}
            onChange={(e) => onCoachingNotesChange(e.target.value)}
            placeholder="How did it go? Time domain right? Where did members struggle? What to adjust next year?"
            rows={coachingNotes ? 4 : 2}
            helperText="Filled after class — feeds AI programming refinement year-over-year."
          />
        </div>

      </div>
    </div>
  );
}

// ─── Roster row ───────────────────────────────────────────────────────────────

function RosterRow({
  entry,
  onToggleCheckIn,
}: {
  entry: RosterEntry;
  onToggleCheckIn: () => void;
}) {
  const hasProfile = entry.memberId !== null;

  return (
    <tr
      className={hasProfile ? "rssc-class-detail-roster-row--linked" : undefined}
      onClick={
        hasProfile
          ? () => (window.location.href = `/admin/members/${entry.memberId}`)
          : undefined
      }
    >
      {/* Member */}
      <td>
        <div className="rssc-class-detail-member-cell">
          <div className="rssc-class-detail-avatar">
            {entry.name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase()}
          </div>
          <span className="rssc-class-detail-member-name">{entry.name}</span>
          {!hasProfile && (
            <span className="rssc-class-detail-no-profile">
              <UserRound size={11} strokeWidth={1.75} />
            </span>
          )}
        </div>
      </td>

      {/* Flags */}
      <td>
        <div className="rssc-class-detail-flags">
          {entry.flags.length === 0 ? (
            <span className="rssc-class-detail-no-flags">—</span>
          ) : (
            entry.flags.map((flag) => {
              const cfg = FLAG_CONFIG[flag];
              return (
                <Badge key={flag} variant={cfg.variant} size="sm">
                  {cfg.label}
                </Badge>
              );
            })
          )}
        </div>
      </td>

      {/* Check-in toggle */}
      <td onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className={`rssc-class-detail-checkin-btn${entry.checkedIn ? " rssc-class-detail-checkin-btn--in" : ""}`}
          onClick={onToggleCheckIn}
          aria-label={entry.checkedIn ? "Undo check-in" : "Check in"}
          aria-pressed={entry.checkedIn}
        >
          <span className="rssc-class-detail-checkin-indicator" aria-hidden="true" />
          <span className="rssc-class-detail-checkin-btn-label">
            {entry.checkedIn ? "Checked in" : "Check in"}
          </span>
        </button>
      </td>

      {/* Profile link */}
      <td>
        {hasProfile && (
          <a
            href={`/admin/members/${entry.memberId}`}
            className="rssc-class-detail-view-link"
            onClick={(e) => e.stopPropagation()}
          >
            Profile →
          </a>
        )}
      </td>
    </tr>
  );
}

// ─── Waitlist row ─────────────────────────────────────────────────────────────

function WaitlistRow({
  entry,
  position,
  isFull,
  onPromote,
}: {
  entry: RosterEntry;
  position: number;
  isFull: boolean;
  onPromote: () => void;
}) {
  return (
    <tr>
      <td>
        <div className="rssc-class-detail-member-cell">
          <div className="rssc-class-detail-avatar rssc-class-detail-avatar--waitlist">
            {entry.name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase()}
          </div>
          <span className="rssc-class-detail-member-name">{entry.name}</span>
        </div>
      </td>
      <td>
        <div className="rssc-class-detail-flags">
          {entry.flags.length === 0 ? (
            <span className="rssc-class-detail-no-flags">—</span>
          ) : (
            entry.flags.map((flag) => {
              const cfg = FLAG_CONFIG[flag];
              return (
                <Badge key={flag} variant={cfg.variant} size="sm">
                  {cfg.label}
                </Badge>
              );
            })
          )}
        </div>
      </td>
      <td>
        <span className="rssc-class-detail-waitlist-pos">#{position}</span>
      </td>
      <td>
        <button
          type="button"
          className="rssc-class-detail-promote-btn"
          onClick={onPromote}
          disabled={isFull}
          title={isFull ? "Class is full" : "Move to roster"}
        >
          Promote
        </button>
      </td>
    </tr>
  );
}
