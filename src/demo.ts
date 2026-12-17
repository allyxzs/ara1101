// demo.ts — deterministic offline demo: one fictional night, fixed date.
// A late, screen-heavy routine with late caffeine and a long late nap,
// so the guide has plenty of plain-language guidance to show.
import { guideSleep } from "./sono.ts";
import type { SleepGuide, SleepInput } from "./sono.ts";
import { DICIONARIOS } from "./pagina.ts";
import type { Lang } from "./pagina.ts";

export const DATA_REFERENCIA = "2026-12-17";

export const DEMO_INPUT: SleepInput = {
  bedtime: "00:40", wakeTime: "06:50", ageGroup: "adult",
  sleepLatencyMin: 35, awakenings: 2, awakeMinutesDuringNight: 20,
  caffeineMg: 240, lastCaffeineTime: "19:30",
  screenMinutesLastHour: 50, napMinutes: 70, napStartTime: "17:00",
  exerciseMinutes: 0, alcoholDrinks: 1, heavyMealBeforeBed: true,
  roomTempC: 24, bedtimeVariationMin: 90, morningLight: false,
};

export function executarDemo(): SleepGuide {
  return guideSleep(DEMO_INPUT, DATA_REFERENCIA);
}

const fmt = (min: number) => `${Math.floor(min / 60)}h${String(Math.round(min % 60)).padStart(2, "0")}min`;

export function relatorioDemo(g: SleepGuide = executarDemo(), lang: Lang = "en",
                              titulo?: string): string {
  const d = DICIONARIOS[lang];
  const head = titulo ?? (lang === "pt" ? "demo (noite fictícia)"
    : lang === "es" ? "demo (noche ficticia)" : "demo (fictional night)");
  const lines = [
    `ARA 1101 · ${d.title} — ${head} (${g.referenceDate})`,
    `${g.input.bedtime} → ${g.input.wakeTime} · ${d.timeInBed}: ${fmt(g.timeInBedMin)} · ${d.estimatedSleep}: ${fmt(g.estimatedSleepMin)} · ${d.efficiency}: ${g.sleepEfficiencyPct}%`,
    `${d.cycles}: ${g.cyclesApprox} (${g.fullCycles} + ${g.cycleRemainderMin}min) · ${d.recommended}: ${fmt(g.recommendedMin)}–${fmt(g.recommendedMax)}`,
    `${d.score}: ${g.score}/100 (${d[`band_${g.band}` as keyof typeof d]})`,
    ...g.components.map((c) => `  ${d[`comp_${c.code}` as keyof typeof d]}: ${c.points}/${c.max}`),
    "",
    `${d.planTitle}: ${d.windDown} ${g.plan.windDownStart} · ${d.screensOff} ${g.plan.screensOffBy} · ${d.caffeineCutoff} ${g.plan.caffeineCutoff}`,
    `${d.suggestedBedtimes}: ${g.plan.suggestedBedtimes.map((s) => `${s.cycles} ${d.cycleWord}=${s.bedtime}`).join(" · ")}`,
    `${d.suggestedWakeTimes}: ${g.plan.suggestedWakeTimes.map((s) => `${s.cycles} ${d.cycleWord}=${s.wakeTime}`).join(" · ")}`,
    "",
    `${d.tipsTitle}:`,
    ...g.tips.map((tip) =>
      `  [${d[`sev_${tip.severity}` as keyof typeof d]}] ${d[`tip_${tip.code}` as keyof typeof d]}${tip.detail ? ` (${tip.detail})` : ""}`),
    "",
    d.limits,
  ];
  return lines.join("\n") + "\n";
}
