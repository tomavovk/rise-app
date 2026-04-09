// ─── Logged-in member ─────────────────────────────────────────────────────────

export const MEMBER_ID = "2";

export const MEMBER_PROFILE = {
  id:               "2",
  name:             "Sarah Chen",
  initials:         "SC",
  email:            "member@member.com",
  membershipType:   "Regular",
  status:           "Active",
  joinDateDisplay:  "January 2026",
  totalClasses:     7,
  classesThisMonth: 4,
  attendanceRate:   57,
  currentStreak:    3,
};

// ─── Personal records ──────────────────────────────────────────────────────────

export type PR = {
  movementId:   string;
  movementName: string;
  valueKg:      number;
  display:      string;
  dateDisplay:  string;
};

export const PERSONAL_RECORDS: PR[] = [
  { movementId: "m-001", movementName: "Back Squat",   valueKg: 52.5, display: "52.5 kg", dateDisplay: "Feb 18" },
  { movementId: "m-004", movementName: "Deadlift",     valueKg: 67.5, display: "67.5 kg", dateDisplay: "Mar 12" },
  { movementId: "m-006", movementName: "Bench Press",  valueKg: 35,   display: "35 kg",   dateDisplay: "Mar 3"  },
  { movementId: "m-007", movementName: "Strict Press", valueKg: 27.5, display: "27.5 kg", dateDisplay: "Feb 25" },
  { movementId: "m-009", movementName: "Power Clean",  valueKg: 42.5, display: "42.5 kg", dateDisplay: "Mar 19" },
];

// ─── Leaderboard for today (Apr 9 — Deadlift + 21-15-9 Thrusters/Burpees) ────

export type LeaderboardEntry = {
  id:             string;
  name:           string;
  partAKg:        number;
  partBTime:      string;  // "7:42"
  partBSeconds:   number;  // for sort
  isMe:           boolean;
};

export const LEADERBOARD_TODAY: LeaderboardEntry[] = [
  { id: "1",  name: "Jordan M.",  partAKg: 125,  partBTime: "7:42",  partBSeconds: 462, isMe: false },
  { id: "3",  name: "Marcus W.",  partAKg: 120,  partBTime: "8:15",  partBSeconds: 495, isMe: false },
  { id: "7",  name: "James O.",   partAKg: 117.5, partBTime: "9:03", partBSeconds: 543, isMe: false },
  { id: "4",  name: "Priya N.",   partAKg: 82.5, partBTime: "9:47",  partBSeconds: 587, isMe: false },
  { id: "2",  name: "Sarah Chen", partAKg: 67.5, partBTime: "10:15", partBSeconds: 615, isMe: true  },
  { id: "6",  name: "Elena V.",   partAKg: 65,   partBTime: "11:30", partBSeconds: 690, isMe: false },
  { id: "12", name: "Aoife K.",   partAKg: 60,   partBTime: "12:18", partBSeconds: 738, isMe: false },
  { id: "11", name: "Mike R.",    partAKg: 130,  partBTime: "13:44", partBSeconds: 824, isMe: false },
];

// ─── Today constants ───────────────────────────────────────────────────────────

export const TODAY_KEY       = "2026-04-09";
export const TODAY_DISPLAY   = "Wednesday, April 9";
export const TODAY_SHORT     = "Apr 9";
export const CURRENT_BLOCK   = { number: 2, focus: "Strength", progressPct: 52 };
