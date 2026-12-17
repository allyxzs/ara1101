// main.ts — CLI of ARA 1101 Healthy Sleep Guide (Guia de Sono Saudável).
//
//   bin/ara1101 demo [--json] [--lang en|pt|es]
//   bin/ara1101 guide exemplo/sono.json [--json] [--lang en|pt|es]
//   bin/ara1101 grafico [file.svg]
//   bin/ara1101 serve [--porta 11010]
//   bin/ara1101 --version

import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { guideSleep, ErroSono } from "./sono.ts";
import { executarDemo, relatorioDemo } from "./demo.ts";
import { gerarGrafico } from "./grafico.ts";
import { servir, PORTA_PADRAO, VERSAO } from "./servidor.ts";
import type { Lang } from "./pagina.ts";

export { VERSAO };

const AJUDA = `ARA 1101 · Healthy Sleep Guide ${VERSAO}
Plain-language guidance for a healthier night — local and private.

Describe a typical night (bedtime, wake time, time to fall asleep,
caffeine, screens, naps, exercise, alcohol, meals, room temperature,
schedule regularity, morning light) and get an estimated sleep
duration, ~90-minute cycles, a 0-100 sleep-hygiene score with
transparent components, a simple evening plan and plain-language
guidance. It measures nothing and does not diagnose anything: it does
not replace a health professional.

Usage:
  ./bin/ara1101 demo                        offline demo (fictional night)
  ./bin/ara1101 demo --json                 the same demo as JSON
  ./bin/ara1101 demo --lang pt              demo report in Portuguese (en|pt|es)
  ./bin/ara1101 guide exemplo/sono.json     guide a routine from a JSON file
  ./bin/ara1101 guide file.json --json      full guide as JSON
  ./bin/ara1101 grafico                     print assets/grafico.svg
  ./bin/ara1101 grafico out.svg             write the chart to out.svg
  ./bin/ara1101 serve                       page at http://127.0.0.1:${PORTA_PADRAO}/
  ./bin/ara1101 --version                   version
  ./bin/ara1101 help                        this help

Input JSON: an object with bedtime and wakeTime ("HH:MM") and,
optionally, ageGroup (child|teen|adult|older), sleepLatencyMin,
awakenings, awakeMinutesDuringNight, caffeineMg, lastCaffeineTime,
screenMinutesLastHour, napMinutes, napStartTime, exerciseMinutes,
alcoholDrinks, heavyMealBeforeBed, roomTempC, bedtimeVariationMin,
morningLight.
`;

function opcao(args: string[], nome: string): string | undefined {
  const i = args.indexOf(nome);
  return i >= 0 ? args[i + 1] : undefined;
}

function langDe(args: string[]): Lang {
  const v = opcao(args, "--lang") ?? "en";
  if (v !== "en" && v !== "pt" && v !== "es")
    throw new ErroSono("--lang must be en, pt or es");
  return v;
}

export function main(argv: string[]): number {
  const [cmd, ...rest] = argv;
  try {
    if (cmd === "--version" || cmd === "-v" || cmd === "version") {
      console.log(`ara1101 ${VERSAO}`);
    } else if (cmd === undefined || cmd === "help" || cmd === "--help" || cmd === "-h") {
      console.log(AJUDA);
    } else if (cmd === "demo") {
      const demo = executarDemo();
      console.log(rest.includes("--json")
        ? JSON.stringify(demo, null, 2)
        : relatorioDemo(demo, langDe(rest)).trimEnd());
    } else if (cmd === "guide" || cmd === "guiar" || cmd === "analyze") {
      const file = rest.find((a) => !a.startsWith("--") &&
        a !== opcao(rest, "--lang"));
      if (!file) throw new ErroSono("usage: ara1101 guide <routine.json> [--json] [--lang en|pt|es]");
      let parsed: unknown;
      try { parsed = JSON.parse(readFileSync(file, "utf-8")); }
      catch (e) { throw new ErroSono(`could not read JSON from ${file}: ${(e as Error).message}`); }
      const guide = guideSleep(parsed);
      const lang = langDe(rest);
      const titulo = lang === "pt" ? `guia de ${file}` : lang === "es" ? `guía de ${file}` : `guide of ${file}`;
      console.log(rest.includes("--json")
        ? JSON.stringify(guide, null, 2)
        : relatorioDemo(guide, lang, titulo).trimEnd());
    } else if (cmd === "grafico") {
      const svg = gerarGrafico();
      const file = rest.find((a) => !a.startsWith("--"));
      if (file) { writeFileSync(file, svg); console.log(`wrote ${file}`); }
      else process.stdout.write(svg);
    } else if (cmd === "serve") {
      const porta = Number(opcao(rest, "--porta") ?? opcao(rest, "--port") ?? PORTA_PADRAO);
      if (!Number.isInteger(porta) || porta < 1 || porta > 65535)
        throw new ErroSono("--porta must be an integer 1..65535");
      servir(porta);
    } else {
      console.error(`unknown command: ${cmd}\n\n${AJUDA}`);
      return 2;
    }
    return 0;
  } catch (e) {
    console.error(`error: ${e instanceof Error ? e.message : String(e)}`);
    return 1;
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.exitCode = main(process.argv.slice(2));
}
