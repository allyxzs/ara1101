import { test } from "node:test";
import assert from "node:assert/strict";
import { guideSleep, parseTime, formatTime, minutesBetween, ErroSono, TIP_CODES } from "../src/sono.ts";
import { executarDemo, relatorioDemo } from "../src/demo.ts";
import { gerarGrafico } from "../src/grafico.ts";

const good = {
  bedtime: "23:00", wakeTime: "07:00", sleepLatencyMin: 15, awakenings: 0,
  awakeMinutesDuringNight: 0, caffeineMg: 100, lastCaffeineTime: "10:00",
  screenMinutesLastHour: 0, napMinutes: 0, exerciseMinutes: 40,
  alcoholDrinks: 0, heavyMealBeforeBed: false, roomTempC: 18,
  bedtimeVariationMin: 15, morningLight: true,
};

test("duration wraps midnight and subtracts latency and awake time", () => {
  const g = guideSleep({ bedtime: "23:30", wakeTime: "06:30", sleepLatencyMin: 30, awakeMinutesDuringNight: 15 });
  assert.equal(g.timeInBedMin, 420);
  assert.equal(g.estimatedSleepMin, 375);
  assert.equal(g.sleepEfficiencyPct, 89.29);
  assert.equal(minutesBetween(parseTime("23:00", "x"), parseTime("01:00", "x")), 120);
  assert.equal(formatTime(-30), "23:30");
});

test("cycles of ~90 min, timeline and suggested times line up", () => {
  const g = guideSleep(good); // 23:15 asleep -> 07:00 = 465 min
  assert.equal(g.estimatedSleepMin, 465);
  assert.equal(g.cyclesApprox, 5.17);
  assert.equal(g.fullCycles, 5);
  assert.equal(g.cycleRemainderMin, 15);
  assert.equal(g.cycleTimeline.length, 5);
  assert.deepEqual(g.cycleTimeline[0], { index: 1, start: "23:15", end: "00:45" });
  assert.equal(g.plan.suggestedBedtimes.find((s) => s.cycles === 5)?.bedtime, "23:15");
  assert.equal(g.plan.suggestedWakeTimes.find((s) => s.cycles === 5)?.wakeTime, "06:45");
  assert.equal(g.plan.windDownStart, "22:00");
  assert.equal(g.plan.caffeineCutoff, "15:00");
});

test("a healthy routine scores high with mostly good tips", () => {
  const g = guideSleep(good);
  assert.ok(g.score >= 95, `score ${g.score}`);
  assert.equal(g.band, "excellent");
  assert.equal(g.durationBand, "within");
  const codes = g.tips.map((t) => t.code);
  assert.ok(codes.includes("duration_good") && codes.includes("keep_routine"));
  assert.ok(codes.includes("seek_help_if_persistent"));
  assert.equal(g.sleepDebtWeekMin, 0);
});

test("demo night is short, low-scoring and warns about the habits", () => {
  const g = executarDemo();
  assert.equal(g.estimatedSleepMin, 315);
  assert.equal(g.durationBand, "short");
  assert.equal(g.score, 39.5);
  assert.equal(g.band, "poor");
  const codes = g.tips.map((t) => t.code);
  for (const c of ["duration_short", "latency_long", "caffeine_late", "screens_close",
    "nap_long", "nap_late", "irregular_schedule", "room_warm", "alcohol",
    "heavy_meal", "no_exercise", "no_morning_light", "wake_mid_cycle",
    "seek_help_if_persistent"])
    assert.ok(codes.includes(c), `missing tip ${c}`);
  assert.equal(g.sleepDebtWeekMin, 735);
});

test("components sum to the score and stay within their maxima", () => {
  for (const g of [executarDemo(), guideSleep(good)]) {
    assert.equal(g.components.reduce((s, c) => s + c.max, 0), 100);
    assert.equal(Math.round(g.components.reduce((s, c) => s + c.points, 0) * 100) / 100, g.score);
    for (const c of g.components) assert.ok(c.points >= 0 && c.points <= c.max);
  }
});

test("age groups change the recommended range", () => {
  const base = { bedtime: "21:00", wakeTime: "06:00", sleepLatencyMin: 0, awakeMinutesDuringNight: 0 };
  assert.equal(guideSleep({ ...base, ageGroup: "child" }).recommendedMin, 540);
  assert.equal(guideSleep({ ...base, ageGroup: "teen" }).recommendedMax, 600);
  assert.equal(guideSleep({ ...base, ageGroup: "older" }).recommendedMax, 480);
  assert.equal(guideSleep({ ...base, ageGroup: "child" }).durationBand, "within");
});

test("caffeine, screens and nap rules move the score the right way", () => {
  const early = guideSleep({ ...good, lastCaffeineTime: "09:00" });
  const late = guideSleep({ ...good, lastCaffeineTime: "21:30" });
  assert.ok(late.score < early.score);
  assert.ok(late.tips.some((t) => t.code === "caffeine_late"));
  const screens = guideSleep({ ...good, screenMinutesLastHour: 55 });
  assert.ok(screens.tips.some((t) => t.code === "screens_close"));
  const nap = guideSleep({ ...good, napMinutes: 20, napStartTime: "13:00" });
  assert.ok(nap.tips.some((t) => t.code === "nap_ok"));
});

test("validation rejects bad times, ranges and types", () => {
  assert.throws(() => guideSleep({ bedtime: "25:00", wakeTime: "07:00" }), ErroSono);
  assert.throws(() => guideSleep({ bedtime: "23:00" }), ErroSono);
  assert.throws(() => guideSleep({ bedtime: "23:00", wakeTime: "23:00" }), ErroSono);
  assert.throws(() => guideSleep({ ...good, screenMinutesLastHour: 90 }), ErroSono);
  assert.throws(() => guideSleep({ ...good, caffeineMg: -5 }), ErroSono);
  assert.throws(() => guideSleep({ ...good, ageGroup: "baby" }), ErroSono);
  assert.throws(() => guideSleep({ ...good, morningLight: "yes" }), ErroSono);
  assert.throws(() => guideSleep(null), ErroSono);
  assert.throws(() => guideSleep([good]), ErroSono);
});

test("every tip code produced is a known translatable code", () => {
  const known = new Set<string>(TIP_CODES);
  for (const g of [executarDemo(), guideSleep(good)])
    for (const t of g.tips) assert.ok(known.has(t.code), t.code);
});

test("demo, reports in 3 languages and chart are deterministic", () => {
  assert.deepEqual(executarDemo(), executarDemo());
  assert.equal(gerarGrafico(), gerarGrafico());
  assert.ok(gerarGrafico().includes("score 39.5/100"));
  assert.ok(relatorioDemo(executarDemo(), "en").includes("does not replace a health professional"));
  assert.ok(relatorioDemo(executarDemo(), "pt").includes("Não substitui um profissional de saúde"));
  assert.ok(relatorioDemo(executarDemo(), "es").includes("No sustituye a un profesional de la salud"));
});
