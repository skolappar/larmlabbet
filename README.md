# Larmlabbet – ljus, ljud och rörelse

Välj rätt del och sätt den i kretsen så att lampan lyser, summern ringer eller motorn snurrar. 15 kretsar i tre nivåer: ljus, ljud och rörelse, larm med sensorer, och rätt utsignal för uppgiften. Teknik åk 4–6.

![Larmlabbet – ljus, ljud och rörelse](public/kort.png)

**Spela:** https://larmlabbet.skolappar.org · **På Skolappar:** [skolappar.org/app/larmlabbet](https://www.skolappar.org/app/larmlabbet) · öppen källkod (MIT)

## Om appen

Larmlabbet är ett kretslaboratorium för teknik i åk 4–6. Kretsen ligger framme med batteri, ledningar och en tom plats. Eleven trycker på en del i lådan – lampa, summer, motor, strömbrytare, magnetbrytare, tryckplatta, rörelsesensor eller ljussensor – och sedan på platsen. Sitter rätt del där sluts kretsen och något händer: lampan lyser, summern ringer, motorn snurrar.

Nivå 1 handlar om att välja del efter effekt (ljus, ljud eller rörelse). Nivå 2 sätter delarna i ett sammanhang: dörrlarm, brandlarm, grind som öppnas av sig själv. Nivå 3 vänder på frågan – eleven får en situation och ska välja vilken utsignal som passar.

Fel svar kostar ingenting: eleven får en ledtråd, sedan en förklaring, och provar igen. Frågan läses upp med förinspelade röster, och all text står också på skärmen så att appen fungerar med ljudet avstängt. Stjärnor delas ut per krets som klarats utan fel.

Tränar Lgr22 TK.4-6.2.4: tekniska lösningar som utnyttjar elkomponenter och enkel elektronik för att åstadkomma ljud, ljus eller rörelse, till exempel larm och belysning, samt begreppen som används.

Gratis, utan konto, utan reklam och utan länkar ut. Källan till kunskapskravet anges i appen.

## Läroplanen

Larmlabbet följer Lgr22 och tränar det här centrala innehållet:

- **Teknik, åk 4–6 – Tekniska lösningar:** Tekniska lösningar som utnyttjar elkomponenter och enkel elektronik för att åstadkomma ljud, ljus eller rörelse, till exempel larm och belysning. Begrepp som används i samband med detta. (TK.4-6.2.4)

## Om Skolappar

Larmlabbet är en av apparna på [Skolappar](https://www.skolappar.org) – enkla pedagogiska appar som föräldrar bygger för att göra lärande tillgängligt för alla barn. Apparna följer svensk läroplan (Lgr22), är gratis att använda och är öppen källkod. Larmlabbet körs på [Shipholm](https://shipholm.com), som driftar appar på servrar i EU.

## Kör lokalt

Vanlig HTML, CSS och JavaScript utan byggsteg. Servera mappen med valfri webbserver:

```bash
cd public && python3 -m http.server 8080
```

Det finns också en `Dockerfile` för att köra appen i en container.

## Bygg en egen app

Koppla din AI-agent (Claude, ChatGPT, Cursor med flera) till `https://www.skolappar.org/mcp`. Agenten får byggguiden, färdiga startmallar, maskoten Kotten och kontrollerna, och den skickar in den färdiga appen för granskning.

Appen kan publiceras var som helst med en publik https-adress. [Shipholm](https://shipholm.com) är gjort för det: agenten publicerar i ett steg, varje push till `main` blir en ny version och appen körs i Europa.

## Licens

Koden är öppen källkod under MIT-licensen – se [LICENSE](LICENSE).
