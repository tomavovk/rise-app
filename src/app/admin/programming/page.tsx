"use client";

import * as React from "react";
import { ChevronLeft, ChevronRight, Dumbbell, MessageSquare, Plus } from "lucide-react";

import { Badge } from "@/design-system/components/Badge";
import { Button } from "@/design-system/components/Button";
import { Input } from "@/design-system/components/Input";
import { Select } from "@/design-system/components/Select";
import { Tabs } from "@/design-system/components/Tabs";
import { PageHeader, PageLayout } from "@/design-system/patterns/PageLayout";

import {
  BLOCKS,
  CATEGORY_BADGE_VARIANT,
  CATEGORY_LABEL,
  FOCUS_DESCRIPTION,
  FOCUS_LABEL,
  MOVEMENTS,
  getCurrentBlock,
  getWorkoutForDate,
  type Movement,
  type MovementCategory,
  type ProgrammingBlock,
  type Workout,
} from "./data";
import { AddMovementModal } from "./AddMovementModal";
import { WorkoutModal } from "./WorkoutModal";

import "./programming.css";

// ─── Constants ─────────────────────────────────────────────────────────────────

const TODAY_KEY = "2026-04-07";

const MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
// Monday-first (index 0 = Mon … 6 = Sun) — matches app universe where Apr 7 is Monday
const DOW_SHORT = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const DOW_FULL  = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

const PAGE_TABS = [
  { id: "workouts",  label: "Workouts" },
  { id: "blocks",    label: "Blocks" },
  { id: "movements", label: "Movements" },
];

// ─── Date helpers ──────────────────────────────────────────────────────────────

function getMondayOf(dateKey: string): Date {
  const [y, m, d] = dateKey.split("-").map(Number);
  const date = new Date(y, m - 1, d);
  const dow = date.getDay();
  date.setDate(date.getDate() + (dow === 0 ? -6 : 1 - dow));
  return date;
}

function addDays(date: Date, n: number): Date {
  const d = new Date(date);
  d.setDate(d.getDate() + n);
  return d;
}

