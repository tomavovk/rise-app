"use client";

import * as React from "react";
import { CalendarPlus, ChevronLeft, ChevronRight } from "lucide-react";

import { Badge } from "@/design-system/components/Badge";
import { Button } from "@/design-system/components/Button";
import { PageHeader, PageLayout } from "@/design-system/patterns/PageLayout";

import {
  CLASS_TYPE_LABEL,
  classCountForDate,
  getClassesForDate,
  type GymClass,
} from "./data";
import { AddClassModal } from "./AddClassModal";

import "./classes.css";

// ─── Constants ────────────────────────────────────────────────────────────────

const TODAY = { year: 2026, month: 3, day: 7 }; // April 7, 2026 (month = 0-indexed)
const TODAY_KEY = "2026-04-07";

const MONTH_NAMES = [
  "January","February","March","April","May","June",
  "July","August","September","October","November","December",
];

const DAY_HEADERS = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];

// ─── Calendar helpers ─────────────────────────────────────────────────────────

type CalCell = {
  day: number;
  month: number; // 0-indexed
  year: number;
  isCurrentMonth: boolean;
};

function buildCalGrid(year: number, month: number): CalCell[][] {
  const firstDay    = new Date(year, month, 1);
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const prevDays    = new Date(year, month, 0).getDate();

  // Monday-first offset: 0=Mo…6=Su
  const startOffset = (firstDay.getDay() + 6) % 7;

  const prevMonth = month === 0  ? 11 : month - 1;
  const prevYear  = month === 0  ? year - 1 : year;
  const nextMonth = month === 11 ? 0  : month + 1;
  const nextYear  = month === 11 ? year + 1 : year;

  const cells: CalCell[] = [
    ...Array.from({ length: startOffset }, (_, i) => ({
      day: prevDays - startOffset + i + 1,
      month: prevMonth,
      year: prevYear,
      isCurrentMonth: false,
    })),
    ...Array.from({ length: daysInMonth }, (_, i) => ({
      day: i + 1,
      month,
      year,
      isCurrentMonth: true,
    })),
  ];

  // Pad to complete last week
  let trailing = 0;
  while ((cells.length + trailing) % 7 !== 0) trailing++;
  for (let i = 0; i < trailing; i++) {
    cells.push({ day: i + 1, month: nextMonth, year: nextYear, isCurrentMonth: false });
  }

  const weeks: CalCell[][] = [];
  for (let i = 0; i < cells.length; i += 7) weeks.push(cells.slice(i, i + 7));
  return weeks;
}

