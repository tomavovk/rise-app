"use client";

import * as React from "react";
import { EyeOff } from "lucide-react";

import { LEADERBOARD_TODAY, TODAY_DISPLAY, type LeaderboardEntry } from "../data";

export default function LeaderboardPage() {
  const [optedIn, setOptedIn] = React.useState(true);

  const sorted = [...LEADERBOARD_TODAY].sort((a, b) => a.partBSeconds - b.partBSeconds);

  return (
    <>
      {/* Opt-in toggle (W-08) */}
      <div>
        <div className="rssc-m-section-title">Visibility</div>
        <div className="rssc-m-card rssc-m-lb-toggle-card">
          <div className="rssc-m-lb-toggle-info">
            <span className="rssc-m-lb-toggle-title">Show me on the leaderboard</span>
            <span className="rssc-m-lb-toggle-sub">
              {optedIn ? "Your scores are visible to the gym" : "You're hidden from the leaderboard"}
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

      {/* Leaderboard */}
      <div>
        <div className="rssc-m-section-title">{TODAY_DISPLAY}</div>
        <div className="rssc-m-card" style={{ padding: 0 }}>

          {optedIn ? (
            <>
              <div className="rssc-m-lb-list">
                {sorted.map((entry, i) => (
                  <LeaderboardRow key={entry.id} entry={entry} rank={i + 1} />
                ))}
              </div>
              <div className="rssc-m-lb-count">{sorted.length} members logged scores today</div>
            </>
          ) : (
            <div className="rssc-m-lb-hidden">
              <EyeOff size={28} strokeWidth={1.5} />
              <span>You're hidden from the leaderboard.</span>
              <span>Toggle visibility above to appear.</span>
            </div>
          )}

        </div>
      </div>
    </>
  );
}

// ─── Row ───────────────────────────────────────────────────────────────────────

function LeaderboardRow({ entry, rank }: { entry: LeaderboardEntry; rank: number }) {
  return (
    <div className={`rssc-m-lb-row${entry.isMe ? " rssc-m-lb-row--me" : ""}`}>
      <span className={`rssc-m-lb-rank${rank <= 3 ? " rssc-m-lb-rank--top" : ""}`}>
        #{rank}
      </span>
      <span className="rssc-m-lb-name">
        {entry.name}
        {entry.isMe && <span className="rssc-m-lb-you">you</span>}
      </span>
      <div className="rssc-m-lb-scores">
        <span className="rssc-m-lb-parta">{entry.partAKg} kg</span>
        <span className="rssc-m-lb-partb">{entry.partBTime}</span>
      </div>
    </div>
  );
}
