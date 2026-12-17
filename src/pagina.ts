// pagina.ts — trilingual page (EN default, PT, ES): indigo/violet
// crescent moon, sleep-cycle arc and glass cards. Every UI string comes
// from DICIONARIOS; all three languages share the exact same key set
// (enforced by tests/i18n.test.ts, including every tip code from
// sono.ts). Preference is saved in localStorage; English is the
// default with no saved choice. The arc is illustrative (~90-minute
// cycles), never a measurement of real sleep stages.

export const DICIONARIOS = {
  en: {
    title: "Healthy Sleep Guide",
    subtitle: "Plain-language guidance for a healthier night: duration, ~90-minute cycles and sleep-hygiene habits.",
    moonTag: "Crescent moon · local only",
    estimatedSleep: "Estimated sleep",
    timeInBed: "Time in bed",
    efficiency: "Sleep efficiency",
    cycles: "Cycles (~90 min)",
    recommended: "General range for your age group",
    score: "Sleep-hygiene score",
    components: "Where the points come from",
    arcTitle: "Your night as an arc of cycles",
    arcNote: "Illustrative arc: each block is one average ~90-minute cycle (light → deep → dream). It does not measure your real sleep stages.",
    planTitle: "A simple evening plan",
    windDown: "Start winding down",
    screensOff: "Screens off by",
    caffeineCutoff: "Last caffeine by",
    suggestedBedtimes: "Bedtimes for full cycles before your wake time",
    suggestedWakeTimes: "Wake times after full cycles from your bedtime",
    cycleWord: "cycles",
    tipsTitle: "Guidance in plain language",
    formTitle: "Describe your routine",
    formHint: "Type what a typical night looks like; nothing leaves this machine.",
    fBedtime: "Bedtime", fWake: "Wake time", fAge: "Age group",
    age_child: "Child (6–12)", age_teen: "Teen (13–18)", age_adult: "Adult", age_older: "Older adult",
    fLatency: "Minutes to fall asleep", fAwakenings: "Times waking at night",
    fAwakeMin: "Minutes awake at night", fCaffeineMg: "Caffeine in the day (mg)",
    fLastCaffeine: "Last caffeine at", fScreens: "Screen minutes in the last hour",
    fNapMin: "Nap minutes", fNapStart: "Nap starts at",
    fExercise: "Exercise minutes", fAlcohol: "Alcohol drinks in the evening",
    fHeavyMeal: "Heavy meal close to bed", fRoomTemp: "Bedroom temperature (°C)",
    fVariation: "Bedtime shift on weekends (min)", fMorningLight: "Morning daylight",
    guide: "Guide my sleep", loadDemo: "Reload fictional demo",
    result: "Your guide", loading: "Loading the fictional demo night…",
    error: "Could not build the guide. Check the values and try again.",
    demoNote: "Showing a fictional demo night. Fill the form with your routine to see your own guide.",
    hoursShort: "h", minutesShort: "min",
    band_excellent: "Excellent", band_good: "Good", band_fair: "Fair", band_poor: "Needs care",
    comp_duration: "Duration", comp_regularity: "Regular schedule", comp_caffeine: "Caffeine timing",
    comp_screens: "Screens before bed", comp_naps: "Naps", comp_routine: "Daytime routine & room",
    sev_good: "Going well", sev_info: "Worth knowing", sev_warn: "Worth changing",
    tip_duration_short: "You are sleeping less than the general range for your age group. Try moving bedtime earlier in small 15-minute steps.",
    tip_duration_long: "You sleep longer than the general range. That can be fine, but if you still wake up tired, mention it to a health professional.",
    tip_duration_good: "Your sleep duration sits inside the general range for your age group. Keep protecting that time.",
    tip_latency_long: "Taking a long time to fall asleep often means the mind is still racing. A calm last hour — dim lights, no work, a shower or reading — helps the body switch off.",
    tip_efficiency_low: "A good part of the night is spent awake in bed. If you cannot sleep after about 20 minutes, get up, do something quiet in low light, and return when sleepy.",
    tip_caffeine_high: "That is a lot of caffeine for one day. Cutting down gradually, instead of all at once, avoids headaches.",
    tip_caffeine_late: "Caffeine stays in the body for many hours and can make sleep lighter, even if you fall asleep easily. Try keeping the last coffee or energy drink before the cutoff in your plan.",
    tip_caffeine_ok: "Your last caffeine is well before bedtime, so it should not be disturbing your night.",
    tip_screens_close: "Bright screens in the last hour tell the brain it is still daytime. Try switching them off an hour before bed, or at least dimming them and using night mode.",
    tip_screens_ok: "Little screen time in the last hour — your brain gets a clear 'night is coming' signal.",
    tip_nap_long: "Long naps can steal sleepiness from the night. A short nap of 20–30 minutes refreshes without that cost.",
    tip_nap_late: "Napping late in the afternoon makes it harder to fall asleep at night. If you nap, earlier is better — ideally before mid-afternoon.",
    tip_nap_ok: "A short, early nap like that usually helps without hurting the night.",
    tip_irregular_schedule: "Big shifts between weekday and weekend bedtimes confuse the body clock, like a mini jet lag every Monday. Keeping wake time steady helps most.",
    tip_regular_schedule: "A steady schedule is one of the strongest sleep habits — your body clock knows what to expect.",
    tip_room_warm: "A warm bedroom makes deep sleep harder; most people sleep better in a cool room, roughly 16–20 °C. Ventilation or lighter bedding can help.",
    tip_room_cold: "A very cold room can also fragment sleep. Aim for cool and comfortable, roughly 16–20 °C.",
    tip_alcohol: "Alcohol may help you fall asleep faster, but it makes sleep lighter and more broken later in the night. Less, or earlier, is kinder to your night.",
    tip_heavy_meal: "A heavy meal close to bedtime keeps digestion working when the body wants to rest. A lighter dinner, finished a few hours before bed, usually sleeps better.",
    tip_exercise_good: "Regular daytime exercise is one of the best natural sleep aids. Keep it up — ideally not right before bed.",
    tip_no_exercise: "Moving during the day builds healthy sleepiness at night. Even a 30-minute walk helps.",
    tip_morning_light_good: "Morning daylight anchors your body clock and makes evening sleepiness arrive on time.",
    tip_no_morning_light: "Getting daylight soon after waking — a walk, breakfast by a window — helps your body clock set the day and the night.",
    tip_wake_mid_cycle: "Your wake time may land in the middle of a ~90-minute cycle, which can feel groggy. The suggested times in your plan line up with the end of a cycle.",
    tip_cycles_aligned: "Your night lines up nicely with full ~90-minute cycles, which usually makes waking up feel easier.",
    tip_keep_routine: "Your habits are already supporting your sleep. The best next step is simply keeping this routine steady.",
    tip_seek_help_if_persistent: "If sleep problems persist for weeks — loud snoring, pauses in breathing, strong daytime sleepiness or insomnia — please talk to a health professional. This guide cannot diagnose anything.",
    limits: "Honest limits: this guide measures nothing — no sensor, no wearable, no diagnosis. It reasons over the routine you describe, with average ~90-minute cycles and general age ranges. It does not replace a health professional; persistent sleep problems, loud snoring or breathing pauses deserve medical care. The demo night is fictional.",
    footer: "ARA 1101 · runs only on 127.0.0.1 · no account, no telemetry, no external network.",
  },
  pt: {
    title: "Guia de Sono Saudável",
    subtitle: "Orientação em linguagem simples para uma noite mais saudável: duração, ciclos de ~90 minutos e hábitos de higiene do sono.",
    moonTag: "Lua crescente · só local",
    estimatedSleep: "Sono estimado",
    timeInBed: "Tempo na cama",
    efficiency: "Eficiência do sono",
    cycles: "Ciclos (~90 min)",
    recommended: "Faixa geral para sua idade",
    score: "Pontuação de higiene do sono",
    components: "De onde vêm os pontos",
    arcTitle: "Sua noite como um arco de ciclos",
    arcNote: "Arco ilustrativo: cada bloco é um ciclo médio de ~90 minutos (leve → profundo → sonhos). Ele não mede suas fases reais do sono.",
    planTitle: "Um plano simples para a noite",
    windDown: "Comece a desacelerar",
    screensOff: "Telas desligadas até",
    caffeineCutoff: "Última cafeína até",
    suggestedBedtimes: "Horários de dormir para ciclos completos antes de acordar",
    suggestedWakeTimes: "Horários de acordar após ciclos completos",
    cycleWord: "ciclos",
    tipsTitle: "Orientação em linguagem simples",
    formTitle: "Descreva sua rotina",
    formHint: "Digite como é uma noite típica; nada sai desta máquina.",
    fBedtime: "Hora de dormir", fWake: "Hora de acordar", fAge: "Faixa de idade",
    age_child: "Criança (6–12)", age_teen: "Adolescente (13–18)", age_adult: "Adulto", age_older: "Idoso",
    fLatency: "Minutos para pegar no sono", fAwakenings: "Vezes que acorda à noite",
    fAwakeMin: "Minutos acordado à noite", fCaffeineMg: "Cafeína no dia (mg)",
    fLastCaffeine: "Última cafeína às", fScreens: "Minutos de tela na última hora",
    fNapMin: "Minutos de cochilo", fNapStart: "Cochilo começa às",
    fExercise: "Minutos de exercício", fAlcohol: "Doses de álcool à noite",
    fHeavyMeal: "Refeição pesada perto de dormir", fRoomTemp: "Temperatura do quarto (°C)",
    fVariation: "Mudança do horário no fim de semana (min)", fMorningLight: "Luz do dia pela manhã",
    guide: "Guiar meu sono", loadDemo: "Recarregar demo fictícia",
    result: "Seu guia", loading: "Carregando a noite fictícia da demo…",
    error: "Não foi possível montar o guia. Confira os valores e tente de novo.",
    demoNote: "Mostrando uma noite fictícia de demonstração. Preencha o formulário com sua rotina para ver seu guia.",
    hoursShort: "h", minutesShort: "min",
    band_excellent: "Excelente", band_good: "Bom", band_fair: "Regular", band_poor: "Precisa de cuidado",
    comp_duration: "Duração", comp_regularity: "Horário regular", comp_caffeine: "Horário da cafeína",
    comp_screens: "Telas antes de dormir", comp_naps: "Cochilos", comp_routine: "Rotina do dia e quarto",
    sev_good: "Indo bem", sev_info: "Vale saber", sev_warn: "Vale mudar",
    tip_duration_short: "Você está dormindo menos que a faixa geral para sua idade. Tente adiantar o horário de dormir em passos pequenos de 15 minutos.",
    tip_duration_long: "Você dorme mais que a faixa geral. Pode ser normal, mas se mesmo assim acorda cansado, comente com um profissional de saúde.",
    tip_duration_good: "A duração do seu sono está dentro da faixa geral para sua idade. Continue protegendo esse tempo.",
    tip_latency_long: "Demorar para pegar no sono geralmente é a mente ainda acelerada. Uma última hora calma — luz baixa, sem trabalho, um banho ou leitura — ajuda o corpo a desligar.",
    tip_efficiency_low: "Boa parte da noite é passada acordado na cama. Se não dormir em uns 20 minutos, levante, faça algo tranquilo com pouca luz e volte quando der sono.",
    tip_caffeine_high: "Isso é bastante cafeína para um dia. Reduzir aos poucos, em vez de cortar de uma vez, evita dor de cabeça.",
    tip_caffeine_late: "A cafeína fica no corpo por muitas horas e pode deixar o sono mais leve, mesmo que você pegue no sono fácil. Tente manter o último café ou energético antes do limite do seu plano.",
    tip_caffeine_ok: "Sua última cafeína é bem antes de dormir, então não deve estar atrapalhando sua noite.",
    tip_screens_close: "Telas brilhantes na última hora dizem ao cérebro que ainda é dia. Tente desligá-las uma hora antes de dormir, ou ao menos reduzir o brilho e usar modo noturno.",
    tip_screens_ok: "Pouca tela na última hora — seu cérebro recebe um sinal claro de que a noite está chegando.",
    tip_nap_long: "Cochilos longos roubam o sono da noite. Um cochilo curto de 20–30 minutos revigora sem esse custo.",
    tip_nap_late: "Cochilar no fim da tarde dificulta pegar no sono à noite. Se for cochilar, mais cedo é melhor — idealmente antes do meio da tarde.",
    tip_nap_ok: "Um cochilo curto e cedo assim costuma ajudar sem prejudicar a noite.",
    tip_irregular_schedule: "Grandes mudanças de horário entre semana e fim de semana confundem o relógio do corpo, como um mini jet lag toda segunda. Manter a hora de acordar estável ajuda muito.",
    tip_regular_schedule: "Horário estável é um dos hábitos de sono mais fortes — seu relógio do corpo sabe o que esperar.",
    tip_room_warm: "Quarto quente dificulta o sono profundo; a maioria dorme melhor num ambiente fresco, por volta de 16–20 °C. Ventilação ou roupa de cama mais leve podem ajudar.",
    tip_room_cold: "Quarto muito frio também pode fragmentar o sono. Busque fresco e confortável, por volta de 16–20 °C.",
    tip_alcohol: "O álcool pode ajudar a pegar no sono mais rápido, mas deixa o sono mais leve e quebrado depois. Menos, ou mais cedo, é mais gentil com sua noite.",
    tip_heavy_meal: "Refeição pesada perto de dormir mantém a digestão trabalhando quando o corpo quer descansar. Um jantar mais leve, terminando algumas horas antes, costuma dormir melhor.",
    tip_exercise_good: "Exercício regular durante o dia é um dos melhores remédios naturais para o sono. Continue — idealmente não logo antes de dormir.",
    tip_no_exercise: "Mover-se durante o dia cria um sono saudável à noite. Até uma caminhada de 30 minutos ajuda.",
    tip_morning_light_good: "A luz do dia pela manhã ancora seu relógio do corpo e faz o sono da noite chegar na hora.",
    tip_no_morning_light: "Pegar luz do dia logo ao acordar — uma caminhada, café da manhã perto da janela — ajuda o relógio do corpo a acertar o dia e a noite.",
    tip_wake_mid_cycle: "Seu horário de acordar pode cair no meio de um ciclo de ~90 minutos, o que dá aquela sensação de ressaca do sono. Os horários sugeridos no plano alinham com o fim de um ciclo.",
    tip_cycles_aligned: "Sua noite se alinha bem com ciclos completos de ~90 minutos, o que costuma facilitar o acordar.",
    tip_keep_routine: "Seus hábitos já estão apoiando seu sono. O melhor próximo passo é simplesmente manter essa rotina estável.",
    tip_seek_help_if_persistent: "Se os problemas de sono persistirem por semanas — ronco alto, pausas na respiração, sonolência forte durante o dia ou insônia — procure um profissional de saúde. Este guia não diagnostica nada.",
    limits: "Limites honestos: este guia não mede nada — sem sensor, sem relógio inteligente, sem diagnóstico. Ele raciocina sobre a rotina que você descreve, com ciclos médios de ~90 minutos e faixas gerais por idade. Não substitui um profissional de saúde; problemas persistentes de sono, ronco alto ou pausas na respiração merecem cuidado médico. A noite da demo é fictícia.",
    footer: "ARA 1101 · roda só em 127.0.0.1 · sem conta, sem telemetria, sem rede externa.",
  },
  es: {
    title: "Guía de Sueño Saludable",
    subtitle: "Orientación en lenguaje sencillo para una noche más saludable: duración, ciclos de ~90 minutos y hábitos de higiene del sueño.",
    moonTag: "Luna creciente · solo local",
    estimatedSleep: "Sueño estimado",
    timeInBed: "Tiempo en la cama",
    efficiency: "Eficiencia del sueño",
    cycles: "Ciclos (~90 min)",
    recommended: "Rango general para tu edad",
    score: "Puntuación de higiene del sueño",
    components: "De dónde vienen los puntos",
    arcTitle: "Tu noche como un arco de ciclos",
    arcNote: "Arco ilustrativo: cada bloque es un ciclo promedio de ~90 minutos (ligero → profundo → sueños). No mide tus fases reales del sueño.",
    planTitle: "Un plan sencillo para la noche",
    windDown: "Empieza a desacelerar",
    screensOff: "Pantallas apagadas a las",
    caffeineCutoff: "Última cafeína a las",
    suggestedBedtimes: "Horas de acostarse para ciclos completos antes de despertar",
    suggestedWakeTimes: "Horas de despertar tras ciclos completos",
    cycleWord: "ciclos",
    tipsTitle: "Orientación en lenguaje sencillo",
    formTitle: "Describe tu rutina",
    formHint: "Escribe cómo es una noche típica; nada sale de esta máquina.",
    fBedtime: "Hora de acostarse", fWake: "Hora de despertar", fAge: "Grupo de edad",
    age_child: "Niño/a (6–12)", age_teen: "Adolescente (13–18)", age_adult: "Adulto", age_older: "Adulto mayor",
    fLatency: "Minutos para dormirse", fAwakenings: "Veces que despiertas de noche",
    fAwakeMin: "Minutos despierto de noche", fCaffeineMg: "Cafeína en el día (mg)",
    fLastCaffeine: "Última cafeína a las", fScreens: "Minutos de pantalla en la última hora",
    fNapMin: "Minutos de siesta", fNapStart: "La siesta empieza a las",
    fExercise: "Minutos de ejercicio", fAlcohol: "Copas de alcohol por la noche",
    fHeavyMeal: "Comida pesada cerca de acostarse", fRoomTemp: "Temperatura del dormitorio (°C)",
    fVariation: "Cambio de horario el fin de semana (min)", fMorningLight: "Luz del día por la mañana",
    guide: "Guiar mi sueño", loadDemo: "Recargar demo ficticia",
    result: "Tu guía", loading: "Cargando la noche ficticia de la demo…",
    error: "No se pudo crear la guía. Revisa los valores e inténtalo de nuevo.",
    demoNote: "Mostrando una noche ficticia de demostración. Completa el formulario con tu rutina para ver tu guía.",
    hoursShort: "h", minutesShort: "min",
    band_excellent: "Excelente", band_good: "Bueno", band_fair: "Regular", band_poor: "Necesita cuidado",
    comp_duration: "Duración", comp_regularity: "Horario regular", comp_caffeine: "Horario de la cafeína",
    comp_screens: "Pantallas antes de dormir", comp_naps: "Siestas", comp_routine: "Rutina del día y dormitorio",
    sev_good: "Va bien", sev_info: "Conviene saber", sev_warn: "Conviene cambiar",
    tip_duration_short: "Estás durmiendo menos que el rango general para tu edad. Prueba adelantar la hora de acostarte en pasos pequeños de 15 minutos.",
    tip_duration_long: "Duermes más que el rango general. Puede ser normal, pero si aun así despiertas cansado, coméntalo con un profesional de la salud.",
    tip_duration_good: "La duración de tu sueño está dentro del rango general para tu edad. Sigue protegiendo ese tiempo.",
    tip_latency_long: "Tardar en dormirse suele ser la mente todavía acelerada. Una última hora tranquila — luz baja, sin trabajo, una ducha o lectura — ayuda al cuerpo a apagarse.",
    tip_efficiency_low: "Buena parte de la noche se pasa despierto en la cama. Si no duermes en unos 20 minutos, levántate, haz algo tranquilo con poca luz y vuelve cuando tengas sueño.",
    tip_caffeine_high: "Eso es mucha cafeína para un día. Reducir poco a poco, en vez de cortar de golpe, evita el dolor de cabeza.",
    tip_caffeine_late: "La cafeína permanece en el cuerpo muchas horas y puede hacer el sueño más ligero, aunque te duermas fácil. Prueba mantener el último café o bebida energética antes del límite de tu plan.",
    tip_caffeine_ok: "Tu última cafeína es mucho antes de acostarte, así que no debería estar afectando tu noche.",
    tip_screens_close: "Las pantallas brillantes en la última hora le dicen al cerebro que aún es de día. Prueba apagarlas una hora antes de acostarte, o al menos bajar el brillo y usar modo nocturno.",
    tip_screens_ok: "Poca pantalla en la última hora: tu cerebro recibe una señal clara de que llega la noche.",
    tip_nap_long: "Las siestas largas roban el sueño de la noche. Una siesta corta de 20–30 minutos refresca sin ese costo.",
    tip_nap_late: "Dormir la siesta al final de la tarde dificulta dormirse de noche. Si duermes siesta, más temprano es mejor, idealmente antes de media tarde.",
    tip_nap_ok: "Una siesta corta y temprana así suele ayudar sin perjudicar la noche.",
    tip_irregular_schedule: "Los grandes cambios de horario entre semana y fin de semana confunden el reloj del cuerpo, como un mini jet lag cada lunes. Mantener estable la hora de despertar ayuda mucho.",
    tip_regular_schedule: "Un horario estable es uno de los hábitos de sueño más fuertes: tu reloj corporal sabe qué esperar.",
    tip_room_warm: "Un dormitorio cálido dificulta el sueño profundo; la mayoría duerme mejor en un ambiente fresco, alrededor de 16–20 °C. La ventilación o ropa de cama más ligera pueden ayudar.",
    tip_room_cold: "Un dormitorio muy frío también puede fragmentar el sueño. Busca fresco y cómodo, alrededor de 16–20 °C.",
    tip_alcohol: "El alcohol puede ayudar a dormirse más rápido, pero hace el sueño más ligero y fragmentado después. Menos, o más temprano, es más amable con tu noche.",
    tip_heavy_meal: "Una comida pesada cerca de acostarse mantiene la digestión trabajando cuando el cuerpo quiere descansar. Una cena más ligera, terminada unas horas antes, suele dormir mejor.",
    tip_exercise_good: "El ejercicio regular durante el día es uno de los mejores remedios naturales para el sueño. Sigue así, idealmente no justo antes de acostarte.",
    tip_no_exercise: "Moverse durante el día crea un sueño saludable por la noche. Incluso una caminata de 30 minutos ayuda.",
    tip_morning_light_good: "La luz del día por la mañana ancla tu reloj corporal y hace que el sueño de la noche llegue a tiempo.",
    tip_no_morning_light: "Recibir luz del día al despertar — una caminata, desayunar junto a una ventana — ayuda al reloj del cuerpo a ajustar el día y la noche.",
    tip_wake_mid_cycle: "Tu hora de despertar puede caer en mitad de un ciclo de ~90 minutos, lo que deja sensación de aturdimiento. Las horas sugeridas en tu plan coinciden con el fin de un ciclo.",
    tip_cycles_aligned: "Tu noche se alinea bien con ciclos completos de ~90 minutos, lo que suele facilitar el despertar.",
    tip_keep_routine: "Tus hábitos ya están apoyando tu sueño. El mejor paso siguiente es simplemente mantener esta rutina estable.",
    tip_seek_help_if_persistent: "Si los problemas de sueño persisten durante semanas — ronquidos fuertes, pausas en la respiración, mucha somnolencia diurna o insomnio — habla con un profesional de la salud. Esta guía no diagnostica nada.",
    limits: "Límites honestos: esta guía no mide nada: sin sensor, sin reloj inteligente, sin diagnóstico. Razona sobre la rutina que describes, con ciclos promedio de ~90 minutos y rangos generales por edad. No sustituye a un profesional de la salud; los problemas persistentes de sueño, los ronquidos fuertes o las pausas en la respiración merecen atención médica. La noche de la demo es ficticia.",
    footer: "ARA 1101 · funciona solo en 127.0.0.1 · sin cuenta, sin telemetría, sin red externa.",
  },
} as const;

