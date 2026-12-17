# ARA 1101 · Guía de Sueño Saludable

[English](README.md) · [Português](README.pt-BR.md) · **Español**

![Demostración del ARA 1101 Guía de Sueño Saludable](assets/demo.gif)

<img src="assets/logo.svg" alt="Logo del ARA 1101" width="96" align="left">

**Orientación en lenguaje sencillo para una noche más saludable:
duración, ciclos de ~90 minutos y hábitos de higiene del sueño,
calculados localmente a partir de la rutina que describes.**

El ARA 1101 · Guia de Sono Saudável orienta con lenguaje sencillo
sobre el sueño saludable (familia ARA 11xx). Describe una noche
típica — hora de acostarse y de despertar, tiempo para dormirse,
despertares nocturnos, cafeína, pantallas, siestas, ejercicio,
alcohol, comidas, temperatura del dormitorio, regularidad del horario
y luz de la mañana — y devuelve la duración estimada del sueño y su
eficiencia, los ciclos de ~90 minutos con línea de tiempo, una
puntuación de higiene del sueño de 0–100 con componentes
transparentes, un plan sencillo para la noche y orientación en
lenguaje sencillo. Todo funciona en tu máquina: sin cuenta, sin
telemetría, sin red externa, cero dependencias (solo la biblioteca
estándar de Node 22+).

<br clear="left">

![Página de la luna creciente con el arco de ciclos y la puntuación](assets/print.png)

## Qué hace

- **Sueño estimado** — tiempo en la cama menos el tiempo para dormirse
  y el tiempo despierto de noche, con eficiencia del sueño y el rango
  general de duración para tu edad (niño 9–12 h, adolescente 8–10 h,
  adulto 7–9 h, adulto mayor 7–8 h), además de la deuda de sueño
  semanal frente a ese rango.
- **Ciclos de ~90 minutos** — cuántos ciclos promedio caben en tu
  noche, la línea de tiempo ciclo a ciclo y horas de
  acostarse/despertar alineadas con el fin de un ciclo completo (4, 5
  o 6 ciclos), lo que suele facilitar el despertar.
- **Puntuación de higiene del sueño (0–100)** — duración (30 pts),
  horario regular (15), horario de la cafeína (15), pantallas antes de
  dormir (15), siestas (10) y rutina del día y dormitorio (15), en
  bandas excelente / bueno / regular / necesita cuidado, con cada
  componente a la vista.
- **Un plan sencillo para la noche** — cuándo empezar a desacelerar,
  pantallas apagadas a qué hora y última cafeína a qué hora (8 horas
  antes de acostarse), en horas del reloj.
- **Orientación en lenguaje sencillo** — explicaciones cortas y amables
  (cafeína tardía, siesta larga y tarde, dormitorio cálido, horario
  irregular, luz de la mañana…) como códigos traducibles, mostrados en
  inglés, portugués o español.
- **Página trilingüe de la luna creciente** — interfaz completa en
  inglés (predeterminado), portugués y español, con selector EN/PT/ES
  visible y preferencia guardada en `localStorage`. El héroe es una
  luna creciente índigo/violeta con tu noche dibujada como arco de
  ciclos sobre tarjetas de vidrio; el formulario guía tu propia
  rutina.

![Componentes de la puntuación de higiene del sueño, generados por el agente](assets/grafico.svg)

## Ejemplo real (demo determinista)

```console
$ ./bin/ara1101 demo --lang es
ARA 1101 · Guía de Sueño Saludable — demo (noche ficticia) (2026-12-17)
00:40 → 06:50 · Tiempo en la cama: 6h10min · Sueño estimado: 5h15min · Eficiencia del sueño: 85.14%
Ciclos (~90 min): 3.5 (3 + 45min) · Rango general para tu edad: 7h00min–9h00min
Puntuación de higiene del sueño: 39.5/100 (Necesita cuidado)
  Duración: 22.5/30
  Horario regular: 7/15
  Horario de la cafeína: 6/15
  Pantallas antes de dormir: 2/15
  Siestas: 0/10
  Rutina del día y dormitorio: 2/15

Un plan sencillo para la noche: Empieza a desacelerar 23:40 · Pantallas apagadas a las 23:40 · Última cafeína a las 16:40
...
Orientación en lenguaje sencillo:
  [Conviene cambiar] Estás durmiendo menos que el rango general para tu edad. ...
  [Conviene cambiar] La cafeína permanece en el cuerpo muchas horas y puede hacer el sueño más ligero, ...
  [Conviene cambiar] Las pantallas brillantes en la última hora le dicen al cerebro que aún es de día. ...
```

