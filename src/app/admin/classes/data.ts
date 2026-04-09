import type { MemberFlag } from "../members/data";

// ─── Types ────────────────────────────────────────────────────────────────────

export type ClassType  = "crossfit" | "open-gym";
export type DayOfWeek  = "mon" | "tue" | "wed" | "thu" | "fri" | "sat" | "sun";

export type RosterEntry = {
  memberId: string | null;
  name: string;
  flags: MemberFlag[];
  checkedIn: boolean;
  waitlisted: boolean;
};

export type GymClass = {
  id: string;
  dateKey: string;    // "2026-04-07"
  name: string;
  type: ClassType;
  day: DayOfWeek;
  date: string;        // "Apr 7"
  time: string;        // "06:00"
  durationMin: number;
  coach: string;
  capacity: number;
  booked: number;
  waitlist: number;
  recurring: boolean;
  roster: RosterEntry[];
};

// ─── Display config ────────────────────────────────────────────────────────────

export const CLASS_TYPE_LABEL: Record<ClassType, string> = {
  crossfit:   "CrossFit",
  "open-gym": "Open Gym",
};

export const COACHES = ["Mike R.", "Sarah T.", "Bronwyn K."] as const;

// ─── Weekly recurring schedule template ───────────────────────────────────────

type ClassTemplate = {
  name: string;
  type: ClassType;
  time: string;
  durationMin: number;
  coach: string;
  capacity: number;
  typicalBooked: number;
};

const WEEKLY_SCHEDULE: Record<DayOfWeek, ClassTemplate[]> = {
  mon: [
    { name: "CrossFit", type: "crossfit",  time: "06:00", durationMin: 60, coach: "Mike R.",     capacity: 12, typicalBooked: 8  },
    { name: "CrossFit", type: "crossfit",  time: "09:15", durationMin: 60, coach: "Sarah T.",    capacity: 12, typicalBooked: 10 },
    { name: "Open Gym", type: "open-gym",  time: "12:00", durationMin: 90, coach: "Mike R.",     capacity: 12, typicalBooked: 4  },
    { name: "CrossFit", type: "crossfit",  time: "17:30", durationMin: 60, coach: "Bronwyn K.",  capacity: 12, typicalBooked: 10 },
  ],
  tue: [
    { name: "CrossFit", type: "crossfit",  time: "06:00", durationMin: 60, coach: "Sarah T.",    capacity: 12, typicalBooked: 6  },
    { name: "Open Gym", type: "open-gym",  time: "12:00", durationMin: 90, coach: "Mike R.",     capacity: 12, typicalBooked: 3  },
    { name: "CrossFit", type: "crossfit",  time: "17:30", durationMin: 60, coach: "Mike R.",     capacity: 12, typicalBooked: 9  },
    { name: "CrossFit", type: "crossfit",  time: "19:00", durationMin: 60, coach: "Bronwyn K.",  capacity: 12, typicalBooked: 7  },
  ],
  wed: [
    { name: "CrossFit", type: "crossfit",  time: "06:00", durationMin: 60, coach: "Bronwyn K.",  capacity: 12, typicalBooked: 11 },
    { name: "CrossFit", type: "crossfit",  time: "09:15", durationMin: 60, coach: "Mike R.",     capacity: 12, typicalBooked: 5  },
    { name: "Open Gym", type: "open-gym",  time: "12:00", durationMin: 90, coach: "Sarah T.",    capacity: 12, typicalBooked: 6  },
    { name: "CrossFit", type: "crossfit",  time: "17:30", durationMin: 60, coach: "Sarah T.",    capacity: 12, typicalBooked: 8  },
  ],
  thu: [
    { name: "CrossFit", type: "crossfit",  time: "06:00", durationMin: 60, coach: "Mike R.",     capacity: 12, typicalBooked: 9  },
    { name: "Open Gym", type: "open-gym",  time: "12:00", durationMin: 90, coach: "Bronwyn K.",  capacity: 12, typicalBooked: 5  },
    { name: "CrossFit", type: "crossfit",  time: "17:30", durationMin: 60, coach: "Sarah T.",    capacity: 12, typicalBooked: 11 },
    { name: "CrossFit", type: "crossfit",  time: "19:00", durationMin: 60, coach: "Mike R.",     capacity: 12, typicalBooked: 10 },
  ],
  fri: [
    { name: "CrossFit", type: "crossfit",  time: "06:00", durationMin: 60, coach: "Sarah T.",    capacity: 12, typicalBooked: 7  },
    { name: "CrossFit", type: "crossfit",  time: "09:15", durationMin: 60, coach: "Bronwyn K.",  capacity: 12, typicalBooked: 12 },
    { name: "Open Gym", type: "open-gym",  time: "12:00", durationMin: 90, coach: "Mike R.",     capacity: 12, typicalBooked: 8  },
    { name: "CrossFit", type: "crossfit",  time: "17:30", durationMin: 60, coach: "Mike R.",     capacity: 12, typicalBooked: 9  },
  ],
  sat: [
    { name: "CrossFit", type: "crossfit",  time: "09:00", durationMin: 75, coach: "Bronwyn K.",  capacity: 16, typicalBooked: 14 },
  ],
  sun: [],
};