function toKey(date: Date): string {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

function formatWeekLabel(monday: Date): string {
  const sunday = addDays(monday, 6);
  const mStr = `${MONTH_NAMES[monday.getMonth()]} ${monday.getDate()}`;
  const sStr =
    sunday.getMonth() === monday.getMonth()
      ? `${sunday.getDate()}, ${sunday.getFullYear()}`
      : `${MONTH_NAMES[sunday.getMonth()]} ${sunday.getDate()}, ${sunday.getFullYear()}`;
  return `${mStr} – ${sStr}`;
}

// ─── Page ──────────────────────────────────────────────────────────────────────

export default function ProgrammingPage() {
  const currentBlock = getCurrentBlock();

  const [activeTab,   setActiveTab]   = React.useState("workouts");
  // Apr 7 is Monday in the app's universe (matches classes mock data convention)
  const [weekStart,   setWeekStart]   = React.useState(() => new Date(2026, 3, 7));
  const [localWorkouts, setLocalWorkouts] = React.useState<Workout[]>([]);

  const [workoutModalOpen, setWorkoutModalOpen] = React.useState(false);
  const [selectedDateKey,  setSelectedDateKey]  = React.useState<string | null>(null);

  const [localMovements,    setLocalMovements]    = React.useState<Movement[]>(MOVEMENTS);
  const [movementSearch,    setMovementSearch]    = React.useState("");
  const [categoryFilter,    setCategoryFilter]    = React.useState("");
  const [movementModalOpen, setMovementModalOpen] = React.useState(false);
  const [editingMovement,   setEditingMovement]   = React.useState<Movement | null>(null);

  const weekDays = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));

  function getWorkout(dateKey: string): Workout | undefined {
    return localWorkouts.find((w) => w.dateKey === dateKey) ?? getWorkoutForDate(dateKey);
  }

  function handleOpenWorkoutModal(dateKey: string) {
    setSelectedDateKey(dateKey);
    setWorkoutModalOpen(true);
  }

  function handleSaveWorkout(workout: Workout) {
    setLocalWorkouts((prev) => [...prev.filter((w) => w.dateKey !== workout.dateKey), workout]);
  }

  function handleSaveMovement(movement: Movement) {
    setLocalMovements((prev) => {
      const idx = prev.findIndex((m) => m.id === movement.id);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = movement;
        return next;
      }
      return [...prev, movement];
    });
  }

  const filteredMovements = localMovements.filter((m) => {
    if (m.archived) return false;
    const matchSearch   = !movementSearch  || m.name.toLowerCase().includes(movementSearch.toLowerCase());
    const matchCategory = !categoryFilter  || m.category === categoryFilter;
    return matchSearch && matchCategory;
  });

  const selectedWorkout = selectedDateKey ? (getWorkout(selectedDateKey) ?? null) : null;

  return (
    <>
      <PageLayout
        className="rssc-prog-layout"
        header={
          <PageHeader
            title="Programming"
            description={`Gym-wide · Block ${currentBlock.number} · ${FOCUS_LABEL[currentBlock.focus]} · ${currentBlock.dateRange}`}
            actions={
              <Button
                variant="primary"
                size="md"
                leadingIcon={<Dumbbell size={16} strokeWidth={1.75} />}
                onClick={() => handleOpenWorkoutModal(TODAY_KEY)}
              >
                Build workout
              </Button>
            }
          />
        }
      >
        {/* Tabs bar */}
        <div className="rssc-prog-tabs-bar">
          <Tabs items={PAGE_TABS} value={activeTab} onValueChange={setActiveTab} />
        </div>

        {/* ── Workouts tab ── */}
        {activeTab === "workouts" && (
          <WorkoutsTab
            weekStart={weekStart}
            weekDays={weekDays}
            getWorkout={getWorkout}
            onPrevWeek={() => setWeekStart((d) => addDays(d, -7))}
            onNextWeek={() => setWeekStart((d) => addDays(d, 7))}
            onOpenModal={handleOpenWorkoutModal}
          />
        )}

        {/* ── Blocks tab ── */}
        {activeTab === "blocks" && <BlocksTab blocks={BLOCKS} />}

        {/* ── Movements tab ── */}
        {activeTab === "movements" && (
          <MovementsTab
            movements={filteredMovements}
            totalCount={localMovements.filter((m) => !m.archived).length}
            search={movementSearch}
            onSearchChange={setMovementSearch}
            categoryFilter={categoryFilter}
            onCategoryChange={setCategoryFilter}
            onAdd={() => { setEditingMovement(null); setMovementModalOpen(true); }}
            onEdit={(m) => { setEditingMovement(m); setMovementModalOpen(true); }}
          />
        )}
      </PageLayout>

      <WorkoutModal
        open={workoutModalOpen}
        dateKey={selectedDateKey}
        workout={selectedWorkout}
        onClose={() => setWorkoutModalOpen(false)}
        onSave={handleSaveWorkout}
      />

      <AddMovementModal
        open={movementModalOpen}
        movement={editingMovement}
        onClose={() => setMovementModalOpen(false)}
        onSave={handleSaveMovement}
      />
    </>
  );
}

// ─── Workouts tab ──────────────────────────────────────────────────────────────

function WorkoutsTab({
  getWorkout,
  onNextWeek,
  onOpenModal,
  onPrevWeek,
  weekDays,
  weekStart,
}: {
  getWorkout: (key: string) => Workout | undefined;
  onNextWeek: () => void;
  onOpenModal: (dateKey: string) => void;
  onPrevWeek: () => void;
  weekDays: Date[];
  weekStart: Date;
}) {
  return (
    <div className="rssc-prog-card">
      {/* Week navigator */}
      <div className="rssc-prog-week-nav">
        <button
          className="rssc-cal-nav-btn"
          onClick={onPrevWeek}
          type="button"
          aria-label="Previous week"
        >
          <ChevronLeft size={16} strokeWidth={1.75} />
        </button>
        <span className="rssc-prog-week-label">{formatWeekLabel(weekStart)}</span>
        <button
          className="rssc-cal-nav-btn"
          onClick={onNextWeek}
          type="button"
          aria-label="Next week"
        >
          <ChevronRight size={16} strokeWidth={1.75} />
        </button>
      </div>

      {/* Day rows */}
      <div className="rssc-prog-week-rows">
        {weekDays.map((date, i) => {
          const key     = toKey(date);
          const workout = getWorkout(key);
          const dow     = i; // 0=Mon … 6=Sun (week-relative, not JS getDay)
          const isToday = key === TODAY_KEY;

          return (
            <WorkoutRow
              key={key}
              date={date}
              dateKey={key}
              dow={dow}
              isToday={isToday}
              workout={workout}
              onOpen={() => onOpenModal(key)}
            />
          );
        })}
      </div>
    </div>
  );
}

