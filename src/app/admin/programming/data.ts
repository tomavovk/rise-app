// ─── Movement types ────────────────────────────────────────────────────────────

export type MovementCategory = "strength" | "olympic" | "gymnastics" | "cardio" | "accessory";

export const CATEGORY_LABEL: Record<MovementCategory, string> = {
  strength:   "Strength",
  olympic:    "Olympic",
  gymnastics: "Gymnastics",
  cardio:     "Cardio",
  accessory:  "Accessory",
};

export const CATEGORY_BADGE_VARIANT: Record<MovementCategory, "neutral" | "info" | "success" | "warning" | "danger"> = {
  strength:   "neutral",
  olympic:    "info",
  gymnastics: "success",
  cardio:     "warning",
  accessory:  "neutral",
};

export type Movement = {
  id: string;
  name: string;
  category: MovementCategory;
  usageCount: number;
  archived: boolean;
};

export const MOVEMENTS: Movement[] = [
  // Strength
  { id: "m-001", name: "Back Squat",           category: "strength",   usageCount: 14, archived: false },
  { id: "m-002", name: "Front Squat",           category: "strength",   usageCount: 8,  archived: false },
  { id: "m-003", name: "Overhead Squat",        category: "strength",   usageCount: 5,  archived: false },
  { id: "m-004", name: "Deadlift",              category: "strength",   usageCount: 12, archived: false },
  { id: "m-005", name: "Romanian Deadlift",     category: "strength",   usageCount: 6,  archived: false },
  { id: "m-006", name: "Bench Press",           category: "strength",   usageCount: 10, archived: false },
  { id: "m-007", name: "Strict Press",          category: "strength",   usageCount: 9,  archived: false },
  { id: "m-008", name: "Push Press",            category: "strength",   usageCount: 7,  archived: false },
  // Olympic
  { id: "m-009", name: "Power Clean",           category: "olympic",    usageCount: 11, archived: false },
  { id: "m-010", name: "Hang Power Clean",      category: "olympic",    usageCount: 8,  archived: false },
  { id: "m-011", name: "Hang Squat Clean",      category: "olympic",    usageCount: 6,  archived: false },
  { id: "m-012", name: "Squat Clean",           category: "olympic",    usageCount: 5,  archived: false },
  { id: "m-013", name: "Power Snatch",          category: "olympic",    usageCount: 7,  archived: false },
  { id: "m-014", name: "Hang Power Snatch",     category: "olympic",    usageCount: 5,  archived: false },
  // Gymnastics
  { id: "m-015", name: "Strict Pull-up",        category: "gymnastics", usageCount: 9,  archived: false },
  { id: "m-016", name: "Kipping Pull-up",       category: "gymnastics", usageCount: 11, archived: false },
  { id: "m-017", name: "Chest-to-Bar Pull-up",  category: "gymnastics", usageCount: 6,  archived: false },
  { id: "m-018", name: "Ring Dip",              category: "gymnastics", usageCount: 7,  archived: false },
  { id: "m-019", name: "Weighted Dip",          category: "gymnastics", usageCount: 4,  archived: false },
  { id: "m-020", name: "Handstand Push-up",     category: "gymnastics", usageCount: 5,  archived: false },
  { id: "m-021", name: "Toes-to-Bar",           category: "gymnastics", usageCount: 8,  archived: false },
  // Cardio
  { id: "m-022", name: "Row (erg)",             category: "cardio",     usageCount: 13, archived: false },
  { id: "m-023", name: "Assault Bike",          category: "cardio",     usageCount: 9,  archived: false },
  { id: "m-024", name: "Run",                   category: "cardio",     usageCount: 16, archived: false },
  { id: "m-025", name: "Ski Erg",               category: "cardio",     usageCount: 4,  archived: false },
  // Accessory
  { id: "m-026", name: "GHD Sit-up",            category: "accessory",  usageCount: 5,  archived: false },
  { id: "m-027", name: "GHD Hip Extension",     category: "accessory",  usageCount: 4,  archived: false },
  { id: "m-028", name: "Hip Thrust",            category: "accessory",  usageCount: 3,  archived: false },
  { id: "m-029", name: "Glute Bridge",          category: "accessory",  usageCount: 2,  archived: false },
];

// ─── Programming blocks ────────────────────────────────────────────────────────

export type BlockFocus = "foundation" | "strength" | "power" | "conditioning" | "skill" | "peak";
export type BlockStatus = "past" | "current" | "upcoming";

export const FOCUS_LABEL: Record<BlockFocus, string> = {
  foundation:   "Foundation",
  strength:     "Strength",
  power:        "Power",
  conditioning: "Conditioning",
  skill:        "Skill & Flexibility",
  peak:         "Peak Performance",
};

export const FOCUS_DESCRIPTION: Record<BlockFocus, string> = {
  foundation:   "Build movement quality and general fitness. Establish baselines for all major lifts.",
  strength:     "Increase absolute strength through progressive overload in the major barbell lifts.",
  power:        "Develop explosive power through Olympic lifting and plyometric work.",
  conditioning: "Improve aerobic and anaerobic capacity. High-intensity work with mixed modalities.",
  skill:        "Refine gymnastics movements, flexibility, and accessory strength.",
  peak:         "Peak performance for the year. Combine all qualities at high intensity.",
};

export type ProgrammingBlock = {
  id: string;
  number: number;
  focus: BlockFocus;
  dateRange: string;
  status: BlockStatus;
  progressPct?: number;
  keyMovements: string[];
};