function toKey(year: number, month: number, day: number): string {
  return `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

function formatDayHeading(dateKey: string): string {
  const [y, m, d] = dateKey.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("en-US", {
    weekday: "long",
    month:   "long",
    day:     "numeric",
  });
}

function capacityVariant(cls: GymClass): "danger" | "warning" | "neutral" | "success" {
  const ratio = cls.booked / cls.capacity;
  if (ratio >= 1)    return "danger";
  if (ratio >= 0.84) return "warning";
  return "neutral";
}

// ─── Coaching hours helpers ───────────────────────────────────────────────────

function formatDuration(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (h === 0) return `${m}min`;
  if (m === 0) return `${h}h`;
  return `${h}h ${m}min`;
}

function coachingBreakdown(classes: GymClass[]) {
  const map = new Map<string, { minutes: number; count: number }>();
  for (const cls of classes) {
    const prev = map.get(cls.coach) ?? { minutes: 0, count: 0 };
    map.set(cls.coach, { minutes: prev.minutes + cls.durationMin, count: prev.count + 1 });
  }
  return Array.from(map.entries())
    .map(([coach, data]) => ({ coach, ...data }))
    .sort((a, b) => b.minutes - a.minutes);
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function ClassesPage() {
  const [calMonth,      setCalMonth]      = React.useState({ year: TODAY.year, month: TODAY.month });
  const [selectedKey,   setSelectedKey]   = React.useState(TODAY_KEY);
  const [addOpen,       setAddOpen]       = React.useState(false);
  const [localClasses,  setLocalClasses]  = React.useState<GymClass[]>([]);

  const [selY, selM, selD] = selectedKey.split("-").map(Number);
  const baseClasses = getClassesForDate(selY, selM - 1, selD);
  const dayClasses  = [
    ...baseClasses,
    ...localClasses.filter((c) => c.dateKey === selectedKey),
  ].sort((a, b) => a.time.localeCompare(b.time));

  const calGrid = buildCalGrid(calMonth.year, calMonth.month);

  function prevMonth() {
    setCalMonth((p) =>
      p.month === 0
        ? { year: p.year - 1, month: 11 }
        : { year: p.year, month: p.month - 1 }
    );
  }

  function nextMonth() {
    setCalMonth((p) =>
      p.month === 11
        ? { year: p.year + 1, month: 0 }
        : { year: p.year, month: p.month + 1 }
    );
  }

  function handleAddClass(cls: GymClass) {
    setLocalClasses((prev) => [...prev, cls]);
    setSelectedKey(cls.dateKey);
    setCalMonth({ year: parseInt(cls.dateKey.split("-")[0]), month: parseInt(cls.dateKey.split("-")[1]) - 1 });
  }

  return (
    <>
    <PageLayout
      className="rssc-classes-layout"
      header={
        <PageHeader
          title="Classes"
          description={`${MONTH_NAMES[calMonth.month]} ${calMonth.year}`}
          actions={
            <Button
              variant="primary"
              size="md"
              leadingIcon={<CalendarPlus size={16} strokeWidth={1.75} />}
              onClick={() => setAddOpen(true)}
            >
              Add class
            </Button>
          }
        />
      }
    >
      <div className="rssc-classes-split">

        {/* ── Calendar pane ── */}
        <div className="rssc-classes-cal-pane">

          {/* Month navigation */}
          <div className="rssc-cal-nav">
            <button
              className="rssc-cal-nav-btn"
              onClick={prevMonth}
              type="button"
              aria-label="Previous month"
            >
              <ChevronLeft size={16} strokeWidth={1.75} />
            </button>
            <span className="rssc-cal-nav-label">
              {MONTH_NAMES[calMonth.month]} {calMonth.year}
            </span>
            <button
              className="rssc-cal-nav-btn"
              onClick={nextMonth}
              type="button"
              aria-label="Next month"
            >
              <ChevronRight size={16} strokeWidth={1.75} />
            </button>
          </div>

          {/* Day headers */}
          <div className="rssc-cal-grid">
            {DAY_HEADERS.map((h) => (
              <div key={h} className="rssc-cal-day-header">{h}</div>
            ))}
          </div>

          {/* Calendar cells */}
          <div className="rssc-cal-body">
            {calGrid.map((week, wi) => (
              <div key={wi} className="rssc-cal-grid">
                {week.map((cell, ci) => {
                  const key     = toKey(cell.year, cell.month, cell.day);
                  const count   = cell.isCurrentMonth ? classCountForDate(cell.year, cell.month, cell.day) : 0;
                  const isToday = key === TODAY_KEY;
                  const isSel   = key === selectedKey;

                  return (
                    <button
                      key={ci}
                      className={[
                        "rssc-cal-cell",
                        !cell.isCurrentMonth && "rssc-cal-cell--other",
                        isToday && !isSel   && "rssc-cal-cell--today",
                        isSel               && "rssc-cal-cell--selected",
                        count === 0         && cell.isCurrentMonth && "rssc-cal-cell--no-classes",
                      ].filter(Boolean).join(" ")}
                      onClick={() => {
                        setSelectedKey(key);
                        // If clicking an other-month day, navigate to that month
                        if (!cell.isCurrentMonth) {
                          setCalMonth({ year: cell.year, month: cell.month });
                        }
                      }}
                      type="button"
                      aria-label={`${cell.day} ${MONTH_NAMES[cell.month]}${count > 0 ? `, ${count} classes` : ""}`}
                      aria-pressed={isSel}
                    >
                      <span className="rssc-cal-cell-day">{cell.day}</span>
                      {count > 0 && (
                        <span className="rssc-cal-cell-dots" aria-hidden="true">
                          {Array.from({ length: Math.min(count, 4) }).map((_, i) => (
                            <span key={i} className="rssc-cal-dot" />
                          ))}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            ))}
          </div>
        </div>

        {/* ── Day panel ── */}
        <div className="rssc-classes-day-pane">
          <div className="rssc-classes-day-heading">
            <span className="rssc-classes-day-title">{formatDayHeading(selectedKey)}</span>
            <span className="rssc-classes-day-count">
              {dayClasses.length === 0
                ? "No classes"
                : `${dayClasses.length} class${dayClasses.length !== 1 ? "es" : ""}`}
            </span>
          </div>

          {dayClasses.length === 0 ? (
            <div className="rssc-classes-day-empty">
              No classes scheduled for this day.
            </div>
          ) : (
            <>
              <div className="rssc-classes-day-list">
                {dayClasses.map((cls) => (
                  <ClassCard key={cls.id} cls={cls} />
                ))}
              </div>

              {/* Coaching hours */}
              <div className="rssc-classes-coaching">
                <span className="rssc-classes-coaching-label">Coaching hours</span>
                <div className="rssc-classes-coaching-rows">
                  {coachingBreakdown(dayClasses).map(({ coach, minutes, count }) => (
                    <div key={coach} className="rssc-classes-coaching-row">
                      <div className="rssc-classes-coaching-avatar">
                        {coach.split(" ")[0][0]}{coach.split(" ")[1]?.[0] ?? ""}
                      </div>
                      <span className="rssc-classes-coaching-name">{coach}</span>
                      <span className="rssc-classes-coaching-hours">
                        {formatDuration(minutes)}
                      </span>
                      <span className="rssc-classes-coaching-count">
                        {count} class{count !== 1 ? "es" : ""}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>

      </div>
    </PageLayout>

    <AddClassModal
      open={addOpen}
      defaultDateKey={selectedKey}
      onAdd={handleAddClass}
      onClose={() => setAddOpen(false)}
    />
    </>
  );
}

// ─── Class card ───────────────────────────────────────────────────────────────

function ClassCard({ cls }: { cls: GymClass }) {
  const isFull  = cls.booked >= cls.capacity;
  const variant = capacityVariant(cls);

  return (
    <a
      href={`/admin/classes/${cls.id}`}
      className="rssc-classes-day-card"
    >
      <div className="rssc-classes-card-time">{cls.time}</div>

      <div className="rssc-classes-card-body">
        <span className="rssc-classes-card-name">{cls.name}</span>
        <span className="rssc-classes-card-meta">
          {cls.coach} · {cls.durationMin} min
        </span>
      </div>

      <div className="rssc-classes-card-right">
        {cls.recurring && (
          <Badge variant="neutral" size="sm">Recurring</Badge>
        )}
        {cls.waitlist > 0 && (
          <Badge variant="warning" size="sm">+{cls.waitlist}</Badge>
        )}
        <Badge variant={isFull ? "danger" : variant} size="sm">
          {isFull ? "Full" : `${cls.booked}/${cls.capacity}`}
        </Badge>
        <span className="rssc-classes-card-arrow" aria-hidden="true">→</span>
      </div>
    </a>
  );
}
