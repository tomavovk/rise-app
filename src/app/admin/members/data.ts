// ─── Types ────────────────────────────────────────────────────────────────────

export type MemberStatus    = "active" | "on-hold" | "cancelled";
export type MembershipType  = "regular" | "senior" | "student" | "open-gym";
export type MemberFlag      =
  | "new" | "at-risk" | "payment-failed"
  | "pregnant" | "postpartum" | "injured" | "high-stress";

export type Member = {
  id: string;
  name: string;
  email: string;
  type: MembershipType;
  status: MemberStatus;
  flags: MemberFlag[];
  lastSeen: string;
  joined: string;
};

export type NoteEntry = {
  text:   string;
  author: string;
  date:   string;
};

export type MemberDetail = Member & {
  phone: string;
  emergency: { name: string; relation: string; phone: string };
  billingAmount: number;
  billingCycle: "monthly" | "annually";
  nextBilling: string;
  totalClasses: number;
  classesThisMonth: number;
  attendanceRate: number; // percent 0–100
  currentStreak: number;  // weeks
  recentClasses: { date: string; name: string; coach: string }[];
  notes: string;
  noteLog?: NoteEntry[];
  holdReason?: string;
  holdUntil?: string;
};

// ─── Display config (shared) ──────────────────────────────────────────────────

export const STATUS_CONFIG: Record<
  MemberStatus,
  { variant: "success" | "warning" | "neutral"; label: string }
> = {
  active:    { variant: "success", label: "Active"    },
  "on-hold": { variant: "warning", label: "On hold"   },
  cancelled: { variant: "neutral", label: "Cancelled" },
};

export const TYPE_LABEL: Record<MembershipType, string> = {
  regular:    "Regular",
  senior:     "Senior",
  student:    "Student",
  "open-gym": "Open gym",
};

export const FLAG_CONFIG: Record<
  MemberFlag,
  { variant: "warning" | "danger" | "info" | "neutral"; label: string; source: string }
> = {
  "new":           { variant: "info",    label: "New",         source: "system"        },
  "at-risk":       { variant: "warning", label: "At risk",     source: "system"        },
  "payment-failed":{ variant: "danger",  label: "Payment",     source: "system"        },
  "pregnant":      { variant: "neutral", label: "Pregnant",    source: "self-reported" },
  "postpartum":    { variant: "neutral", label: "Postpartum",  source: "self-reported" },
  "injured":       { variant: "warning", label: "Injured",     source: "self-reported" },
  "high-stress":   { variant: "neutral", label: "High stress", source: "self-reported" },
};

// ─── Mock data ────────────────────────────────────────────────────────────────