export type Lang = keyof typeof DICIONARIOS;

export function paginaHtml(): string {
  const i18n = JSON.stringify(DICIONARIOS);
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ARA 1101 · Healthy Sleep Guide</title>
<style>
  :root{--bg:#070818;--panel:rgba(38,36,86,.42);--panel2:rgba(24,22,60,.55);--line:rgba(150,140,255,.28);
    --text:#eef0ff;--muted:#a5a8d8;--indigo:#6366f1;--violet:#a855f7;--cyan:#22d3ee;--amber:#fbbf24;--rose:#fb7185;--mint:#34d399}
  *{box-sizing:border-box}
  body{margin:0;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;color:var(--text);
    background:radial-gradient(900px 520px at 85% -10%,rgba(168,85,247,.34),transparent 60%),
               radial-gradient(760px 480px at -10% 30%,rgba(99,102,241,.30),transparent 60%),
               radial-gradient(600px 400px at 55% 115%,rgba(34,211,238,.14),transparent 60%),var(--bg);
    min-height:100vh;padding:22px clamp(14px,4vw,44px) 34px}
  .wrap{max-width:1180px;margin:0 auto}
  header{display:flex;flex-wrap:wrap;gap:16px;align-items:center;justify-content:space-between}
  .brand{display:flex;gap:16px;align-items:center;min-width:0}
  .moonmark{width:58px;height:58px;flex:none;border-radius:18px;background:linear-gradient(145deg,rgba(99,102,241,.5),rgba(168,85,247,.35));
    border:1px solid var(--line);display:grid;place-items:center;backdrop-filter:blur(8px)}
  h1{font-size:clamp(26px,4.4vw,42px);margin:0;letter-spacing:-.02em}
  h1 .num{background:linear-gradient(90deg,var(--cyan),var(--violet));-webkit-background-clip:text;background-clip:text;color:transparent}
  .sub{color:var(--muted);margin:4px 0 0;max-width:620px;line-height:1.45}
  .langs{display:flex;gap:4px;background:var(--panel2);border:1px solid var(--line);border-radius:999px;padding:4px}
  .langs button{border:0;background:transparent;color:var(--muted);font-weight:700;padding:8px 16px;border-radius:999px;cursor:pointer;font-size:14px}
  .langs button.on{background:linear-gradient(90deg,var(--indigo),var(--violet));color:#fff}
  .tag{display:inline-block;margin-top:10px;padding:5px 12px;border:1px solid var(--line);border-radius:999px;color:var(--cyan);font-size:12.5px;font-weight:600;background:rgba(34,211,238,.08)}
  .hero{display:grid;grid-template-columns:minmax(300px,1.15fr) minmax(280px,1fr);gap:18px;margin-top:22px}
  @media(max-width:820px){.hero{grid-template-columns:1fr}}
  .card{background:var(--panel);border:1px solid var(--line);border-radius:26px;padding:22px;backdrop-filter:blur(14px);
    box-shadow:0 18px 44px rgba(2,2,20,.45)}
  .card h2{margin:0 0 6px;font-size:19px}
  .note{color:var(--muted);font-size:13.5px;line-height:1.5;margin:6px 0 0}
  .moonstage{display:flex;align-items:center;gap:20px;flex-wrap:wrap}
  .big{font-size:clamp(44px,7vw,68px);font-weight:800;letter-spacing:-.03em;line-height:1}
  .big small{font-size:20px;color:var(--muted);font-weight:600}
  .label{color:var(--muted);font-size:13px;text-transform:uppercase;letter-spacing:.08em;font-weight:700}
  .stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:12px;margin-top:18px}
  .stat{background:var(--panel2);border:1px solid var(--line);border-radius:18px;padding:14px}
  .stat b{display:block;font-size:24px;margin-top:3px}
  .stat span{color:var(--muted);font-size:12.5px}
  .scorebar{height:14px;border-radius:999px;background:rgba(10,10,36,.7);overflow:hidden;margin:14px 0 6px}
  .scorebar i{display:block;height:100%;border-radius:999px;background:linear-gradient(90deg,var(--indigo),var(--violet),var(--cyan));transition:width .6s}
  .bandpill{display:inline-block;padding:5px 14px;border-radius:999px;font-weight:800;font-size:13px;background:rgba(168,85,247,.22);border:1px solid var(--violet);color:#e9d5ff}
  .comp{display:grid;grid-template-columns:minmax(120px,1fr) 2fr auto;gap:12px;align-items:center;margin-top:11px;font-size:14px}
  .comp .bar{height:9px;border-radius:999px;background:rgba(10,10,36,.7);overflow:hidden}
  .comp .bar i{display:block;height:100%;background:linear-gradient(90deg,var(--indigo),var(--cyan));border-radius:999px}
  .comp b{font-variant-numeric:tabular-nums}
  .arcwrap{margin-top:20px}
  svg.arc{width:100%;height:auto;display:block}
  .plan{display:flex;flex-wrap:wrap;gap:10px;margin-top:14px}
  .pill{background:var(--panel2);border:1px solid var(--line);border-radius:999px;padding:9px 16px;font-size:14px}
  .pill b{color:var(--cyan)}
  .plan h3{width:100%;margin:12px 0 0;font-size:14px;color:var(--muted)}
  .tips{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:14px;margin-top:16px}
  .tip{background:var(--panel2);border:1px solid var(--line);border-radius:20px;padding:16px;line-height:1.55;font-size:14.5px}
  .tip .sev{display:inline-flex;align-items:center;gap:7px;font-size:12px;font-weight:800;text-transform:uppercase;letter-spacing:.06em;margin-bottom:8px}
  .dot{width:10px;height:10px;border-radius:50%}
  .sev-good{color:var(--mint)} .sev-good .dot{background:var(--mint);box-shadow:0 0 10px var(--mint)}
  .sev-info{color:var(--cyan)} .sev-info .dot{background:var(--cyan);box-shadow:0 0 10px var(--cyan)}
  .sev-warn{color:var(--amber)} .sev-warn .dot{background:var(--amber);box-shadow:0 0 10px var(--amber)}
  .tip code{display:block;margin-top:9px;color:var(--muted);font-size:12px;word-break:break-word}
  form .grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:13px;margin-top:14px}
  label.f{display:flex;flex-direction:column;gap:6px;font-size:13.5px;color:var(--muted);font-weight:600}
  label.f.row{flex-direction:row;align-items:center;gap:10px;padding-top:22px}
  input,select{background:rgba(10,10,36,.65);border:1px solid var(--line);color:var(--text);border-radius:13px;
    padding:11px 12px;font-size:15px;width:100%;color-scheme:dark}
  input[type=checkbox]{width:20px;height:20px;accent-color:var(--violet)}
  .actions{display:flex;flex-wrap:wrap;gap:12px;margin-top:18px}
  button.cta{border:0;cursor:pointer;font-weight:800;font-size:15px;padding:13px 24px;border-radius:999px;color:#fff;
    background:linear-gradient(90deg,var(--indigo),var(--violet));box-shadow:0 10px 26px rgba(124,58,237,.45)}
  button.ghost{cursor:pointer;font-weight:700;font-size:15px;padding:13px 22px;border-radius:999px;color:var(--text);
    background:transparent;border:1px solid var(--line)}
  section{margin-top:18px}
  .limits{border-color:rgba(251,191,36,.4);background:rgba(80,60,10,.22);line-height:1.6;font-size:14.5px}
  footer{color:var(--muted);text-align:center;margin-top:26px;font-size:13px}
  .err{color:var(--rose);font-weight:700;margin-top:12px}
</style>
</head>
<body>
<div class="wrap">
  <header>
    <div class="brand">
      <div class="moonmark" aria-hidden="true">
        <svg width="34" height="34" viewBox="0 0 48 48"><defs><linearGradient id="mg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#22d3ee"/><stop offset="1" stop-color="#a855f7"/></linearGradient></defs>
          <path d="M33 5a19 19 0 1 0 10 27A15.5 15.5 0 0 1 33 5z" fill="url(#mg)"/>
          <circle cx="38" cy="10" r="2.2" fill="#eef0ff"/><circle cx="43" cy="20" r="1.5" fill="#a5a8d8"/></svg>
      </div>
      <div>
        <h1><span class="num">ARA 1101</span> · <span data-i18n="title"></span></h1>
        <p class="sub" data-i18n="subtitle"></p>
        <span class="tag" data-i18n="moonTag"></span>
      </div>
    </div>
    <nav class="langs" aria-label="Language">
      <button type="button" data-lang="en">EN</button>
      <button type="button" data-lang="pt">PT</button>
      <button type="button" data-lang="es">ES</button>
    </nav>
  </header>

  <div class="hero">
    <div class="card">
      <div class="moonstage">
        <svg width="128" height="128" viewBox="0 0 140 140" aria-hidden="true">
          <defs><linearGradient id="bigmoon" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stop-color="#818cf8"/><stop offset=".55" stop-color="#a855f7"/><stop offset="1" stop-color="#22d3ee"/>
          </linearGradient></defs>
          <circle cx="70" cy="70" r="64" fill="rgba(99,102,241,.12)"/>
          <path d="M94 16a54 54 0 1 0 30 76A44 44 0 0 1 94 16z" fill="url(#bigmoon)"/>
          <g fill="#eef0ff"><circle cx="112" cy="26" r="3"/><circle cx="124" cy="52" r="2"/><circle cx="104" cy="8" r="1.8"/>
          <circle cx="30" cy="22" r="1.8" opacity=".7"/><circle cx="16" cy="58" r="1.4" opacity=".6"/></g>
        </svg>
        <div>
          <div class="label" data-i18n="estimatedSleep"></div>
          <div class="big" id="sleepBig">—</div>
          <p class="note" id="demoNote" data-i18n="demoNote"></p>
        </div>
      </div>
      <div class="stats">
        <div class="stat"><span data-i18n="timeInBed"></span><b id="stBed">—</b></div>
        <div class="stat"><span data-i18n="efficiency"></span><b id="stEff">—</b></div>
        <div class="stat"><span data-i18n="cycles"></span><b id="stCycles">—</b></div>
        <div class="stat"><span data-i18n="recommended"></span><b id="stRange">—</b></div>
      </div>
      <div class="arcwrap">
        <h2 data-i18n="arcTitle"></h2>
        <svg class="arc" id="arc" viewBox="0 0 640 250" role="img" aria-label="Sleep cycle arc"></svg>
        <p class="note" data-i18n="arcNote"></p>
      </div>
    </div>

    <div class="card">
      <div class="label" data-i18n="score"></div>
      <div class="big"><span id="scoreBig">—</span><small>/100</small></div>
      <div class="scorebar"><i id="scoreFill" style="width:0%"></i></div>
      <span class="bandpill" id="bandPill">—</span>
      <h2 style="margin-top:22px" data-i18n="components"></h2>
      <div id="components"></div>
      <h2 style="margin-top:24px" data-i18n="planTitle"></h2>
      <div class="plan" id="plan"></div>
    </div>
  </div>

  <section class="card">
    <h2 data-i18n="tipsTitle"></h2>
    <div class="tips" id="tips"><p class="note" data-i18n="loading"></p></div>
  </section>

  <section class="card">
    <h2 data-i18n="formTitle"></h2>
    <p class="note" data-i18n="formHint"></p>
    <form id="form">
      <div class="grid">
        <label class="f"><span data-i18n="fBedtime"></span><input type="time" id="bedtime" value="23:30" required></label>
        <label class="f"><span data-i18n="fWake"></span><input type="time" id="wakeTime" value="07:00" required></label>
        <label class="f"><span data-i18n="fAge"></span><select id="ageGroup">
          <option value="child" data-i18n="age_child"></option>
          <option value="teen" data-i18n="age_teen"></option>
          <option value="adult" data-i18n="age_adult" selected></option>
          <option value="older" data-i18n="age_older"></option></select></label>
        <label class="f"><span data-i18n="fLatency"></span><input type="number" id="sleepLatencyMin" min="0" max="300" value="20"></label>
        <label class="f"><span data-i18n="fAwakenings"></span><input type="number" id="awakenings" min="0" max="30" value="1"></label>
        <label class="f"><span data-i18n="fAwakeMin"></span><input type="number" id="awakeMinutesDuringNight" min="0" max="600" value="10"></label>
        <label class="f"><span data-i18n="fCaffeineMg"></span><input type="number" id="caffeineMg" min="0" max="2000" value="160"></label>
        <label class="f"><span data-i18n="fLastCaffeine"></span><input type="time" id="lastCaffeineTime" value="15:00"></label>
        <label class="f"><span data-i18n="fScreens"></span><input type="number" id="screenMinutesLastHour" min="0" max="60" value="30"></label>
        <label class="f"><span data-i18n="fNapMin"></span><input type="number" id="napMinutes" min="0" max="600" value="0"></label>
        <label class="f"><span data-i18n="fNapStart"></span><input type="time" id="napStartTime" value="13:30"></label>
        <label class="f"><span data-i18n="fExercise"></span><input type="number" id="exerciseMinutes" min="0" max="600" value="30"></label>
        <label class="f"><span data-i18n="fAlcohol"></span><input type="number" id="alcoholDrinks" min="0" max="30" value="0"></label>
        <label class="f"><span data-i18n="fRoomTemp"></span><input type="number" id="roomTempC" min="-10" max="45" value="19"></label>
        <label class="f"><span data-i18n="fVariation"></span><input type="number" id="bedtimeVariationMin" min="0" max="720" value="45"></label>
        <label class="f row"><input type="checkbox" id="heavyMealBeforeBed"><span data-i18n="fHeavyMeal"></span></label>
        <label class="f row"><input type="checkbox" id="morningLight" checked><span data-i18n="fMorningLight"></span></label>
      </div>
      <div class="actions">
        <button class="cta" type="submit" data-i18n="guide"></button>
        <button class="ghost" type="button" id="demoBtn" data-i18n="loadDemo"></button>
      </div>
      <p class="err" id="err" hidden></p>
    </form>
  </section>

  <section class="card limits" data-i18n="limits"></section>
  <footer data-i18n="footer"></footer>
</div>

<script id="i18n-data" type="application/json">${i18n}</script>
<script>
const DICT = JSON.parse(document.getElementById("i18n-data").textContent);
const HTML_LANG = { en: "en", pt: "pt-BR", es: "es" };
let lang = localStorage.getItem("ara1101-lang") || "en";
if (!DICT[lang]) lang = "en";
let current = null, isDemo = true;
const t = (k) => DICT[lang][k] || k;
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;");
function fmtDur(min){ const h = Math.floor(min/60), m = Math.round(min%60);
  return h ? h + t("hoursShort") + (m ? " " + m + t("minutesShort") : "") : m + t("minutesShort"); }

function arcSvg(d){
  const cx=320, cy=225, r=185, total=Math.max(d.estimatedSleepMin,1);
  const colors=["#818cf8","#a855f7","#22d3ee"];
  let parts=[], done=0;
  const pt=(frac,rr)=>{ const a=Math.PI*(1-frac); return [cx+rr*Math.cos(a), cy-rr*Math.sin(a)]; };
  const seg=(f0,f1,color,w,op)=>{ const [x0,y0]=pt(f0,r),[x1,y1]=pt(f1,r);
    const large=(f1-f0)>0.5?1:0;
    return '<path d="M'+x0.toFixed(1)+' '+y0.toFixed(1)+' A'+r+' '+r+' 0 '+large+' 1 '+x1.toFixed(1)+' '+y1.toFixed(1)+
      '" fill="none" stroke="'+color+'" stroke-width="'+w+'" stroke-linecap="round" opacity="'+op+'"/>'; };
  parts.push(seg(0,1,"rgba(120,115,220,.22)",34,1));
  const blocks=[];
  for(let i=0;i<d.fullCycles;i++) blocks.push(90);
  if(d.cycleRemainderMin>0) blocks.push(d.cycleRemainderMin);
  if(!blocks.length) blocks.push(total);
  blocks.forEach((mins,ci)=>{
    // illustrative thirds inside each cycle: light, deep, dream
    [0.4,0.35,0.25].forEach((share,si)=>{
      const span=mins*share, f0=done/total, f1=Math.min(1,(done+span)/total);
      if(f1>f0) parts.push(seg(f0,f1,colors[si],30,0.92));
      done+=span;
    });
    const f=Math.min(1,done/total), [mx,my]=pt(f,r);
    parts.push('<circle cx="'+mx.toFixed(1)+'" cy="'+my.toFixed(1)+'" r="5" fill="#eef0ff"/>');
    const [tx,ty]=pt(Math.max(0,f- (mins/total)/2), r+34);
    if(ci<d.fullCycles) parts.push('<text x="'+tx.toFixed(1)+'" y="'+ty.toFixed(1)+'" fill="#a5a8d8" font-size="14" text-anchor="middle">'+(ci+1)+'</text>');
  });
  const [sx,sy]=pt(0,r),[ex,ey]=pt(1,r);
  parts.push('<text x="'+sx+'" y="'+(sy+30)+'" fill="#eef0ff" font-size="16" font-weight="700" text-anchor="middle">'+esc(d.input.bedtime)+'</text>');
  parts.push('<text x="'+ex+'" y="'+(ey+30)+'" fill="#eef0ff" font-size="16" font-weight="700" text-anchor="middle">'+esc(d.input.wakeTime)+'</text>');
  parts.push('<text x="'+cx+'" y="'+(cy-52)+'" fill="#eef0ff" font-size="34" font-weight="800" text-anchor="middle">'+esc(fmtDur(d.estimatedSleepMin))+'</text>');
  parts.push('<text x="'+cx+'" y="'+(cy-24)+'" fill="#a5a8d8" font-size="14" text-anchor="middle">'+esc(d.cyclesApprox+" "+t("cycleWord"))+'</text>');
  return parts.join("");
}

function render(d){
  current=d;
  $("sleepBig").innerHTML = esc(fmtDur(d.estimatedSleepMin));
  $("demoNote").hidden = !isDemo;
  $("stBed").textContent = fmtDur(d.timeInBedMin);
  $("stEff").textContent = d.sleepEfficiencyPct + "%";
  $("stCycles").textContent = d.cyclesApprox;
  $("stRange").textContent = fmtDur(d.recommendedMin) + "–" + fmtDur(d.recommendedMax);
  $("scoreBig").textContent = d.score;
  $("scoreFill").style.width = d.score + "%";
  $("bandPill").textContent = t("band_" + d.band);
  $("components").innerHTML = d.components.map(c =>
    '<div class="comp"><span>'+esc(t("comp_"+c.code))+'</span><span class="bar"><i style="width:'+
    (100*c.points/c.max)+'%"></i></span><b>'+c.points+"/"+c.max+"</b></div>").join("");
  $("arc").innerHTML = arcSvg(d);
  const pill=(label,val)=>'<span class="pill">'+esc(label)+' <b>'+esc(val)+"</b></span>";
  $("plan").innerHTML =
    pill(t("windDown"), d.plan.windDownStart) + pill(t("screensOff"), d.plan.screensOffBy) +
    pill(t("caffeineCutoff"), d.plan.caffeineCutoff) +
    "<h3>"+esc(t("suggestedBedtimes"))+"</h3>" +
    d.plan.suggestedBedtimes.map(s=>pill(s.cycles+" "+t("cycleWord"), s.bedtime)).join("") +
    "<h3>"+esc(t("suggestedWakeTimes"))+"</h3>" +
    d.plan.suggestedWakeTimes.map(s=>pill(s.cycles+" "+t("cycleWord"), s.wakeTime)).join("");
  $("tips").innerHTML = d.tips.map(tip =>
    '<article class="tip"><span class="sev sev-'+tip.severity+'"><span class="dot"></span>'+
    esc(t("sev_"+tip.severity))+"</span><div>"+esc(t("tip_"+tip.code))+"</div>"+
    (tip.detail ? "<code>"+esc(tip.detail)+"</code>" : "")+"</article>").join("");
}

function applyLang(next){
  lang = DICT[next] ? next : "en";
  localStorage.setItem("ara1101-lang", lang);
  document.documentElement.lang = HTML_LANG[lang];
  document.title = "ARA 1101 · " + t("title");
  document.querySelectorAll("[data-i18n]").forEach(el => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll("[data-lang]").forEach(b => b.classList.toggle("on", b.dataset.lang === lang));
  if (current) render(current);
}
document.querySelectorAll("[data-lang]").forEach(b =>
  b.addEventListener("click", () => applyLang(b.dataset.lang)));

async function loadDemo(){
  try { const r = await fetch("/api/demo"); if(!r.ok) throw 0;
    isDemo = true; render(await r.json()); $("err").hidden = true;
  } catch { $("err").textContent = t("error"); $("err").hidden = false; }
}
$("demoBtn").addEventListener("click", loadDemo);
$("form").addEventListener("submit", async (ev) => {
  ev.preventDefault();
  const num = (id) => Number($(id).value);
  const body = {
    bedtime: $("bedtime").value, wakeTime: $("wakeTime").value, ageGroup: $("ageGroup").value,
    sleepLatencyMin: num("sleepLatencyMin"), awakenings: num("awakenings"),
    awakeMinutesDuringNight: num("awakeMinutesDuringNight"), caffeineMg: num("caffeineMg"),
    lastCaffeineTime: $("lastCaffeineTime").value || null,
    screenMinutesLastHour: num("screenMinutesLastHour"), napMinutes: num("napMinutes"),
    napStartTime: $("napStartTime").value || null, exerciseMinutes: num("exerciseMinutes"),
    alcoholDrinks: num("alcoholDrinks"), roomTempC: num("roomTempC"),
    bedtimeVariationMin: num("bedtimeVariationMin"),
    heavyMealBeforeBed: $("heavyMealBeforeBed").checked, morningLight: $("morningLight").checked,
  };
  try { const r = await fetch("/api/guide", { method:"POST",
      headers:{ "content-type":"application/json" }, body: JSON.stringify(body) });
    if(!r.ok) throw 0; isDemo = false; render(await r.json()); $("err").hidden = true;
    window.scrollTo({ top: 0, behavior: "smooth" });
  } catch { $("err").textContent = t("error"); $("err").hidden = false; }
});
applyLang(lang);
loadDemo();
</script>
</body>
</html>
`;
}
