# ARA 1101 · Guia de Sono Saudável

[English](README.md) · **Português** · [Español](README.es.md)

![Demonstração do ARA 1101 Guia de Sono Saudável](assets/demo.gif)

<img src="assets/logo.svg" alt="Logo do ARA 1101" width="96" align="left">

**Orientação em linguagem simples para uma noite mais saudável —
duração, ciclos de ~90 minutos e hábitos de higiene do sono,
calculados localmente a partir da rotina que você descreve.**

O ARA 1101 · Guia de Sono Saudável orienta com linguagem simples sobre
sono saudável (família ARA 11xx). Descreva uma noite típica — hora de
dormir e de acordar, tempo para pegar no sono, despertares noturnos,
cafeína, telas, cochilos, exercício, álcool, refeições, temperatura do
quarto, regularidade do horário e luz da manhã — e ele devolve a
duração estimada do sono e sua eficiência, os ciclos de ~90 minutos
com linha do tempo, uma pontuação de higiene do sono de 0–100 com
componentes transparentes, um plano simples para a noite e orientação
em linguagem simples. Tudo roda na sua máquina: sem conta, sem
telemetria, sem rede externa, zero dependências (só a biblioteca
padrão do Node 22+).

<br clear="left">

![Página da lua crescente com o arco de ciclos e a pontuação](assets/print.png)

## O que ele faz

- **Sono estimado** — tempo na cama menos o tempo para pegar no sono e
  o tempo acordado à noite, com eficiência do sono e a faixa geral de
  duração para sua idade (criança 9–12 h, adolescente 8–10 h, adulto
  7–9 h, idoso 7–8 h), além da dívida de sono semanal frente a essa
  faixa.
- **Ciclos de ~90 minutos** — quantos ciclos médios cabem na sua noite,
  a linha do tempo ciclo a ciclo e horários de dormir/acordar alinhados
  ao fim de um ciclo completo (4, 5 ou 6 ciclos), o que costuma
  facilitar o acordar.
- **Pontuação de higiene do sono (0–100)** — duração (30 pts), horário
  regular (15), horário da cafeína (15), telas antes de dormir (15),
  cochilos (10) e rotina do dia e quarto (15), em faixas excelente /
  bom / regular / precisa de cuidado, com cada componente à mostra.
- **Um plano simples para a noite** — quando começar a desacelerar,
  telas desligadas até quando e última cafeína até quando (8 horas
  antes de dormir), em horários do relógio.
- **Orientação em linguagem simples** — explicações curtas e gentis
  (cafeína tardia, cochilo longo e tarde, quarto quente, horário
  irregular, luz da manhã…) como códigos traduzíveis, exibidos em
  inglês, português ou espanhol.
- **Página trilíngue da lua crescente** — interface completa em inglês
  (padrão), português e espanhol, com seletor EN/PT/ES visível e
  preferência salva em `localStorage`. O herói é uma lua crescente
  índigo/violeta com sua noite desenhada como arco de ciclos sobre
  cartões de vidro; o formulário guia sua própria rotina.

![Componentes da pontuação de higiene do sono, gerados pelo agente](assets/grafico.svg)

## Exemplo real (demo determinística)

```console
$ ./bin/ara1101 demo --lang pt
ARA 1101 · Guia de Sono Saudável — demo (noite fictícia) (2026-12-17)
00:40 → 06:50 · Tempo na cama: 6h10min · Sono estimado: 5h15min · Eficiência do sono: 85.14%
Ciclos (~90 min): 3.5 (3 + 45min) · Faixa geral para sua idade: 7h00min–9h00min
Pontuação de higiene do sono: 39.5/100 (Precisa de cuidado)
  Duração: 22.5/30
  Horário regular: 7/15
  Horário da cafeína: 6/15
  Telas antes de dormir: 2/15
  Cochilos: 0/10
  Rotina do dia e quarto: 2/15

Um plano simples para a noite: Comece a desacelerar 23:40 · Telas desligadas até 23:40 · Última cafeína até 16:40
...
Orientação em linguagem simples:
  [Vale mudar] Você está dormindo menos que a faixa geral para sua idade. ...
  [Vale mudar] A cafeína fica no corpo por muitas horas e pode deixar o sono mais leve, ...
  [Vale mudar] Telas brilhantes na última hora dizem ao cérebro que ainda é dia. ...
```