function WorkoutRow({
  date,
  dateKey,
  dow,
  isToday,
  onOpen,
  workout,
}: {
  date: Date;
  dateKey: string;
  dow: number;
  isToday: boolean;
  onOpen: () => void;
  workout: Workout | undefined;
}) {
  const isEmpty  = !workout;
  const isRest   = workout?.isRestDay === true;
  const hasPartA = !isRest && workout?.partA;
  const hasPartB = !isRest && workout?.partB;

  return (
    <div
      className={[
        "rssc-prog-row",
        isToday && "rssc-prog-row--today",
        isRest  && "rssc-prog-row--rest",
        isEmpty && "rssc-prog-row--empty",
      ].filter(Boolean).join(" ")}
    >
      {/* Day label */}
      <div className="rssc-prog-row-day">
        <span className="rssc-prog-row-dow">{DOW_SHORT[dow]}</span>
        <span className={`rssc-prog-row-date${isToday ? " rssc-prog-row-date--today" : ""}`}>
          {MONTH_NAMES[date.getMonth()].slice(0, 3)} {date.getDate()}
        </span>
      </div>

      {/* Workout content */}
      <div className="rssc-prog-row-content">
        {isRest ? (
          <span className="rssc-prog-row-rest-label">Rest day</span>
        ) : isEmpty ? (
          <span className="rssc-prog-row-empty-label">No workout scheduled</span>
        ) : (
          <>
            {hasPartA && (
              <div className="rssc-prog-row-part-a">
                <span className="rssc-prog-part-badge">A</span>
                <span className="rssc-prog-row-movement">{workout!.partA!.movementName}</span>
                <span className="rssc-prog-row-prescription">{workout!.partA!.prescription}</span>
              </div>
            )}
            {!hasPartA && hasPartB && (
              <div className="rssc-prog-row-part-a">
                <span className="rssc-prog-part-badge rssc-prog-part-badge--b">B</span>
                <span className="rssc-prog-row-movement">Conditioning only</span>
              </div>
            )}
            {hasPartB && (
              <p className="rssc-prog-row-part-b">
                {workout!.partB!.split("\n")[0]}
                {workout!.partB!.includes("\n") && (
                  <span className="rssc-prog-row-more"> …</span>
                )}
              </p>
            )}
            {workout?.coachingNotes && (
              <div className="rssc-prog-row-coach-note">
                <MessageSquare size={11} strokeWidth={1.75} className="rssc-prog-row-coach-note-icon" />
                <span className="rssc-prog-row-coach-note-text">
                  {workout.coachingNotes.split("\n")[0]}
                </span>
              </div>
            )}
          </>
        )}
      </div>

      {/* Action */}
      <div className="rssc-prog-row-action">
        {isEmpty ? (
          <button
            className="rssc-prog-row-add-btn"
            onClick={onOpen}
            type="button"
            aria-label={`Add workout for ${DOW_FULL[dow]}, ${MONTH_NAMES[date.getMonth()]} ${date.getDate()}`}
          >
            <Plus size={13} strokeWidth={2.25} />
            Add
          </button>
        ) : (
          <button
            className="rssc-prog-row-edit-btn"
            onClick={onOpen}
            type="button"
            aria-label={`Edit workout for ${DOW_FULL[dow]}`}
          >
            Edit →
          </button>
        )}
      </div>
    </div>
  );
}

// ─── Blocks tab ────────────────────────────────────────────────────────────────

function BlocksTab({ blocks }: { blocks: ProgrammingBlock[] }) {
  return (
    <div className="rssc-prog-blocks-grid">
      {blocks.map((block) => (
        <BlockCard key={block.id} block={block} />
      ))}
    </div>
  );
}

