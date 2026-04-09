"use client";

import * as React from "react";
import { Check, Trophy } from "lucide-react";

import { getWorkoutForDate } from "../../admin/programming/data";
import { PERSONAL_RECORDS, TODAY_KEY, TODAY_SHORT, type PR } from "../data";

const WORKOUT = getWorkoutForDate(TODAY_KEY);

// Deadlift PR for today
const DEADLIFT_PR = PERSONAL_RECORDS.find((p) => p.movementId === "m-004")!;

export default function ScoresPage() {
  const [weightKg,  setWeightKg]  = React.useState("");
  const [timeMins,  setTimeMins]  = React.useState("");
  const [timeSecs,  setTimeSecs]  = React.useState("");
  const [saved,     setSaved]     = React.useState(false);
  const [newPR,     setNewPR]     = React.useState(false);
  const [localPRs,  setLocalPRs]  = React.useState<PR[]>(PERSONAL_RECORDS);

  const weightNum  = parseFloat(weightKg) || 0;
  const isPRWeight = weightNum > DEADLIFT_PR.valueKg;
  const canSave    = weightKg !== "" || (timeMins !== "" || timeSecs !== "");

  function handleSave() {
    if (!canSave) return;

    if (isPRWeight) {
      setNewPR(true);
      setLocalPRs((prev) =>
        prev.map((p) =>
          p.movementId === "m-004"
            ? { ...p, valueKg: weightNum, display: `${weightNum} kg`, dateDisplay: TODAY_SHORT }
            : p
        )
      );
    }
    setSaved(true);
  }

  function handleLogAnother() {
    setWeightKg("");
    setTimeMins("");
    setTimeSecs("");
    setSaved(false);
  }

  return (
    <>
      {/* Log score (W-06) */}
      <div>
        <div className="rssc-m-section-title">Log Today's Score</div>
        <div className="rssc-m-card">
          {saved ? (
            <SavedState newPR={newPR} weightKg={weightKg} timeMins={timeMins} timeSecs={timeSecs} onLogAnother={handleLogAnother} />
          ) : (
            <ScoreForm
              workout={WORKOUT ?? null}
              weightKg={weightKg}
              timeMins={timeMins}
              timeSecs={timeSecs}
              isPRWeight={isPRWeight}
              currentPR={DEADLIFT_PR}
              canSave={canSave}
              onWeightChange={setWeightKg}
              onTimeMinsChange={setTimeMins}
              onTimeSecsChange={setTimeSecs}
              onSave={handleSave}
            />
          )}
        </div>
      </div>

      {/* PR tracking (W-07) */}
      <div>
        <div className="rssc-m-section-title">Personal Records</div>
        <div className="rssc-m-card" style={{ padding: 0 }}>
          <div className="rssc-m-pr-list">
            {localPRs.map((pr) => {
              const isNew = newPR && pr.movementId === "m-004";
              return (
                <div key={pr.movementId} className={`rssc-m-pr-row${isNew ? " rssc-m-pr-row--new" : ""}`}>
                  <span className="rssc-m-pr-movement">{pr.movementName}</span>
                  <span className={`rssc-m-pr-value${isNew ? " rssc-m-pr-value--new" : ""}`}>
                    {pr.display}
                    {isNew && " 🏆"}
                  </span>
                  <span className="rssc-m-pr-date">{pr.dateDisplay}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
}

// ─── Score form ────────────────────────────────────────────────────────────────

function ScoreForm({
  canSave,
  currentPR,
  isPRWeight,
  onSave,
  onTimeMinsChange,
  onTimeSecsChange,
  onWeightChange,
  timeMins,
  timeSecs,
  weightKg,
  workout,
}: {
  canSave: boolean;
  currentPR: PR;
  isPRWeight: boolean;
  onSave: () => void;
  onTimeMinsChange: (v: string) => void;
  onTimeSecsChange: (v: string) => void;
  onWeightChange: (v: string) => void;
  timeMins: string;
  timeSecs: string;
  weightKg: string;
  workout: ReturnType<typeof getWorkoutForDate> | null;
}) {
  return (
    <>
      {workout?.partA && (
        <div className="rssc-m-score-part">
          <div className="rssc-m-score-part-label">
            <span className="rssc-m-wod-badge">A</span>
            Part A
          </div>
          <div className="rssc-m-score-movement">{workout.partA.movementName}</div>
          <div className="rssc-m-score-input-row">
            <input
              className="rssc-m-score-input rssc-m-score-input--wide"
              type="text"
              inputMode="decimal"
              placeholder="0"
              value={weightKg}
              onChange={(e) => onWeightChange(e.target.value)}
              aria-label="Weight in kg"
            />
            <span className="rssc-m-score-input-unit">kg</span>
          </div>
          <div className={`rssc-m-pr-hint${isPRWeight ? " rssc-m-pr-hint--new" : ""}`}>
            {isPRWeight
              ? `New PR! Current: ${currentPR.display}`
              : `Current PR: ${currentPR.display} · ${currentPR.dateDisplay}`}
          </div>
        </div>
      )}

      {workout?.partB && (
        <div className="rssc-m-score-part">
          <div className="rssc-m-score-part-label">
            <span className="rssc-m-wod-badge rssc-m-wod-badge--b">B</span>
            For time
          </div>
          <div className="rssc-m-time-inputs">
            <input
              className="rssc-m-score-input"
              type="text"
              inputMode="numeric"
              placeholder="0"
              value={timeMins}
              onChange={(e) => onTimeMinsChange(e.target.value)}
              aria-label="Minutes"
            />
            <span className="rssc-m-time-sep">:</span>
            <input
              className="rssc-m-score-input"
              type="text"
              inputMode="numeric"
              placeholder="00"
              value={timeSecs}
              onChange={(e) => onTimeSecsChange(e.target.value)}
              aria-label="Seconds"
            />
            <span className="rssc-m-score-input-unit">min : sec</span>
          </div>
        </div>
      )}

      <button className="rssc-m-save-btn" onClick={onSave} disabled={!canSave}>
        Save score
      </button>
    </>
  );
}

// ─── Saved state ───────────────────────────────────────────────────────────────

function SavedState({
  newPR,
  onLogAnother,
  timeMins,
  timeSecs,
  weightKg,
}: {
  newPR: boolean;
  onLogAnother: () => void;
  timeMins: string;
  timeSecs: string;
  weightKg: string;
}) {
  return (
    <div className="rssc-m-score-saved">
      <div className="rssc-m-score-saved-icon">
        <Check size={22} strokeWidth={2.5} />
      </div>
      <div className="rssc-m-score-saved-title">Score logged</div>
      <div className="rssc-m-score-saved-sub">
        {[weightKg && `${weightKg} kg`, (timeMins || timeSecs) && `${timeMins || "0"}:${(timeSecs || "0").padStart(2, "0")}`]
          .filter(Boolean)
          .join(" · ")}
      </div>

      {newPR && (
        <div className="rssc-m-pr-banner">
          <Trophy size={16} strokeWidth={2} />
          New personal record on Deadlift!
        </div>
      )}

      <button
        className="rssc-m-save-btn"
        style={{ marginTop: 8, background: "#F5F5F3", color: "#6B6963" }}
        onClick={onLogAnother}
      >
        Log another
      </button>
    </div>
  );
}