Guie sua própria rotina a partir de um arquivo JSON (veja
`exemplo/sono.json`), opcionalmente em português ou espanhol:

```console
$ ./bin/ara1101 guide exemplo/sono.json --lang pt
$ ./bin/ara1101 guide exemplo/sono.json
$ ./bin/ara1101 guide exemplo/sono.json --json
```

A entrada é um objeto JSON com `bedtime` e `wakeTime` (`"HH:MM"`) e,
opcionalmente, `ageGroup` (`child|teen|adult|older`),
`sleepLatencyMin`, `awakenings`, `awakeMinutesDuringNight`,
`caffeineMg`, `lastCaffeineTime`, `screenMinutesLastHour`,
`napMinutes`, `napStartTime`, `exerciseMinutes`, `alcoholDrinks`,
`heavyMealBeforeBed`, `roomTempC`, `bedtimeVariationMin` e
`morningLight`.

## Como rodar

Requer Node.js 22.18+ (type stripping nativo de TypeScript). Sem etapa
de instalação, sem dependências.

```console
./bin/ara1101 demo          # demo offline com uma noite fictícia
./bin/ara1101 demo --lang pt
./bin/ara1101 serve         # página em http://127.0.0.1:11010/
./bin/ara1101 grafico       # imprime o gráfico SVG determinístico
./bin/ara1101 --version
make test                   # node --test tests/*.test.ts
make check                  # testes + diff do gráfico + demo + exemplo
```

## API local

O servidor escuta **só** em `127.0.0.1:11010`.

| Rota | Descrição |
|---|---|
| `GET /` | Página trilíngue da lua crescente (EN/PT/ES) |
| `GET /api/health` | `{"ok":true,"agente":"ara1101","porta":11010}` |
| `GET /api/demo` | Guia completo da noite fictícia da demo |
| `POST /api/guide` | Corpo: JSON da rotina → duração, ciclos, pontuação, plano, códigos de orientação |

Entrada inválida retorna HTTP 400 com uma mensagem `error` clara.

## Testes

```console
make test
```

20 testes cobrem as contas de duração/ciclos, componentes e faixas da
pontuação, regras de orientação, faixas por idade, validação de
entrada, determinismo da demo e do gráfico, o contrato HTTP e a regra
trilíngue (dicionários EN/PT/ES com conjuntos de chaves idênticos,
cada código de orientação traduzido nos 3 idiomas, seletor +
preferência salva + inglês padrão no HTML servido, os três READMEs se
linkando e a ressalva de saúde presente na interface e nos READMEs).

## Privacidade

Local e privado por desenho: o servidor escuta só em `127.0.0.1`, sem
CDN, sem telemetria, sem conta e sem requisição externa. Sua rotina de
sono nunca sai da máquina; a única preferência guardada é o idioma da
interface no `localStorage` do navegador.

## Limites honestos

Este guia **não mede nada**: não tem sensor, nem relógio inteligente,
nem conhecimento médico sobre você — ele só raciocina sobre a rotina
que você descreve, com ciclos médios de ~90 minutos (ciclos reais
variam), faixas gerais por idade (necessidades individuais variam) e
regras simples e transparentes. O arco de ciclos é ilustrativo, não
uma medição das suas fases reais do sono. Ele **não faz diagnóstico**
e **não substitui um profissional de saúde**. Se os problemas de sono
persistirem por semanas — ronco alto, pausas na respiração, sonolência
forte durante o dia ou insônia — procure um profissional de saúde. A
noite da demo é fictícia, com data de referência fixa (2026-12-17).

## Licença

MIT © 2026 allyxzs — veja [LICENSE](LICENSE).
