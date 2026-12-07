# Larmlabbet – koncept

**Mål (en sak):** barnet ska kunna peka ut vilken elkomponent som behövs i en enkel krets och
förklara vad den gör – lyser, låter eller rör sig.

**Målgrupp:** teknik åk 4–6 (9–12 år), iPad liggande och stående, sedan dator och telefon.

**Kärnmekanik (touch först):** kretsen ligger framme med batteri, ledningar och en tom plats.
Barnet trycker på en del i lådan (den blir vald) och sedan på den tomma platsen. Sitter rätt del
där sluts kretsen: lampan lyser, summern ringer eller motorn snurrar. Två tryck, aldrig drag.

**5-minuterssession:** 3 nivåer × 5 uppgifter = 15 kretsar. Nivå 1 ljus/ljud/rörelse, nivå 2
larm och sensorer, nivå 3 välj rätt utsignal. Stjärna per uppgift som klarats utan fel; fel svar
kostar ingenting och ger en ny chans.

**Belöning barnet kan berätta om:** "Jag byggde ett larm som ringer när dörren öppnas."

**Vad barnet lär:** batteri, lampa, summer, motor, strömbrytare, magnetbrytare, tryckplatta,
rörelsesensor och ljussensor – vad de heter, vad de gör och att en krets måste vara sluten.

**Lgr22:** TK.4-6.2.4 "Tekniska lösningar som utnyttjar elkomponenter och enkel elektronik för att
åstadkomma ljud, ljus eller rörelse, till exempel larm och belysning. Begrepp som används i
samband med detta." (Teknik, åk 4–6, centralt innehåll.)

**Varför iPad:** allt ryms på en skärm utan scroll, alla tryckytor ≥ 44 px, ingen text som måste
läsas för att kunna spela (frågan läses upp), inga hover-effekter och inget som kräver två fingrar.

## Testplan

- Spelbart med bara fingrar: hela nivå 1 klarad med `Input.dispatchTouchEvent`.
- Ryms på skärmen: `scrollHeight − innerHeight = 0` och `scrollWidth − innerWidth = 0` vid
  1024×768, 768×1024, 390×844 och 1440×900.
- Svensk text i barnets nivå, "du" och inte "ni".
- Återkoppling direkt; fel svar ger en ledtråd och sedan rätt förklaring, aldrig låst läge.
- Ingen inloggning, ingen reklam, inga länkar ut, inga uppgifter om barn.
- Korrekt fakta: varje påstående är kontrollerat mot Lgr22-texten och mot hur komponenterna
  faktiskt fungerar (magnetbrytare, tryckplatta, PIR, optisk rökdetektor).
- Röst: förinspelade mp3 med rösten omni (Shipholm), ingen talsyntes i koden.