export const MEMBERS: MemberDetail[] = [
  {
    id: "1",
    name: "Jordan Mitchell",
    email: "jordan.m@email.com",
    phone: "+1 555 234 5678",
    type: "regular",
    status: "active",
    flags: ["at-risk"],
    lastSeen: "Apr 5",
    joined: "Jan 2024",
    emergency: { name: "Mary Mitchell", relation: "Spouse", phone: "+1 555 234 9999" },
    billingAmount: 130,
    billingCycle: "monthly",
    nextBilling: "May 1, 2026",
    totalClasses: 47,
    classesThisMonth: 2,
    attendanceRate: 62,
    currentStreak: 0,
    recentClasses: [
      { date: "Apr 5",  name: "CrossFit",  coach: "Mike R."    },
      { date: "Mar 28", name: "CrossFit",  coach: "Mike R."    },
      { date: "Mar 21", name: "Open Gym",  coach: "Sarah T."   },
      { date: "Mar 18", name: "CrossFit",  coach: "Bronwyn K." },
      { date: "Mar 11", name: "CrossFit",  coach: "Mike R."    },
    ],
    notes: "Flagged for low attendance. Check in after next class.",
    noteLog: [
      { text: "Flagged for low attendance. Check in after next class.", author: "Katie (GM)", date: "Apr 5, 2026" },
      { text: "Called to check in — left voicemail. Attendance dropped to 2×/month.", author: "Katie (GM)", date: "Mar 20, 2026" },
      { text: "Spoke after class — mentioned work stress. Keeping an eye on this one.", author: "Mike R.", date: "Feb 12, 2026" },
    ],
  },
  {
    id: "2",
    name: "Sarah Chen",
    email: "sarah.c@email.com",
    phone: "+1 555 876 1234",
    type: "regular",
    status: "active",
    flags: ["postpartum", "new"],
    lastSeen: "Apr 7",
    joined: "Mar 2026",
    emergency: { name: "David Chen", relation: "Spouse", phone: "+1 555 876 5678" },
    billingAmount: 130,
    billingCycle: "monthly",
    nextBilling: "Apr 15, 2026",
    totalClasses: 3,
    classesThisMonth: 3,
    attendanceRate: 100,
    currentStreak: 2,
    recentClasses: [
      { date: "Apr 7",  name: "CrossFit",  coach: "Bronwyn K." },
      { date: "Apr 3",  name: "CrossFit",  coach: "Sarah T."   },
      { date: "Mar 28", name: "CrossFit",  coach: "Mike R."    },
    ],
    notes: "Postpartum — 3rd class. Movement modifications in effect. Coach briefed.",
    noteLog: [
      { text: "Postpartum — 3rd class. Movement modifications in effect. Coach briefed.", author: "Katie (GM)", date: "Apr 7, 2026" },
      { text: "Intake call done. Cleared for modified training. Bronwyn assigned as primary coach.", author: "Katie (GM)", date: "Mar 27, 2026" },
    ],
  },
  {
    id: "3",
    name: "Marcus Webb",
    email: "marcus.w@email.com",
    phone: "+1 555 312 7890",
    type: "regular",
    status: "active",
    flags: ["payment-failed"],
    lastSeen: "Apr 3",
    joined: "Aug 2023",
    emergency: { name: "Lisa Webb", relation: "Partner", phone: "+1 555 312 4444" },
    billingAmount: 130,
    billingCycle: "monthly",
    nextBilling: "Apr 10, 2026",
    totalClasses: 89,
    classesThisMonth: 4,
    attendanceRate: 78,
    currentStreak: 3,
    recentClasses: [
      { date: "Apr 3",  name: "CrossFit",  coach: "Mike R."    },
      { date: "Apr 1",  name: "CrossFit",  coach: "Bronwyn K." },
      { date: "Mar 29", name: "Open Gym",  coach: "Sarah T."   },
      { date: "Mar 26", name: "CrossFit",  coach: "Mike R."    },
      { date: "Mar 22", name: "CrossFit",  coach: "Mike R."    },
    ],
    notes: "Payment failed on Apr 1. Card declined — follow up by Apr 12.",
    noteLog: [
      { text: "Payment failed on Apr 1. Card declined — follow up by Apr 12.", author: "Katie (GM)", date: "Apr 2, 2026" },
      { text: "Spoke to Marcus — says he'll update card details this week.", author: "Katie (GM)", date: "Mar 5, 2026" },
    ],
  },
  {
    id: "4",
    name: "Priya Nair",
    email: "priya.n@email.com",
    phone: "+1 555 490 2211",
    type: "student",
    status: "active",
    flags: ["new"],
    lastSeen: "Apr 6",
    joined: "Mar 2026",
    emergency: { name: "Sanjay Nair", relation: "Father", phone: "+1 555 490 9988" },
    billingAmount: 85,
    billingCycle: "monthly",
    nextBilling: "Apr 20, 2026",
    totalClasses: 6,
    classesThisMonth: 6,
    attendanceRate: 100,
    currentStreak: 3,
    recentClasses: [
      { date: "Apr 6",  name: "CrossFit", coach: "Bronwyn K." },
      { date: "Apr 4",  name: "CrossFit", coach: "Mike R."    },
      { date: "Apr 2",  name: "CrossFit", coach: "Sarah T."   },
      { date: "Mar 31", name: "CrossFit", coach: "Mike R."    },
      { date: "Mar 28", name: "CrossFit", coach: "Bronwyn K." },
    ],
    notes: "",
  },
  {
    id: "5",
    name: "Tom Bracken",
    email: "tom.b@email.com",
    phone: "+1 555 111 2233",
    type: "regular",
    status: "on-hold",
    flags: [],
    lastSeen: "Mar 28",
    joined: "Jun 2022",
    emergency: { name: "Anne Bracken", relation: "Spouse", phone: "+1 555 111 9900" },
    billingAmount: 130,
    billingCycle: "monthly",
    nextBilling: "—",
    totalClasses: 201,
    classesThisMonth: 0,
    attendanceRate: 0,
    currentStreak: 0,
    recentClasses: [
      { date: "Mar 28", name: "CrossFit", coach: "Mike R."    },
      { date: "Mar 21", name: "CrossFit", coach: "Sarah T."   },
      { date: "Mar 14", name: "CrossFit", coach: "Bronwyn K." },
    ],
    notes: "Hold requested Mar 29. Travel for work until May. Follow up May 5.",
    noteLog: [
      { text: "Hold requested Mar 29. Travel for work until May. Follow up May 5.", author: "Katie (GM)", date: "Mar 29, 2026" },
      { text: "Consistent attendance since Jan — solid member. Will likely return.", author: "Mike R.", date: "Mar 15, 2026" },
    ],
    holdReason: "Work travel",
    holdUntil: "May 5, 2026",
  },
  {
    id: "6",
    name: "Elena Vasquez",
    email: "elena.v@email.com",
    phone: "+1 555 667 8890",
    type: "regular",
    status: "active",
    flags: ["pregnant"],
    lastSeen: "Apr 7",
    joined: "Sep 2023",
    emergency: { name: "Carlos Vasquez", relation: "Spouse", phone: "+1 555 667 1122" },
    billingAmount: 130,
    billingCycle: "monthly",
    nextBilling: "May 1, 2026",
    totalClasses: 112,
    classesThisMonth: 8,
    attendanceRate: 91,
    currentStreak: 5,
    recentClasses: [
      { date: "Apr 7",  name: "CrossFit", coach: "Bronwyn K." },
      { date: "Apr 5",  name: "CrossFit", coach: "Mike R."    },
      { date: "Apr 3",  name: "Open Gym", coach: "Sarah T."   },
      { date: "Apr 1",  name: "CrossFit", coach: "Bronwyn K." },
      { date: "Mar 29", name: "CrossFit", coach: "Mike R."    },
    ],
    notes: "Pregnant — self-reported. Bronwyn is her preferred coach. Modifications in place.",
  },
  {
    id: "7",
    name: "James Okafor",
    email: "james.o@email.com",
    phone: "+1 555 333 4455",
    type: "senior",
    status: "active",
    flags: [],
    lastSeen: "Apr 4",
    joined: "Feb 2021",
    emergency: { name: "Grace Okafor", relation: "Spouse", phone: "+1 555 333 7788" },
    billingAmount: 100,
    billingCycle: "monthly",
    nextBilling: "May 1, 2026",
    totalClasses: 389,
    classesThisMonth: 9,
    attendanceRate: 88,
    currentStreak: 6,
    recentClasses: [
      { date: "Apr 4",  name: "CrossFit", coach: "Mike R."    },
      { date: "Apr 2",  name: "CrossFit", coach: "Sarah T."   },
      { date: "Mar 31", name: "CrossFit", coach: "Bronwyn K." },
      { date: "Mar 29", name: "CrossFit", coach: "Mike R."    },
      { date: "Mar 27", name: "Open Gym", coach: "Sarah T."   },
    ],
    notes: "Long-term member. Knee rehab completed Jan 2026. Full movement cleared.",
    noteLog: [
      { text: "Knee rehab completed Jan 2026. Full movement cleared by physio.", author: "Katie (GM)", date: "Jan 20, 2026" },
      { text: "Physio note received — modified squats and no Olympic lifting until further notice.", author: "Bronwyn K.", date: "Oct 8, 2025" },
      { text: "Knee injury flagged post-class. Advised to see physio before returning.", author: "Mike R.", date: "Sep 30, 2025" },
    ],
  },
  {
    id: "8",
    name: "Mia Thornton",
    email: "mia.t@email.com",
    phone: "+1 555 221 6677",
    type: "regular",
    status: "active",
    flags: ["injured"],
    lastSeen: "Mar 30",
    joined: "Nov 2023",
    emergency: { name: "Paul Thornton", relation: "Father", phone: "+1 555 221 8800" },
    billingAmount: 130,
    billingCycle: "monthly",
    nextBilling: "May 1, 2026",
    totalClasses: 58,
    classesThisMonth: 2,
    attendanceRate: 55,
    currentStreak: 0,
    recentClasses: [
      { date: "Mar 30", name: "Open Gym", coach: "Sarah T." },
      { date: "Mar 22", name: "Open Gym", coach: "Mike R."  },
    ],
    notes: "Shoulder injury — self-reported Mar 15. Upper body movements modified. Recheck Apr 20.",
  },
  {
    id: "9",
    name: "Raj Patel",
    email: "raj.p@email.com",
    phone: "+1 555 789 0011",
    type: "open-gym",
    status: "active",
    flags: [],
    lastSeen: "Apr 7",
    joined: "Jan 2025",
    emergency: { name: "Meena Patel", relation: "Spouse", phone: "+1 555 789 3344" },
    billingAmount: 60,
    billingCycle: "monthly",
    nextBilling: "May 1, 2026",
    totalClasses: 44,
    classesThisMonth: 12,
    attendanceRate: 95,
    currentStreak: 8,
    recentClasses: [
      { date: "Apr 7",  name: "Open Gym", coach: "Mike R."  },
      { date: "Apr 6",  name: "Open Gym", coach: "Sarah T." },
      { date: "Apr 5",  name: "Open Gym", coach: "Mike R."  },
      { date: "Apr 4",  name: "Open Gym", coach: "Sarah T." },
      { date: "Apr 3",  name: "Open Gym", coach: "Mike R."  },
    ],
    notes: "",
  },
  {
    id: "10",
    name: "Caitlin Burns",
    email: "caitlin.b@email.com",
    phone: "+1 555 554 3322",
    type: "regular",
    status: "cancelled",
    flags: [],
    lastSeen: "Feb 14",
    joined: "Apr 2022",
    emergency: { name: "Niamh Burns", relation: "Sister", phone: "+1 555 554 9900" },
    billingAmount: 0,
    billingCycle: "monthly",
    nextBilling: "—",
    totalClasses: 143,
    classesThisMonth: 0,
    attendanceRate: 0,
    currentStreak: 0,
    recentClasses: [
      { date: "Feb 14", name: "CrossFit", coach: "Bronwyn K." },
      { date: "Feb 10", name: "CrossFit", coach: "Mike R."    },
      { date: "Feb 7",  name: "CrossFit", coach: "Sarah T."   },
    ],
    notes: "Cancelled Feb 28. Reason: moving cities. Left on good terms — potential return.",
  },
  {
    id: "11",
    name: "Mike Ruiz",
    email: "mike.r@email.com",
    phone: "+1 555 900 1122",
    type: "regular",
    status: "active",
    flags: [],
    lastSeen: "Apr 6",
    joined: "Oct 2020",
    emergency: { name: "Sofia Ruiz", relation: "Spouse", phone: "+1 555 900 5566" },
    billingAmount: 130,
    billingCycle: "monthly",
    nextBilling: "May 1, 2026",
    totalClasses: 501,
    classesThisMonth: 10,
    attendanceRate: 92,
    currentStreak: 9,
    recentClasses: [
      { date: "Apr 6",  name: "CrossFit",  coach: "Bronwyn K." },
      { date: "Apr 4",  name: "CrossFit",  coach: "Mike R."    },
      { date: "Apr 2",  name: "CrossFit",  coach: "Sarah T."   },
      { date: "Mar 31", name: "Open Gym",  coach: "Mike R."    },
      { date: "Mar 28", name: "CrossFit",  coach: "Bronwyn K." },
    ],
    notes: "OG member. Coach on Tues/Thurs. Keep as regular, not staff rate.",
    noteLog: [
      { text: "OG member. Coach on Tues/Thurs. Keep as regular, not staff rate.", author: "Katie (GM)", date: "Jan 5, 2026" },
      { text: "Renewed for another year — gave feedback on programming, very positive.", author: "Katie (GM)", date: "Oct 1, 2025" },
    ],
  },
  {
    id: "12",
    name: "Aoife Kelly",
    email: "aoife.k@email.com",
    phone: "+1 555 443 2211",
    type: "student",
    status: "active",
    flags: ["new"],
    lastSeen: "Apr 5",
    joined: "Feb 2026",
    emergency: { name: "Brigid Kelly", relation: "Mother", phone: "+1 555 443 8877" },
    billingAmount: 85,
    billingCycle: "monthly",
    nextBilling: "Apr 28, 2026",
    totalClasses: 9,
    classesThisMonth: 5,
    attendanceRate: 90,
    currentStreak: 4,
    recentClasses: [
      { date: "Apr 5",  name: "CrossFit", coach: "Sarah T."   },
      { date: "Apr 3",  name: "CrossFit", coach: "Bronwyn K." },
      { date: "Apr 1",  name: "CrossFit", coach: "Mike R."    },
      { date: "Mar 29", name: "CrossFit", coach: "Sarah T."   },
      { date: "Mar 26", name: "CrossFit", coach: "Bronwyn K." },
    ],
    notes: "",
  },
];

export function getMemberById(id: string): MemberDetail | undefined {
  return MEMBERS.find((m) => m.id === id);
}