Guía tu propia rutina desde un archivo JSON (ver `exemplo/sono.json`),
opcionalmente en portugués o español:

```console
$ ./bin/ara1101 guide exemplo/sono.json --lang es
$ ./bin/ara1101 guide exemplo/sono.json
$ ./bin/ara1101 guide exemplo/sono.json --json
```

La entrada es un objeto JSON con `bedtime` y `wakeTime` (`"HH:MM"`) y,
opcionalmente, `ageGroup` (`child|teen|adult|older`),
`sleepLatencyMin`, `awakenings`, `awakeMinutesDuringNight`,
`caffeineMg`, `lastCaffeineTime`, `screenMinutesLastHour`,
`napMinutes`, `napStartTime`, `exerciseMinutes`, `alcoholDrinks`,
`heavyMealBeforeBed`, `roomTempC`, `bedtimeVariationMin` y
`morningLight`.

## Cómo ejecutar

Requiere Node.js 22.18+ (type stripping nativo de TypeScript). Sin
paso de instalación, sin dependencias.

```console
./bin/ara1101 demo          # demo sin conexión con una noche ficticia
./bin/ara1101 demo --lang es
./bin/ara1101 serve         # página en http://127.0.0.1:11010/
./bin/ara1101 grafico       # imprime el gráfico SVG determinista
./bin/ara1101 --version
make test                   # node --test tests/*.test.ts
make check                  # pruebas + diff del gráfico + demo + ejemplo
```

## API local

El servidor escucha **solo** en `127.0.0.1:11010`.

| Ruta | Descripción |
|---|---|
| `GET /` | Página trilingüe de la luna creciente (EN/PT/ES) |
| `GET /api/health` | `{"ok":true,"agente":"ara1101","porta":11010}` |
| `GET /api/demo` | Guía completa de la noche ficticia de la demo |
| `POST /api/guide` | Cuerpo: JSON de la rutina → duración, ciclos, puntuación, plan, códigos de orientación |

La entrada inválida devuelve HTTP 400 con un mensaje `error` claro.

## Pruebas

```console
make test
```

20 pruebas cubren los cálculos de duración/ciclos, componentes y
bandas de la puntuación, reglas de orientación, rangos por edad,
validación de entrada, determinismo de la demo y del gráfico, el
contrato HTTP y la regla trilingüe (diccionarios EN/PT/ES con
conjuntos de claves idénticos, cada código de orientación traducido en
los 3 idiomas, selector + preferencia guardada + inglés predeterminado
en el HTML servido, los tres README enlazándose entre sí y la
advertencia de salud presente en la interfaz y en los README).

## Privacidad

Local y privado por diseño: el servidor escucha solo en `127.0.0.1`,
sin CDN, sin telemetría, sin cuenta y sin peticiones externas. Tu
rutina de sueño nunca sale de la máquina; la única preferencia
guardada es el idioma de la interfaz en el `localStorage` del
navegador.

## Límites honestos

Esta guía **no mide nada**: no tiene sensor, ni reloj inteligente, ni
conocimiento médico sobre ti; solo razona sobre la rutina que
describes, con ciclos promedio de ~90 minutos (los ciclos reales
varían), rangos generales por edad (las necesidades individuales
varían) y reglas simples y transparentes. El arco de ciclos es
ilustrativo, no una medición de tus fases reales del sueño. **No hace
diagnósticos** y **no sustituye a un profesional de la salud**. Si los
problemas de sueño persisten durante semanas — ronquidos fuertes,
pausas en la respiración, mucha somnolencia diurna o insomnio — habla
con un profesional de la salud. La noche de la demo es ficticia, con
fecha de referencia fija (2026-12-17).

## Licencia

MIT © 2026 allyxzs — ver [LICENSE](LICENSE).
