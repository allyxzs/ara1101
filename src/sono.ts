// sono.ts — core of ARA 1101 Healthy Sleep Guide (Guia de Sono Saudável).
//
// Plain-language sleep-hygiene guide over numbers the user describes:
// bedtime / wake time, time to fall asleep, night awakenings, caffeine,
// screens, naps, exercise, alcohol, meals, room temperature, schedule
// regularity and morning light become an estimated sleep duration,
// ~90-minute cycles, a 0–100 hygiene score (transparent components),
// a simple evening plan and guidance codes the UI translates into
// EN/PT/ES.
//
// Honest limits: this measures nothing. It has no sensor, no wearable
// and no medical knowledge of the person; cycle maths is an average
// (~90 min) and the stage arc is illustrative, not measured sleep
// stages. It does NOT diagnose anything and does not replace a health
// professional. Persistent sleep problems deserve professional care.

export class ErroSono extends Error {}

export type AgeGroup = "child" | "teen" | "adult" | "older";
export type Severity = "good" | "info" | "warn";

export interface SleepInput {
  bedtime: string; // "HH:MM"
  wakeTime: string; // "HH:MM"
  ageGroup?: AgeGroup;
  sleepLatencyMin?: number; // time to fall asleep
  awakenings?: number; // times waking in the night
  awakeMinutesDuringNight?: number;
  caffeineMg?: number;
  lastCaffeineTime?: string; // "HH:MM"
  screenMinutesLastHour?: number; // screen minutes in the last hour before bed
  napMinutes?: number;
  napStartTime?: string; // "HH:MM"
  exerciseMinutes?: number;
  alcoholDrinks?: number;
  heavyMealBeforeBed?: boolean;
  roomTempC?: number;
  bedtimeVariationMin?: number; // weekday vs weekend bedtime shift
  morningLight?: boolean;
}

export interface Tip {
  code: string;
  severity: Severity;
  detail: string; // language-neutral numbers, e.g. "sleepMin=335 targetMin=420"
}

export interface Component {
  code: string;
  points: number;
  max: number;
}

export interface CycleSpan {
  index: number;
  start: string;
  end: string;
}

export interface SleepGuide {
  input: Required<Omit<SleepInput, "lastCaffeineTime" | "napStartTime">> & {
    lastCaffeineTime: string | null;
    napStartTime: string | null;
  };
  referenceDate: string;
  timeInBedMin: number;
  estimatedSleepMin: number;
  sleepEfficiencyPct: number;
  recommendedMin: number;
  recommendedMax: number;
  durationBand: "short" | "within" | "long";
  cyclesApprox: number;
  fullCycles: number;
  cycleRemainderMin: number;
  cycleTimeline: CycleSpan[];
  score: number;
  band: "excellent" | "good" | "fair" | "poor";
  components: Component[];
  tips: Tip[];
  plan: {
    windDownStart: string;
    screensOffBy: string;
    caffeineCutoff: string;
    suggestedBedtimes: { cycles: number; bedtime: string }[];
    suggestedWakeTimes: { cycles: number; wakeTime: string }[];
  };
  sleepDebtWeekMin: number;
}

export const CYCLE_MIN = 90;

// General sleep-duration ranges by age group (minutes). Widely published
// general guidance, shown as orientation only — individual needs vary.
const RECOMMENDED: Record<AgeGroup, [number, number]> = {
  child: [540, 720], // 9–12 h
  teen: [480, 600], // 8–10 h
  adult: [420, 540], // 7–9 h
  older: [420, 480], // 7–8 h
};

const round2 = (v: number) => Math.round(v * 100) / 100;
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

export function parseTime(value: unknown, field: string): number {
  if (typeof value !== "string" || !/^([01]\d|2[0-3]):[0-5]\d$/.test(value))
    throw new ErroSono(`${field} must be a time "HH:MM" (00:00–23:59)`);
  const [h, m] = value.split(":").map(Number);
  return h * 60 + m;
}

export function formatTime(minutes: number): string {
  const t = ((Math.round(minutes) % 1440) + 1440) % 1440;
  return `${String(Math.floor(t / 60)).padStart(2, "0")}:${String(t % 60).padStart(2, "0")}`;
}

