"use client";

import * as React from "react";
import { Check } from "lucide-react";
import Link from "next/link";

import { getClassesForDate } from "../admin/classes/data";
import { getWorkoutForDate } from "../admin/programming/data";
import { CURRENT_BLOCK, MEMBER_ID, TODAY_DISPLAY, TODAY_KEY } from "./data";

// ─── Active flags (mirrors profile page initial state) ────────────────────────
// In a real app this would come from shared state/API

const ACTIVE_FLAGS = [
  { id: "postpartum", label: "Postpartum" },
] as const;

// ─── Constants ─────────────────────────────────────────────────────────────────

const WORKOUT   = getWorkoutForDate(TODAY_KEY);
const CLASSES   = getClassesForDate(2026, 3, 9); // month is 0-indexed: 3 = April

// Classes where Sarah (memberId "2") is already on the roster
const PRE_BOOKED = new Set(
  CLASSES.filter((c) => c.roster.some((r) => r.memberId === MEMBER_ID && !r.waitlisted))
         .map((c) => c.id)
);

// ─── Page ──────────────────────────────────────────────────────────────────────

export default function MemberHomePage() {
  const [booked, setBooked] = React.useState<Set<string>>(PRE_BOOKED);

  function bookClass(id: string) {
    setBooked((prev) => new Set([...prev, id]));
  }

  return (
    <>
      {/* Today header */}
      <div>
        <div className="rssc-m-today-date">{TODAY_DISPLAY}</div>
        <div className="rssc-m-today-meta">
          <span className="rssc-m-block-badge">
            Block {CURRENT_BLOCK.number} · {CURRENT_BLOCK.focus}
          </span>
          <span className="rssc-m-block-progress">{CURRENT_BLOCK.progressPct}% complete</span>
        </div>
      </div>

      {/* Active flags strip */}
      {ACTIVE_FLAGS.length > 0 && (
        <div className="rssc-m-flags-strip">
          <span className="rssc-m-flags-strip-label">Your flags:</span>
          {ACTIVE_FLAGS.map((f) => (
            <span key={f.id} className="rssc-m-flags-strip-chip">{f.label}</span>
          ))}
          <Link href="/member/profile" className="rssc-m-flags-strip-link">Update</Link>
        </div>
      )}

      {/* WOD (W-01) */}
      <div>
        <div className="rssc-m-section-title">Today's Workout</div>
        <div className="rssc-m-card">
          {!WORKOUT || WORKOUT.isRestDay ? (
            <p className="rssc-m-wod-rest">
              {WORKOUT?.isRestDay ? "Rest day — enjoy the recovery." : "No workout posted yet."}
            </p>
          ) : (
            <div className="rssc-m-wod-parts">
              {WORKOUT.partA && (
                <div className="rssc-m-wod-part">
                  <div className="rssc-m-wod-part-row">
                    <span className="rssc-m-wod-badge">A</span>
                    <span className="rssc-m-wod-movement">{WORKOUT.partA.movementName}</span>
                  </div>
                  <div className="rssc-m-wod-prescription">{WORKOUT.partA.prescription}</div>
                  {WORKOUT.partA.notes && (
                    <p className="rssc-m-wod-cues">{WORKOUT.partA.notes}</p>
                  )}
                </div>
              )}

              {WORKOUT.partB && (
                <div className="rssc-m-wod-part rssc-m-wod-part--b">
                  <div className="rssc-m-wod-part-row">
                    <span className="rssc-m-wod-badge rssc-m-wod-badge--b">B</span>
                    <span className="rssc-m-wod-movement">Conditioning</span>
                  </div>
                  <pre className="rssc-m-wod-partb-text">{WORKOUT.partB}</pre>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Classes (A-02) */}
      <div>
        <div className="rssc-m-section-title">Book a Class</div>
        <div className="rssc-m-classes">
          {CLASSES.map((cls) => {
            const isBooked = booked.has(cls.id);
            const spotsLeft = cls.capacity - cls.booked;
            const isFull = spotsLeft <= 0 && !isBooked;

            return (
              <div key={cls.id} className="rssc-m-class-card">
                <span className="rssc-m-class-time">{cls.time}</span>

                <div className="rssc-m-class-info">
                  <span className="rssc-m-class-name">{cls.name}</span>
                  <span className={`rssc-m-class-meta${spotsLeft === 1 && !isBooked ? " rssc-m-class-spots--low" : isFull ? " rssc-m-class-spots--full" : ""}`}>
                    {cls.coach}
                    {" · "}
                    {isBooked
                      ? `${cls.capacity} spots`
                      : isFull
                        ? "Full"
                        : spotsLeft === 1
                          ? "1 spot left"
                          : `${spotsLeft} spots`}
                  </span>
                </div>

                {isBooked ? (
                  <div className="rssc-m-book-btn rssc-m-book-btn--booked" aria-label="Booked">
                    <Check size={13} strokeWidth={2.5} />
                    Booked
                  </div>
                ) : isFull ? (
                  <button className="rssc-m-book-btn rssc-m-book-btn--full" disabled>
                    Full
                  </button>
                ) : (
                  <button
                    className="rssc-m-book-btn"
                    onClick={() => bookClass(cls.id)}
                    aria-label={`Book ${cls.time} class`}
                  >
                    Book
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}
