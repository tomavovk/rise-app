"use client";

import * as React from "react";

import { MEMBER_PROFILE } from "../data";

const SELF_FLAGS = [
  { id: "pregnant",   label: "Pregnant",             description: "Coaches will scale movements accordingly" },
  { id: "postpartum", label: "Postpartum",            description: "Recovery-aware coaching and load guidance" },
  { id: "injured",    label: "Injured / recovering",  description: "Coaches will check in before class" },
  { id: "high-stress", label: "High stress",          description: "Coaches will keep intensity measured" },
] as const;

type SelfFlagId = typeof SELF_FLAGS[number]["id"];

export default function ProfilePage() {
  const [optedIn,    setOptedIn]    = React.useState(true);
  const [activeFlags, setActiveFlags] = React.useState<Set<SelfFlagId>>(
    new Set(["postpartum"] as SelfFlagId[]) // Sarah Chen's pre-existing flag
  );
  const m = MEMBER_PROFILE;

  function toggleFlag(id: SelfFlagId) {
    setActiveFlags((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }

  return (
    <>
      {/* Hero */}
      <div className="rssc-m-profile-hero">
        <div className="rssc-m-profile-avatar">{m.initials}</div>
        <div className="rssc-m-profile-name">{m.name}</div>
        <div className="rssc-m-profile-tier">{m.membershipType} · {m.status}</div>
      </div>

      {/* Attendance stats */}
      <div>
        <div className="rssc-m-section-title">Attendance</div>
        <div className="rssc-m-profile-stats-grid">
          <div className="rssc-m-stat-cell">
            <span className="rssc-m-stat-value">{m.totalClasses}</span>
            <span className="rssc-m-stat-label">Total classes</span>
          </div>
          <div className="rssc-m-stat-cell">
            <span className="rssc-m-stat-value">{m.classesThisMonth}</span>
            <span className="rssc-m-stat-label">This month</span>
          </div>
          <div className="rssc-m-stat-cell">
            <span className="rssc-m-stat-value">{m.currentStreak}</span>
            <span className="rssc-m-stat-label">Day streak</span>
          </div>
        </div>
      </div>

      {/* Self-select flags (M-04) */}
      <div>
        <div className="rssc-m-section-title">My Flags</div>
        <div className="rssc-m-card" style={{ padding: 0 }}>
          {SELF_FLAGS.map((flag, i) => (
            <label
              key={flag.id}
              className="rssc-m-flag-row"
              style={{ borderTop: i > 0 ? "1px solid #F5F5F3" : "none" }}
            >
              <div className="rssc-m-flag-info">
                <span className="rssc-m-flag-label">{flag.label}</span>
                <span className="rssc-m-flag-desc">{flag.description}</span>
              </div>
              <span className="rssc-m-toggle" aria-label={flag.label}>
                <input
                  type="checkbox"
                  checked={activeFlags.has(flag.id)}
                  onChange={() => toggleFlag(flag.id)}
                />
                <span className="rssc-m-toggle-track" />
              </span>
            </label>
          ))}
        </div>
        <p className="rssc-m-flags-note">Visible only to coaches before class. You control these.</p>
      </div>

      {/* Account info */}
      <div>
        <div className="rssc-m-section-title">Account</div>
        <div className="rssc-m-card">
          <div className="rssc-m-profile-row">
            <span className="rssc-m-profile-label">Email</span>
            <span className="rssc-m-profile-value">{m.email}</span>
          </div>
          <div className="rssc-m-profile-row">
            <span className="rssc-m-profile-label">Member since</span>
            <span className="rssc-m-profile-value">{m.joinDateDisplay}</span>
          </div>
          <div className="rssc-m-profile-row">
            <span className="rssc-m-profile-label">Membership</span>
            <span className="rssc-m-profile-value">{m.membershipType}</span>
          </div>
        </div>
      </div>

      {/* Leaderboard opt-in */}
      <div>
        <div className="rssc-m-section-title">Leaderboard</div>
        <div className="rssc-m-card rssc-m-lb-toggle-card">
          <div className="rssc-m-lb-toggle-info">
            <span className="rssc-m-lb-toggle-title">Show me on the leaderboard</span>
            <span className="rssc-m-lb-toggle-sub">
              {optedIn ? "Your scores are visible to the gym" : "You're hidden from results"}
            </span>
          </div>
          <label className="rssc-m-toggle" aria-label="Show on leaderboard">
            <input
              type="checkbox"
              checked={optedIn}
              onChange={(e) => setOptedIn(e.target.checked)}
            />
            <span className="rssc-m-toggle-track" />
          </label>
        </div>
      </div>

      {/* Membership changes — M-03: no cancel button */}
      <div>
        <div className="rssc-m-section-title">Membership Changes</div>
        <div className="rssc-m-membership-note">
          To request a hold, pause, or any changes to your membership, speak with a staff member at the gym or email{" "}
          <strong>hello@risestronger.ca</strong>. We'll sort it out together.
        </div>
      </div>
    </>
  );
}