const DOW_KEYS: DayOfWeek[] = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];

function toDateKey(year: number, month: number, day: number): string {
  return `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

function toDateDisplay(month: number, day: number): string {
  const NAMES = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  return `${NAMES[month]} ${day}`;
}

// ─── Detailed mock data (current week Apr 7–12) ───────────────────────────────

export const CLASSES: GymClass[] = [

  // ── Monday Apr 7 ──────────────────────────────────────────────────────────

  {
    id: "mon-0600",
    dateKey: "2026-04-07",
    name: "CrossFit", type: "crossfit", day: "mon", date: "Apr 7",
    time: "06:00", durationMin: 60, coach: "Mike R.", capacity: 12, booked: 8, waitlist: 0,
    roster: [
      { memberId: "7",  name: "James Okafor",   flags: [],                checkedIn: true  },
      { memberId: "3",  name: "Marcus Webb",    flags: ["payment-failed"], checkedIn: true  },
      { memberId: "11", name: "Mike Ruiz",      flags: [],                checkedIn: true  },
      { memberId: "9",  name: "Raj Patel",      flags: [],                checkedIn: true  },
      { memberId: null, name: "Chris Hallett",  flags: [],                checkedIn: true  },
      { memberId: null, name: "Dana Pierce",    flags: [],                checkedIn: false },
      { memberId: "8",  name: "Mia Thornton",   flags: ["injured"],       checkedIn: true  },
      { memberId: null, name: "Owen Park",      flags: [],                checkedIn: false },
    ],
    waitlisted: false,
  } as unknown as GymClass,

  {
    id: "mon-0915",
    dateKey: "2026-04-07",
    name: "CrossFit", type: "crossfit", day: "mon", date: "Apr 7",
    time: "09:15", durationMin: 60, coach: "Sarah T.", capacity: 12, booked: 12, waitlist: 2,
    roster: [
      { memberId: "2",  name: "Sarah Chen",      flags: ["postpartum", "new"], checkedIn: true  },
      { memberId: "6",  name: "Elena Vasquez",   flags: ["pregnant"],          checkedIn: true  },
      { memberId: "4",  name: "Priya Nair",      flags: ["new"],               checkedIn: true  },
      { memberId: "12", name: "Aoife Kelly",     flags: ["new"],               checkedIn: false },
      { memberId: "1",  name: "Jordan Mitchell", flags: ["at-risk"],           checkedIn: true  },
      { memberId: null, name: "Sam Donovan",     flags: [],                    checkedIn: true  },
      { memberId: null, name: "Lily Torres",     flags: [],                    checkedIn: true  },
      { memberId: null, name: "Ben Frost",       flags: [],                    checkedIn: false },
      { memberId: null, name: "Anna Kowalski",   flags: [],                    checkedIn: true  },
      { memberId: null, name: "Felix Grant",     flags: [],                    checkedIn: true  },
      { memberId: null, name: "Marta Silva",     flags: [],                    checkedIn: true  },
      { memberId: null, name: "Hugo Lambert",    flags: [],                    checkedIn: false },
      // waitlisted
      { memberId: null, name: "Kevin Walsh",     flags: [],                    checkedIn: false, waitlisted: true },
      { memberId: null, name: "Diane Nguyen",    flags: [],                    checkedIn: false, waitlisted: true },
    ],
    waitlisted: false,
  } as unknown as GymClass,

  {
    id: "mon-1200",
    dateKey: "2026-04-07",
    name: "Open Gym", type: "open-gym", day: "mon", date: "Apr 7",
    time: "12:00", durationMin: 90, coach: "Mike R.", capacity: 12, booked: 4, waitlist: 0,
    roster: [
      { memberId: "9",  name: "Raj Patel",     flags: [], checkedIn: false },
      { memberId: null, name: "Dan Fletcher",  flags: [], checkedIn: false },
      { memberId: null, name: "Iris Moon",     flags: [], checkedIn: false },
      { memberId: null, name: "Kyle Adams",    flags: [], checkedIn: false },
    ],
    waitlisted: false,
  } as unknown as GymClass,

  {
    id: "mon-1730",
    dateKey: "2026-04-07",
    name: "CrossFit", type: "crossfit", day: "mon", date: "Apr 7",
    time: "17:30", durationMin: 60, coach: "Bronwyn K.", capacity: 12, booked: 10, waitlist: 0,
    roster: [
      { memberId: "2",  name: "Sarah Chen",    flags: ["postpartum", "new"], checkedIn: false },
      { memberId: "6",  name: "Elena Vasquez", flags: ["pregnant"],          checkedIn: false },
      { memberId: "11", name: "Mike Ruiz",     flags: [],                    checkedIn: false },
      { memberId: "12", name: "Aoife Kelly",   flags: ["new"],               checkedIn: false },
      { memberId: null, name: "Tara Quinn",    flags: [],                    checkedIn: false },
      { memberId: null, name: "Leo Shah",      flags: [],                    checkedIn: false },
      { memberId: null, name: "Nadia Bloom",   flags: [],                    checkedIn: false },
      { memberId: null, name: "Ivan Cross",    flags: [],                    checkedIn: false },
      { memberId: null, name: "Fiona May",     flags: [],                    checkedIn: false },
      { memberId: null, name: "Gus Ward",      flags: [],                    checkedIn: false },
    ],
    waitlisted: false,
  } as unknown as GymClass,

  // ── Tuesday Apr 8 ─────────────────────────────────────────────────────────

  {
    id: "tue-0600", dateKey: "2026-04-08",
    name: "CrossFit", type: "crossfit", day: "tue", date: "Apr 8",
    time: "06:00", durationMin: 60, coach: "Sarah T.", capacity: 12, booked: 6, waitlist: 0,
    roster: [
      { memberId: "7",  name: "James Okafor",  flags: [],                checkedIn: false },
      { memberId: "3",  name: "Marcus Webb",   flags: ["payment-failed"], checkedIn: false },
      { memberId: null, name: "Chris Hallett", flags: [],                checkedIn: false },
      { memberId: null, name: "Owen Park",     flags: [],                checkedIn: false },
      { memberId: null, name: "Dana Pierce",   flags: [],                checkedIn: false },
      { memberId: null, name: "Vera Stone",    flags: [],                checkedIn: false },
    ],
    waitlisted: false,
  } as unknown as GymClass,

  {
    id: "tue-1200", dateKey: "2026-04-08",
    name: "Open Gym", type: "open-gym", day: "tue", date: "Apr 8",
    time: "12:00", durationMin: 90, coach: "Mike R.", capacity: 12, booked: 3, waitlist: 0,
    roster: [
      { memberId: "9",  name: "Raj Patel",   flags: [], checkedIn: false },
      { memberId: null, name: "Kyle Adams",  flags: [], checkedIn: false },
      { memberId: null, name: "Iris Moon",   flags: [], checkedIn: false },
    ],
    waitlisted: false,
  } as unknown as GymClass,

  {
    id: "tue-1730", dateKey: "2026-04-08",
    name: "CrossFit", type: "crossfit", day: "tue", date: "Apr 8",
    time: "17:30", durationMin: 60, coach: "Mike R.", capacity: 12, booked: 9, waitlist: 0,
    roster: [
      { memberId: "1",  name: "Jordan Mitchell", flags: ["at-risk"], checkedIn: false },
      { memberId: "4",  name: "Priya Nair",      flags: ["new"],     checkedIn: false },
      { memberId: "11", name: "Mike Ruiz",        flags: [],          checkedIn: false },
      { memberId: null, name: "Sam Donovan",      flags: [],          checkedIn: false },
      { memberId: null, name: "Tara Quinn",       flags: [],          checkedIn: false },
      { memberId: null, name: "Felix Grant",      flags: [],          checkedIn: false },
      { memberId: null, name: "Lily Torres",      flags: [],          checkedIn: false },
      { memberId: null, name: "Ben Frost",        flags: [],          checkedIn: false },
      { memberId: null, name: "Nadia Bloom",      flags: [],          checkedIn: false },
    ],
    waitlisted: false,
  } as unknown as GymClass,

  {
    id: "tue-1900", dateKey: "2026-04-08",
    name: "CrossFit", type: "crossfit", day: "tue", date: "Apr 8",
    time: "19:00", durationMin: 60, coach: "Bronwyn K.", capacity: 12, booked: 7, waitlist: 0,
    roster: [
      { memberId: "6",  name: "Elena Vasquez", flags: ["pregnant"], checkedIn: false },
      { memberId: "12", name: "Aoife Kelly",   flags: ["new"],      checkedIn: false },
      { memberId: null, name: "Leo Shah",      flags: [],           checkedIn: false },
      { memberId: null, name: "Gus Ward",      flags: [],           checkedIn: false },
      { memberId: null, name: "Marta Silva",   flags: [],           checkedIn: false },
      { memberId: null, name: "Anna Kowalski", flags: [],           checkedIn: false },
      { memberId: null, name: "Hugo Lambert",  flags: [],           checkedIn: false },
    ],
    waitlisted: false,
  } as unknown as GymClass,

  // ── Wednesday Apr 9 ───────────────────────────────────────────────────────

  {
    id: "wed-0600", dateKey: "2026-04-09",
    name: "CrossFit", type: "crossfit", day: "wed", date: "Apr 9",
    time: "06:00", durationMin: 60, coach: "Bronwyn K.", capacity: 12, booked: 11, waitlist: 0,
    roster: [
      { memberId: "7",  name: "James Okafor",  flags: [],                checkedIn: false },
      { memberId: "3",  name: "Marcus Webb",   flags: ["payment-failed"], checkedIn: false },
      { memberId: "11", name: "Mike Ruiz",     flags: [],                checkedIn: false },
      { memberId: null, name: "Chris Hallett", flags: [],                checkedIn: false },
      { memberId: null, name: "Owen Park",     flags: [],                checkedIn: false },
      { memberId: null, name: "Dana Pierce",   flags: [],                checkedIn: false },
      { memberId: null, name: "Vera Stone",    flags: [],                checkedIn: false },
      { memberId: null, name: "Dan Fletcher",  flags: [],                checkedIn: false },
      { memberId: null, name: "Ivan Cross",    flags: [],                checkedIn: false },
      { memberId: null, name: "Fiona May",     flags: [],                checkedIn: false },
      { memberId: null, name: "Felix Grant",   flags: [],                checkedIn: false },
    ],
    waitlisted: false,
  } as unknown as GymClass,

  {
    id: "wed-0915", dateKey: "2026-04-09",
    name: "CrossFit", type: "crossfit", day: "wed", date: "Apr 9",
    time: "09:15", durationMin: 60, coach: "Mike R.", capacity: 12, booked: 5, waitlist: 0,
    roster: [
      { memberId: "2",  name: "Sarah Chen",    flags: ["postpartum", "new"], checkedIn: false },
      { memberId: "6",  name: "Elena Vasquez", flags: ["pregnant"],          checkedIn: false },
      { memberId: "4",  name: "Priya Nair",    flags: ["new"],               checkedIn: false },
      { memberId: null, name: "Lily Torres",   flags: [],                    checkedIn: false },
      { memberId: null, name: "Sam Donovan",   flags: [],                    checkedIn: false },
    ],
    waitlisted: false,
  } as unknown as GymClass,

  {
    id: "wed-1200", dateKey: "2026-04-09",
    name: "Open Gym", type: "open-gym", day: "wed", date: "Apr 9",
    time: "12:00", durationMin: 90, coach: "Sarah T.", capacity: 12, booked: 6, waitlist: 0,
    roster: [
      { memberId: "9",  name: "Raj Patel",    flags: [],          checkedIn: false },
      { memberId: "8",  name: "Mia Thornton", flags: ["injured"], checkedIn: false },
      { memberId: null, name: "Kyle Adams",   flags: [],          checkedIn: false },
      { memberId: null, name: "Iris Moon",    flags: [],          checkedIn: false },
      { memberId: null, name: "Dan Fletcher", flags: [],          checkedIn: false },
      { memberId: null, name: "Nadia Bloom",  flags: [],          checkedIn: false },
    ],
    waitlisted: false,
  } as unknown as GymClass,

  {
    id: "wed-1730", dateKey: "2026-04-09",
    name: "CrossFit", type: "crossfit", day: "wed", date: "Apr 9",
    time: "17:30", durationMin: 60, coach: "Sarah T.", capacity: 12, booked: 8, waitlist: 0,
    roster: [
      { memberId: "1",  name: "Jordan Mitchell", flags: ["at-risk"], checkedIn: false },
      { memberId: "12", name: "Aoife Kelly",     flags: ["new"],     checkedIn: false },
      { memberId: "11", name: "Mike Ruiz",       flags: [],          checkedIn: false },
      { memberId: null, name: "Leo Shah",        flags: [],          checkedIn: false },
      { memberId: null, name: "Ben Frost",       flags: [],          checkedIn: false },
      { memberId: null, name: "Tara Quinn",      flags: [],          checkedIn: false },
      { memberId: null, name: "Anna Kowalski",   flags: [],          checkedIn: false },
      { memberId: null, name: "Hugo Lambert",    flags: [],          checkedIn: false },
    ],
    waitlisted: false,
  } as unknown as GymClass,

  // ── Thursday Apr 10 ───────────────────────────────────────────────────────

  {
    id: "thu-0600", dateKey: "2026-04-10",
    name: "CrossFit", type: "crossfit", day: "thu", date: "Apr 10",
    time: "06:00", durationMin: 60, coach: "Mike R.", capacity: 12, booked: 9, waitlist: 0,
    roster: [
      { memberId: "7",  name: "James Okafor",  flags: [],                checkedIn: false },
      { memberId: "3",  name: "Marcus Webb",   flags: ["payment-failed"], checkedIn: false },
      { memberId: null, name: "Chris Hallett", flags: [],                checkedIn: false },
      { memberId: null, name: "Owen Park",     flags: [],                checkedIn: false },
      { memberId: null, name: "Vera Stone",    flags: [],                checkedIn: false },
      { memberId: null, name: "Fiona May",     flags: [],                checkedIn: false },
      { memberId: null, name: "Ivan Cross",    flags: [],                checkedIn: false },
      { memberId: null, name: "Dan Fletcher",  flags: [],                checkedIn: false },
      { memberId: null, name: "Felix Grant",   flags: [],                checkedIn: false },
    ],
    waitlisted: false,
  } as unknown as GymClass,

  {
    id: "thu-1200", dateKey: "2026-04-10",
    name: "Open Gym", type: "open-gym", day: "thu", date: "Apr 10",
    time: "12:00", durationMin: 90, coach: "Bronwyn K.", capacity: 12, booked: 5, waitlist: 0,
    roster: [
      { memberId: "9",  name: "Raj Patel",    flags: [], checkedIn: false },
      { memberId: null, name: "Kyle Adams",   flags: [], checkedIn: false },
      { memberId: null, name: "Iris Moon",    flags: [], checkedIn: false },
      { memberId: null, name: "Lily Torres",  flags: [], checkedIn: false },
      { memberId: null, name: "Nadia Bloom",  flags: [], checkedIn: false },
    ],
    waitlisted: false,
  } as unknown as GymClass,

  {
    id: "thu-1730", dateKey: "2026-04-10",
    name: "CrossFit", type: "crossfit", day: "thu", date: "Apr 10",
    time: "17:30", durationMin: 60, coach: "Sarah T.", capacity: 12, booked: 11, waitlist: 0,
    roster: [
      { memberId: "1",  name: "Jordan Mitchell", flags: ["at-risk"],  checkedIn: false },
      { memberId: "4",  name: "Priya Nair",      flags: ["new"],      checkedIn: false },
      { memberId: "6",  name: "Elena Vasquez",   flags: ["pregnant"], checkedIn: false },
      { memberId: "11", name: "Mike Ruiz",        flags: [],           checkedIn: false },
      { memberId: "12", name: "Aoife Kelly",      flags: ["new"],      checkedIn: false },
      { memberId: null, name: "Sam Donovan",      flags: [],           checkedIn: false },
      { memberId: null, name: "Tara Quinn",       flags: [],           checkedIn: false },
      { memberId: null, name: "Leo Shah",         flags: [],           checkedIn: false },
      { memberId: null, name: "Hugo Lambert",     flags: [],           checkedIn: false },
      { memberId: null, name: "Ben Frost",        flags: [],           checkedIn: false },
      { memberId: null, name: "Marta Silva",      flags: [],           checkedIn: false },
    ],
    waitlisted: false,
  } as unknown as GymClass,

  {
    id: "thu-1900", dateKey: "2026-04-10",
    name: "CrossFit", type: "crossfit", day: "thu", date: "Apr 10",
    time: "19:00", durationMin: 60, coach: "Mike R.", capacity: 12, booked: 10, waitlist: 0,
    roster: [
      { memberId: "3",  name: "Marcus Webb",   flags: ["payment-failed"], checkedIn: false },
      { memberId: "7",  name: "James Okafor",  flags: [],                checkedIn: false },
      { memberId: null, name: "Chris Hallett", flags: [],                checkedIn: false },
      { memberId: null, name: "Owen Park",     flags: [],                checkedIn: false },
      { memberId: null, name: "Anna Kowalski", flags: [],                checkedIn: false },
      { memberId: null, name: "Gus Ward",      flags: [],                checkedIn: false },
      { memberId: null, name: "Vera Stone",    flags: [],                checkedIn: false },
      { memberId: null, name: "Dan Fletcher",  flags: [],                checkedIn: false },
      { memberId: null, name: "Fiona May",     flags: [],                checkedIn: false },
      { memberId: null, name: "Ivan Cross",    flags: [],                checkedIn: false },
    ],
    waitlisted: false,
  } as unknown as GymClass,

  // ── Friday Apr 11 ─────────────────────────────────────────────────────────

  {
    id: "fri-0600", dateKey: "2026-04-11",
    name: "CrossFit", type: "crossfit", day: "fri", date: "Apr 11",
    time: "06:00", durationMin: 60, coach: "Sarah T.", capacity: 12, booked: 7, waitlist: 0,
    roster: [
      { memberId: "7",  name: "James Okafor",  flags: [], checkedIn: false },
      { memberId: "11", name: "Mike Ruiz",     flags: [], checkedIn: false },
      { memberId: null, name: "Chris Hallett", flags: [], checkedIn: false },
      { memberId: null, name: "Dana Pierce",   flags: [], checkedIn: false },
      { memberId: null, name: "Owen Park",     flags: [], checkedIn: false },
      { memberId: null, name: "Vera Stone",    flags: [], checkedIn: false },
      { memberId: null, name: "Felix Grant",   flags: [], checkedIn: false },
    ],
    waitlisted: false,
  } as unknown as GymClass,

  {
    id: "fri-0915", dateKey: "2026-04-11",
    name: "CrossFit", type: "crossfit", day: "fri", date: "Apr 11",
    time: "09:15", durationMin: 60, coach: "Bronwyn K.", capacity: 12, booked: 12, waitlist: 2,
    roster: [
      { memberId: "2",  name: "Sarah Chen",    flags: ["postpartum", "new"], checkedIn: false },
      { memberId: "6",  name: "Elena Vasquez", flags: ["pregnant"],          checkedIn: false },
      { memberId: "4",  name: "Priya Nair",    flags: ["new"],               checkedIn: false },
      { memberId: "12", name: "Aoife Kelly",   flags: ["new"],               checkedIn: false },
      { memberId: "8",  name: "Mia Thornton",  flags: ["injured"],           checkedIn: false },
      { memberId: null, name: "Sam Donovan",   flags: [],                    checkedIn: false },
      { memberId: null, name: "Lily Torres",   flags: [],                    checkedIn: false },
      { memberId: null, name: "Anna Kowalski", flags: [],                    checkedIn: false },
      { memberId: null, name: "Ben Frost",     flags: [],                    checkedIn: false },
      { memberId: null, name: "Marta Silva",   flags: [],                    checkedIn: false },
      { memberId: null, name: "Hugo Lambert",  flags: [],                    checkedIn: false },
      { memberId: null, name: "Tara Quinn",    flags: [],                    checkedIn: false },
    ],
    waitlisted: false,
  } as unknown as GymClass,

  {
    id: "fri-1200", dateKey: "2026-04-11",
    name: "Open Gym", type: "open-gym", day: "fri", date: "Apr 11",
    time: "12:00", durationMin: 90, coach: "Mike R.", capacity: 12, booked: 8, waitlist: 0,
    roster: [
      { memberId: "9",  name: "Raj Patel",    flags: [],                checkedIn: false },
      { memberId: "3",  name: "Marcus Webb",  flags: ["payment-failed"], checkedIn: false },
      { memberId: null, name: "Kyle Adams",   flags: [],                checkedIn: false },
      { memberId: null, name: "Iris Moon",    flags: [],                checkedIn: false },
      { memberId: null, name: "Dan Fletcher", flags: [],                checkedIn: false },
      { memberId: null, name: "Nadia Bloom",  flags: [],                checkedIn: false },
      { memberId: null, name: "Gus Ward",     flags: [],                checkedIn: false },
      { memberId: null, name: "Ivan Cross",   flags: [],                checkedIn: false },
    ],
    waitlisted: false,
  } as unknown as GymClass,

  {
    id: "fri-1730", dateKey: "2026-04-11",
    name: "CrossFit", type: "crossfit", day: "fri", date: "Apr 11",
    time: "17:30", durationMin: 60, coach: "Mike R.", capacity: 12, booked: 9, waitlist: 0,
    roster: [
      { memberId: "1",  name: "Jordan Mitchell", flags: ["at-risk"], checkedIn: false },
      { memberId: "11", name: "Mike Ruiz",        flags: [],          checkedIn: false },
      { memberId: "7",  name: "James Okafor",    flags: [],          checkedIn: false },
      { memberId: null, name: "Leo Shah",         flags: [],          checkedIn: false },
      { memberId: null, name: "Sam Donovan",      flags: [],          checkedIn: false },
      { memberId: null, name: "Felix Grant",      flags: [],          checkedIn: false },
      { memberId: null, name: "Ben Frost",        flags: [],          checkedIn: false },
      { memberId: null, name: "Fiona May",        flags: [],          checkedIn: false },
      { memberId: null, name: "Vera Stone",       flags: [],          checkedIn: false },
    ],
    waitlisted: false,
  } as unknown as GymClass,

  // ── Saturday Apr 12 ───────────────────────────────────────────────────────

  {
    id: "sat-0900", dateKey: "2026-04-12",
    name: "CrossFit", type: "crossfit", day: "sat", date: "Apr 12",
    time: "09:00", durationMin: 75, coach: "Bronwyn K.", capacity: 16, booked: 14, waitlist: 0,
    roster: [
      { memberId: "2",  name: "Sarah Chen",      flags: ["postpartum", "new"], checkedIn: false },
      { memberId: "6",  name: "Elena Vasquez",   flags: ["pregnant"],          checkedIn: false },
      { memberId: "4",  name: "Priya Nair",      flags: ["new"],               checkedIn: false },
      { memberId: "7",  name: "James Okafor",    flags: [],                    checkedIn: false },
      { memberId: "11", name: "Mike Ruiz",        flags: [],                    checkedIn: false },
      { memberId: "12", name: "Aoife Kelly",      flags: ["new"],               checkedIn: false },
      { memberId: "1",  name: "Jordan Mitchell",  flags: ["at-risk"],           checkedIn: false },
      { memberId: "3",  name: "Marcus Webb",      flags: ["payment-failed"],    checkedIn: false },
      { memberId: null, name: "Sam Donovan",      flags: [],                    checkedIn: false },
      { memberId: null, name: "Tara Quinn",       flags: [],                    checkedIn: false },
      { memberId: null, name: "Leo Shah",         flags: [],                    checkedIn: false },
      { memberId: null, name: "Lily Torres",      flags: [],                    checkedIn: false },
      { memberId: null, name: "Anna Kowalski",    flags: [],                    checkedIn: false },
      { memberId: null, name: "Gus Ward",         flags: [],                    checkedIn: false },
    ],
    waitlisted: false,
  } as unknown as GymClass,
];

// ─── Dynamic class generation ─────────────────────────────────────────────────

export function getClassesForDate(year: number, month: number, day: number): GymClass[] {
  const key = toDateKey(year, month, day);

  const detailed = CLASSES.filter((c) => c.dateKey === key);
  if (detailed.length > 0) return detailed;

  const dow = new Date(year, month, day).getDay();
  const templates = WEEKLY_SCHEDULE[DOW_KEYS[dow]] ?? [];

  return templates.map((t) => ({
    id: `${key}-${t.time.replace(":", "")}`,
    dateKey: key,
    name: t.name,
    type: t.type,
    day: DOW_KEYS[dow] as DayOfWeek,
    date: toDateDisplay(month, day),
    time: t.time,
    durationMin: t.durationMin,
    coach: t.coach,
    capacity: t.capacity,
    booked: t.typicalBooked,
    waitlist: t.time === "09:15" && t.typicalBooked >= 12 ? 1 : 0,
    recurring: true,
    roster: [],
  }));
}

export function classCountForDate(year: number, month: number, day: number): number {
  const key = toDateKey(year, month, day);
  const detailed = CLASSES.filter((c) => c.dateKey === key);
  if (detailed.length > 0) return detailed.length;
  const dow = new Date(year, month, day).getDay();
  return (WEEKLY_SCHEDULE[DOW_KEYS[dow]] ?? []).length;
}

export function getClassById(id: string): GymClass | undefined {
  const found = CLASSES.find((c) => c.id === id);
  if (found) return found;

  // Parse generated id: "2026-04-14-0600"
  const match = id.match(/^(\d{4})-(\d{2})-(\d{2})-(\d{4})$/);
  if (!match) return undefined;

  const year  = parseInt(match[1]);
  const month = parseInt(match[2]) - 1;
  const day   = parseInt(match[3]);
  const time  = `${match[4].slice(0, 2)}:${match[4].slice(2)}`;

  return getClassesForDate(year, month, day).find((c) => c.time === time);
}
