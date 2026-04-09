"use client";

import * as React from "react";

import { Badge } from "@/design-system/components/Badge";
import { Card } from "@/design-system/components/Card";
import { PageHeader, PageLayout } from "@/design-system/patterns/PageLayout";
import { MEMBERS } from "./members/data";

const activeCount   = MEMBERS.filter((m) => m.status === "active").length;
const flaggedCount  = MEMBERS.filter((m) => m.flags.length > 0).length;
const failedCount   = MEMBERS.filter((m) => m.flags.includes("payment-failed")).length;
const newThisMonth  = MEMBERS.filter((m) => m.flags.includes("new")).length;

const STATS = [
  {
    title: "Active Members",
    value: String(activeCount),
    description: `↑ ${newThisMonth} joined this month`,
  },
  {
    title: "Classes Today",
    value: "4",
    description: "Next at 12:00 PM",
  },
  {
    title: "Open Flags",
    value: String(flaggedCount),
    description: "Members to follow up",
  },
  {
    title: "Pending Payments",
    value: String(failedCount),
    description: "Failed this billing cycle",
  },
] as const;

const SCHEDULE = [
  { time: "06:00", name: "CrossFit",  coach: "Mike R.",     booked: 8,  capacity: 12, full: false },
  { time: "09:15", name: "CrossFit",  coach: "Sarah T.",    booked: 12, capacity: 12, full: true  },
  { time: "12:00", name: "Open Gym",  coach: "Mike R.",     booked: 4,  capacity: 12, full: false },
  { time: "17:30", name: "CrossFit",  coach: "Bronwyn K.",  booked: 10, capacity: 12, full: false },
] as const;

const FLAGS = [
  {
    name: "Jordan Mitchell",
    note: "Attendance dropping — 2 classes in last 14 days",
    type: "warning" as const,
  },
  {
    name: "Sarah Chen",
    note: "Postpartum · 3rd class today",
    type: "info" as const,
  },
  {
    name: "Marcus Webb",
    note: "Payment failed · needs follow-up",
    type: "danger" as const,
  },
] as const;

function useGreeting() {
  const [greeting, setGreeting] = React.useState("Good morning");

  React.useEffect(() => {
    const h = new Date().getHours();
    if (h < 12) setGreeting("Good morning");
    else if (h < 17) setGreeting("Good afternoon");
    else setGreeting("Good evening");
  }, []);

  return greeting;
}

export default function AdminHomePage() {
  const greeting = useGreeting();

  return (
    <PageLayout
      header={
        <PageHeader
          title={`${greeting}, Katie`}
          description="Here's what's on today at Rise Stronger."
        />
      }
    >
      <div className="rssc-admin-dashboard-content">
      {/* Stat row */}
      <div className="rssc-admin-stat-grid">
        {STATS.map((stat) => (
          <Card
            key={stat.title}
            variant="stat"
            title={stat.title}
            value={stat.value}
            description={stat.description}
          />
        ))}
      </div>

      {/* Schedule + Flags */}
      <div className="rssc-admin-dashboard-split">
        <Card
          title="Today's Classes"
          headerAction={
            <a href="/admin/classes" className="rssc-admin-card-link">
              View all
            </a>
          }
        >
          <div className="rssc-admin-schedule">
            {SCHEDULE.map((cls) => (
              <div key={cls.time} className="rssc-admin-schedule-row">
                <span className="rssc-admin-schedule-time">{cls.time}</span>
                <div className="rssc-admin-schedule-info">
                  <span className="rssc-admin-schedule-name">{cls.name}</span>
                  <span className="rssc-admin-schedule-coach">{cls.coach}</span>
                </div>
                <div className="rssc-admin-schedule-cap">
                  {cls.full ? (
                    <Badge variant="neutral" size="sm">Full</Badge>
                  ) : (
                    <span className="rssc-admin-schedule-count">
                      {cls.booked}/{cls.capacity}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card
          title="Follow Ups"
          headerAction={
            <a href="/admin/members" className="rssc-admin-card-link">
              View members
            </a>
          }
        >
          <div className="rssc-admin-flag-list">
            {FLAGS.map((flag) => (
              <div key={flag.name} className="rssc-admin-flag-row">
                <div className={`rssc-admin-flag-dot rssc-admin-flag-dot--${flag.type}`} />
                <div className="rssc-admin-flag-info">
                  <span className="rssc-admin-flag-name">{flag.name}</span>
                  <span className="rssc-admin-flag-note">{flag.note}</span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
      </div>
    </PageLayout>
  );
}