export const BLOCKS: ProgrammingBlock[] = [
  {
    id: "block-1",
    number: 1,
    focus: "foundation",
    dateRange: "Jan – Feb 2026",
    status: "past",
    keyMovements: ["Back Squat", "Deadlift", "Strict Press", "Row (erg)"],
  },
  {
    id: "block-2",
    number: 2,
    focus: "strength",
    dateRange: "Mar – Apr 2026",
    status: "current",
    progressPct: 52,
    keyMovements: ["Back Squat", "Bench Press", "Deadlift", "Strict Press"],
  },
  {
    id: "block-3",
    number: 3,
    focus: "power",
    dateRange: "May – Jun 2026",
    status: "upcoming",
    keyMovements: ["Power Clean", "Power Snatch", "Push Press", "Hang Power Clean"],
  },
  {
    id: "block-4",
    number: 4,
    focus: "conditioning",
    dateRange: "Jul – Aug 2026",
    status: "upcoming",
    keyMovements: ["Row (erg)", "Assault Bike", "Run", "Kipping Pull-up"],
  },
  {
    id: "block-5",
    number: 5,
    focus: "skill",
    dateRange: "Sep – Oct 2026",
    status: "upcoming",
    keyMovements: ["Handstand Push-up", "Toes-to-Bar", "Ring Dip", "GHD Sit-up"],
  },
  {
    id: "block-6",
    number: 6,
    focus: "peak",
    dateRange: "Nov – Dec 2026",
    status: "upcoming",
    keyMovements: ["Back Squat", "Power Clean", "Chest-to-Bar Pull-up", "Assault Bike"],
  },
];

// ─── Workouts ──────────────────────────────────────────────────────────────────

export type WorkoutPartA = {
  movementId: string;
  movementName: string;
  prescription: string;
  notes: string;
};

export type Workout = {
  id: string;
  dateKey: string; // "2026-04-07"
  blockId: string;
  partA: WorkoutPartA | null;
  partB: string;
  coachingNotes: string;
  isRestDay: boolean;
};

export const WORKOUTS: Workout[] = [
  {
    id: "w-2026-04-07",
    dateKey: "2026-04-07",
    blockId: "block-2",
    isRestDay: false,
    partA: {
      movementId: "m-001",
      movementName: "Back Squat",
      prescription: "5 sets × 5 reps @ 75% 1RM",
      notes: "Focus on controlled descent. Pause 1 sec at bottom if depth is an issue.",
    },
    partB: "3 rounds for time:\n400m run\n21 KB swings (24/16 kg)\n12 pull-ups",
    coachingNotes: "9:15 group crushed it. Linda PR'd on KB swings. 17:30 ran long — reduce KB swings to 15 next time.",
  },
  {
    id: "w-2026-04-08",
    dateKey: "2026-04-08",
    blockId: "block-2",
    isRestDay: false,
    partA: {
      movementId: "m-006",
      movementName: "Bench Press",
      prescription: "4 sets × 6 reps @ 70% 1RM",
      notes: "Spotter required above 80 kg. Watch for elbow flare in newer members.",
    },
    partB: "AMRAP 15:\n5 power cleans (75/50 kg)\n10 push-ups\n15 air squats",
    coachingNotes: "",
  },
  {
    id: "w-2026-04-09",
    dateKey: "2026-04-09",
    blockId: "block-2",
    isRestDay: false,
    partA: {
      movementId: "m-004",
      movementName: "Deadlift",
      prescription: "3 sets × 5 reps @ 80% 1RM",
      notes: "Pull from the floor with full reset each rep. No touch-and-go.",
    },
    partB: "For time:\n21-15-9\nThrusters (43/30 kg)\nBurpees",
    coachingNotes: "",
  },
  {
    id: "w-2026-04-10",
    dateKey: "2026-04-10",
    blockId: "block-2",
    isRestDay: false,
    partA: {
      movementId: "m-007",
      movementName: "Strict Press",
      prescription: "5 sets × 3 reps @ 82% 1RM",
      notes: "Strict — no leg drive. If hips are moving, reduce load.",
    },
    partB: "5 rounds:\n10 dumbbell snatches each arm (22.5/15 kg)\n200m run\n10 ring dips",
    coachingNotes: "",
  },
  {
    id: "w-2026-04-11",
    dateKey: "2026-04-11",
    blockId: "block-2",
    isRestDay: false,
    partA: {
      movementId: "m-009",
      movementName: "Power Clean",
      prescription: "5 sets × 3 reps — build to a heavy triple",
      notes: "Technique priority. Reset between reps. Not touch-and-go.",
    },
    partB: "Fight Gone Bad style — 5 rounds, 1 min each, 1 min rest:\nWall balls (9/6 kg)\nSumo deadlift high pull (35/25 kg)\nBox jumps (60/50 cm)\nPush press (35/25 kg)\nRow for calories",
    coachingNotes: "",
  },
  {
    id: "w-2026-04-12",
    dateKey: "2026-04-12",
    blockId: "block-2",
    isRestDay: false,
    partA: null,
    partB: "Teams of 2 — split reps as needed:\n3 rounds:\n1000m row\n50 thrusters (43/30 kg)\n30 chest-to-bar pull-ups",
    coachingNotes: "",
  },
  {
    id: "w-2026-04-13",
    dateKey: "2026-04-13",
    blockId: "block-2",
    isRestDay: true,
    partA: null,
    partB: "",
    coachingNotes: "",
  },
];

// ─── Helpers ───────────────────────────────────────────────────────────────────

export function getWorkoutForDate(dateKey: string): Workout | undefined {
  return WORKOUTS.find((w) => w.dateKey === dateKey);
}

export function getCurrentBlock(): ProgrammingBlock {
  return BLOCKS.find((b) => b.status === "current") ?? BLOCKS[0];
}