/** Minutes going forward on the clock from `from` to `to` (wraps midnight). */
export function minutesBetween(from: number, to: number): number {
  return ((to - from) % 1440 + 1440) % 1440;
}

function num(value: unknown, field: string, lo: number, hi: number, fallback: number): number {
  if (value === undefined || value === null) return fallback;
  if (typeof value !== "number" || !Number.isFinite(value) || value < lo || value > hi)
    throw new ErroSono(`${field} must be a number between ${lo} and ${hi}`);
  return value;
}

function bool(value: unknown, field: string, fallback: boolean): boolean {
  if (value === undefined || value === null) return fallback;
  if (typeof value !== "boolean") throw new ErroSono(`${field} must be true or false`);
  return value;
}

export function guideSleep(raw: unknown, referenceDate = "2026-12-17"): SleepGuide {
  if (typeof raw !== "object" || raw === null || Array.isArray(raw))
    throw new ErroSono("input must be a JSON object describing your sleep routine");
  const r = raw as Record<string, unknown>;

  const bed = parseTime(r.bedtime, "bedtime");
  const wake = parseTime(r.wakeTime, "wakeTime");
  const ageGroup = (r.ageGroup ?? "adult") as AgeGroup;
  if (!(ageGroup in RECOMMENDED))
    throw new ErroSono('ageGroup must be "child", "teen", "adult" or "older"');

  const latency = num(r.sleepLatencyMin, "sleepLatencyMin", 0, 300, 15);
  const awakenings = num(r.awakenings, "awakenings", 0, 30, 0);
  const awakeMin = num(r.awakeMinutesDuringNight, "awakeMinutesDuringNight", 0, 600, awakenings * 10);
  const caffeineMg = num(r.caffeineMg, "caffeineMg", 0, 2000, 0);
  const lastCaffeine = r.lastCaffeineTime == null ? null : parseTime(r.lastCaffeineTime, "lastCaffeineTime");
  const screenMin = num(r.screenMinutesLastHour, "screenMinutesLastHour", 0, 60, 0);
  const napMin = num(r.napMinutes, "napMinutes", 0, 600, 0);
  const napStart = r.napStartTime == null ? null : parseTime(r.napStartTime, "napStartTime");
  const exerciseMin = num(r.exerciseMinutes, "exerciseMinutes", 0, 600, 0);
  const alcohol = num(r.alcoholDrinks, "alcoholDrinks", 0, 30, 0);
  const heavyMeal = bool(r.heavyMealBeforeBed, "heavyMealBeforeBed", false);
  const roomTempC = num(r.roomTempC, "roomTempC", -10, 45, 19);
  const variation = num(r.bedtimeVariationMin, "bedtimeVariationMin", 0, 720, 30);
  const morningLight = bool(r.morningLight, "morningLight", false);

  const timeInBedMin = minutesBetween(bed, wake);
  if (timeInBedMin === 0) throw new ErroSono("bedtime and wakeTime must be different");
  if (timeInBedMin > 960) throw new ErroSono("time in bed over 16 h — check bedtime and wakeTime");
  const estimatedSleepMin = Math.max(0, timeInBedMin - latency - awakeMin);
  const efficiency = timeInBedMin ? round2((estimatedSleepMin / timeInBedMin) * 100) : 0;
  const [recMin, recMax] = RECOMMENDED[ageGroup];
  const durationBand = estimatedSleepMin < recMin ? "short" : estimatedSleepMin > recMax ? "long" : "within";

  const cyclesApprox = round2(estimatedSleepMin / CYCLE_MIN);
  const fullCycles = Math.floor(estimatedSleepMin / CYCLE_MIN);
  const remainder = estimatedSleepMin - fullCycles * CYCLE_MIN;
  const sleepStart = bed + latency;
  const cycleTimeline: CycleSpan[] = [];
  for (let i = 0; i < fullCycles; i++) {
    cycleTimeline.push({
      index: i + 1,
      start: formatTime(sleepStart + i * CYCLE_MIN),
      end: formatTime(sleepStart + (i + 1) * CYCLE_MIN),
    });
  }

  // ---- hygiene score components (transparent, sums to 100) ----
  const durationPts = durationBand === "within" ? 30
    : durationBand === "short" ? round2(30 * clamp(estimatedSleepMin / recMin, 0, 1))
    : round2(Math.max(18, 30 - (estimatedSleepMin - recMax) / 30));
  const regularityPts = variation <= 30 ? 15 : variation <= 60 ? 11 : variation <= 90 ? 7 : variation <= 120 ? 4 : 1;

  const caffeineGapH = caffeineMg > 0 && lastCaffeine !== null
    ? minutesBetween(lastCaffeine, bed) / 60 : null;
  let caffeinePts: number;
  if (caffeineMg === 0) caffeinePts = 15;
  else if (caffeineGapH === null) caffeinePts = 8; // amount known, timing unknown
  else if (caffeineGapH >= 8) caffeinePts = 13;
  else if (caffeineGapH >= 6) caffeinePts = 10;
  else if (caffeineGapH >= 4) caffeinePts = 6;
  else if (caffeineGapH >= 2) caffeinePts = 3;
  else caffeinePts = 1;
  if (caffeineMg > 400) caffeinePts = Math.max(0, caffeinePts - 3);

  const screensPts = screenMin === 0 ? 15 : screenMin <= 15 ? 12 : screenMin <= 30 ? 9 : screenMin <= 45 ? 5 : 2;

  const napLate = napMin > 0 && napStart !== null && napStart >= 15 * 60;
  let napPts: number;
  if (napMin === 0) napPts = 10;
  else if (napMin <= 30) napPts = napLate ? 5 : 9;
  else if (napMin <= 60) napPts = napLate ? 2 : 4;
  else napPts = napLate ? 0 : 1;

  const routinePts =
    (exerciseMin >= 30 ? 4 : exerciseMin >= 10 ? 2 : 0) +
    (alcohol === 0 ? 4 : alcohol === 1 ? 2 : 0) +
    (heavyMeal ? 0 : 3) +
    (roomTempC >= 16 && roomTempC <= 20 ? 2 : roomTempC > 20 && roomTempC <= 23 ? 1 : 0) +
    (morningLight ? 2 : 0);

  const components: Component[] = [
    { code: "duration", points: durationPts, max: 30 },
    { code: "regularity", points: regularityPts, max: 15 },
    { code: "caffeine", points: caffeinePts, max: 15 },
    { code: "screens", points: screensPts, max: 15 },
    { code: "naps", points: napPts, max: 10 },
    { code: "routine", points: routinePts, max: 15 },
  ];
  const score = round2(components.reduce((s, c) => s + c.points, 0));
  const band = score >= 85 ? "excellent" : score >= 70 ? "good" : score >= 50 ? "fair" : "poor";

  // ---- plain-language guidance codes (translated by the UI) ----
  const tips: Tip[] = [];
  const tip = (code: string, severity: Severity, detail: string) => tips.push({ code, severity, detail });
  if (durationBand === "short") tip("duration_short", "warn", `sleepMin=${estimatedSleepMin} targetMin=${recMin}`);
  else if (durationBand === "long") tip("duration_long", "info", `sleepMin=${estimatedSleepMin} targetMax=${recMax}`);
  else tip("duration_good", "good", `sleepMin=${estimatedSleepMin} rangeMin=${recMin}-${recMax}`);
  if (latency > 30) tip("latency_long", "warn", `latencyMin=${latency}`);
  if (efficiency < 85) tip("efficiency_low", "warn", `efficiencyPct=${efficiency}`);
  if (caffeineMg > 400) tip("caffeine_high", "warn", `caffeineMg=${caffeineMg}`);
  if (caffeineGapH !== null && caffeineGapH < 6)
    tip("caffeine_late", "warn", `hoursBeforeBed=${round2(caffeineGapH)} cutoff=${formatTime(bed - 480)}`);
  else if (caffeineMg > 0 && caffeineGapH !== null && caffeineGapH >= 8)
    tip("caffeine_ok", "good", `hoursBeforeBed=${round2(caffeineGapH)}`);
  if (screenMin > 30) tip("screens_close", "warn", `screenMin=${screenMin} screensOffBy=${formatTime(bed - 60)}`);
  else if (screenMin <= 15) tip("screens_ok", "good", `screenMin=${screenMin}`);
  if (napMin > 30) tip("nap_long", "warn", `napMin=${napMin}`);
  if (napLate) tip("nap_late", "warn", `napStart=${formatTime(napStart as number)}`);
  else if (napMin > 0 && napMin <= 30) tip("nap_ok", "good", `napMin=${napMin}`);
  if (variation > 60) tip("irregular_schedule", "warn", `variationMin=${variation}`);
  else if (variation <= 30) tip("regular_schedule", "good", `variationMin=${variation}`);
  if (roomTempC > 23) tip("room_warm", "warn", `roomTempC=${roomTempC}`);
  else if (roomTempC < 16) tip("room_cold", "info", `roomTempC=${roomTempC}`);
  if (alcohol >= 1) tip("alcohol", "warn", `drinks=${alcohol}`);
  if (heavyMeal) tip("heavy_meal", "warn", "");
  if (exerciseMin >= 30) tip("exercise_good", "good", `exerciseMin=${exerciseMin}`);
  else if (exerciseMin === 0) tip("no_exercise", "info", "");
  if (morningLight) tip("morning_light_good", "good", "");
  else tip("no_morning_light", "info", "");
  if (fullCycles >= 3 && remainder > 15 && remainder < 75)
    tip("wake_mid_cycle", "info", `cycles=${cyclesApprox} remainderMin=${remainder}`);
  else if (fullCycles >= 3) tip("cycles_aligned", "good", `cycles=${cyclesApprox}`);
  if (score >= 70) tip("keep_routine", "good", `score=${score}`);
  tip("seek_help_if_persistent", "info", "");

  const plan = {
    windDownStart: formatTime(bed - 60),
    screensOffBy: formatTime(bed - 60),
    caffeineCutoff: formatTime(bed - 480),
    suggestedBedtimes: [4, 5, 6].map((cycles) => ({
      cycles, bedtime: formatTime(wake - latency - cycles * CYCLE_MIN),
    })),
    suggestedWakeTimes: [4, 5, 6].map((cycles) => ({
      cycles, wakeTime: formatTime(bed + latency + cycles * CYCLE_MIN),
    })),
  };

  return {
    input: {
      bedtime: formatTime(bed), wakeTime: formatTime(wake), ageGroup,
      sleepLatencyMin: latency, awakenings, awakeMinutesDuringNight: awakeMin,
      caffeineMg, lastCaffeineTime: lastCaffeine === null ? null : formatTime(lastCaffeine),
      screenMinutesLastHour: screenMin, napMinutes: napMin,
      napStartTime: napStart === null ? null : formatTime(napStart),
      exerciseMinutes: exerciseMin, alcoholDrinks: alcohol,
      heavyMealBeforeBed: heavyMeal, roomTempC, bedtimeVariationMin: variation,
      morningLight,
    },
    referenceDate,
    timeInBedMin, estimatedSleepMin, sleepEfficiencyPct: efficiency,
    recommendedMin: recMin, recommendedMax: recMax, durationBand,
    cyclesApprox, fullCycles, cycleRemainderMin: remainder, cycleTimeline,
    score, band, components, tips, plan,
    sleepDebtWeekMin: Math.max(0, recMin - estimatedSleepMin) * 7,
  };
}

export const TIP_CODES = [
  "duration_short", "duration_long", "duration_good", "latency_long",
  "efficiency_low", "caffeine_high", "caffeine_late", "caffeine_ok",
  "screens_close", "screens_ok", "nap_long", "nap_late", "nap_ok",
  "irregular_schedule", "regular_schedule", "room_warm", "room_cold",
  "alcohol", "heavy_meal", "exercise_good", "no_exercise",
  "morning_light_good", "no_morning_light", "wake_mid_cycle",
  "cycles_aligned", "keep_routine", "seek_help_if_persistent",
] as const;