function BlockCard({ block }: { block: ProgrammingBlock }) {
  const isCurrent  = block.status === "current";
  const isPast     = block.status === "past";
  const isUpcoming = block.status === "upcoming";

  return (
    <div
      className={[
        "rssc-prog-block-card",
        isCurrent  && "rssc-prog-block-card--current",
        isPast     && "rssc-prog-block-card--past",
      ].filter(Boolean).join(" ")}
    >
      {/* Block header */}
      <div className="rssc-prog-block-header">
        <span className="rssc-prog-block-number">Block {block.number}</span>
        {isCurrent  && <Badge variant="info"    size="sm" dot>Current</Badge>}
        {isPast     && <Badge variant="neutral" size="sm">Completed</Badge>}
      </div>

      {/* Focus */}
      <div className="rssc-prog-block-focus">{FOCUS_LABEL[block.focus]}</div>
      <div className="rssc-prog-block-description">{FOCUS_DESCRIPTION[block.focus]}</div>
      <div className="rssc-prog-block-range">{block.dateRange}</div>

      {/* Progress / status */}
      {isCurrent && typeof block.progressPct === "number" && (
        <div className="rssc-prog-block-progress">
          <div className="rssc-prog-block-progress-track">
            <div
              className="rssc-prog-block-progress-fill"
              style={{ width: `${block.progressPct}%` }}
            />
          </div>
          <span className="rssc-prog-block-progress-label">{block.progressPct}% complete</span>
        </div>
      )}

      {isPast && (
        <div className="rssc-prog-block-status-note">All workouts logged</div>
      )}

      {isUpcoming && (
        <div className="rssc-prog-block-status-note rssc-prog-block-status-note--upcoming">
          Starts {block.dateRange.split(" – ")[0]}
        </div>
      )}

      {/* Key movements */}
      <div className="rssc-prog-block-movements">
        {block.keyMovements.map((m) => (
          <span key={m} className="rssc-prog-block-chip">{m}</span>
        ))}
      </div>
    </div>
  );
}

// ─── Movements tab ─────────────────────────────────────────────────────────────

function MovementsTab({
  categoryFilter,
  movements,
  onAdd,
  onCategoryChange,
  onEdit,
  onSearchChange,
  search,
  totalCount,
}: {
  categoryFilter: string;
  movements: Movement[];
  onAdd: () => void;
  onCategoryChange: (v: string) => void;
  onEdit: (m: Movement) => void;
  onSearchChange: (v: string) => void;
  search: string;
  totalCount: number;
}) {
  const categoryOptions = (Object.keys(CATEGORY_LABEL) as MovementCategory[]).map((k) => ({
    value: k,
    label: CATEGORY_LABEL[k],
  }));

  return (
    <div className="rssc-prog-movements-wrap">
      {/* Toolbar */}
      <div className="rssc-prog-movements-toolbar">
        <Input
          variant="search"
          inputSize="sm"
          placeholder="Search movements…"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          onClear={() => onSearchChange("")}
          style={{ width: 220 }}
        />
        <Select
          inputSize="sm"
          placeholder="All categories"
          value={categoryFilter}
          onValueChange={(v) => onCategoryChange(v as string)}
          options={categoryOptions}
        />
        <div className="rssc-prog-toolbar-spacer" />
        <Button
          variant="secondary"
          size="sm"
          leadingIcon={<Plus size={14} strokeWidth={2} />}
          onClick={onAdd}
        >
          Add movement
        </Button>
      </div>

      {/* Table */}
      <div className="rssc-prog-movements-table">
        <div className="rssc-table__scroll">
          <table>
            <thead>
              <tr>
                <th>Movement</th>
                <th>Category</th>
                <th>Used in</th>
                <th aria-label="Actions" />
              </tr>
            </thead>
            <tbody>
              {movements.length === 0 ? (
                <tr>
                  <td colSpan={4}>
                    <div className="rssc-prog-movements-empty">
                      {search || categoryFilter
                        ? "No movements match your filters."
                        : "No movements yet. Add the first one."}
                    </div>
                  </td>
                </tr>
              ) : (
                movements.map((m) => (
                  <tr key={m.id} onClick={() => onEdit(m)}>
                    <td>
                      <span className="rssc-prog-movement-name">{m.name}</span>
                    </td>
                    <td>
                      <Badge variant={CATEGORY_BADGE_VARIANT[m.category]} size="sm">
                        {CATEGORY_LABEL[m.category]}
                      </Badge>
                    </td>
                    <td>
                      <span className="rssc-prog-movement-usage">
                        {m.usageCount} workout{m.usageCount !== 1 ? "s" : ""}
                      </span>
                    </td>
                    <td>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={(e) => { e.stopPropagation(); onEdit(m); }}
                      >
                        Edit
                      </Button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        <div className="rssc-prog-movements-footer">
          <span className="rssc-members-count">
            {movements.length} of {totalCount} movement{totalCount !== 1 ? "s" : ""}
          </span>
        </div>
      </div>
    </div>
  );
}
