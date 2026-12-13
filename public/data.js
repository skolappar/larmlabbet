/* data.js – Larmlabbet. Elkomponenter som ger ljud, ljus eller rörelse,
   teknik åk 4–6 (Lgr22 TK.4-6.2.4). Alla frågor, delar och förklaringar är
   appens enda sanning; verify.cjs kontrollerar dem mot ett handskrivet facit. */
(function () {
  var G = (typeof window !== 'undefined') ? window : globalThis;

  /* Komponenterna. scen.plats: 'in' = komponenten sitter före måldelen i
     kretsen, 'ut' = komponenten är själva utsignalen. scen.mal = den del som
     redan sitter i kretsen och ska börja verka. scen.brytare = en strömbrytare
     finns redan i kretsen. */
  var DELAR = {
    batteri:  { namn: 'Batteriet', kort: 'Batteri',
                forklaring: 'Batteriet är strömkällan. Det driver strömmen runt i kretsen.' },
    lampa:    { namn: 'Lampan', kort: 'Lampa',
                forklaring: 'Lampan gör strömmen till ljus. Glödtråden eller lysdioden börjar lysa när kretsen är sluten.' },
    summer:   { namn: 'Summersignalen', kort: 'Summer',
                forklaring: 'Summersignalen gör strömmen till ljud. En liten skiva vibrerar så att det ringer.' },
    motor:    { namn: 'Motorn', kort: 'Motor',
                forklaring: 'Motorn gör strömmen till rörelse. Den snurrar och kan driva hjul eller en grind.' },
    brytare:  { namn: 'Strömbrytaren', kort: 'Brytare',
                forklaring: 'Strömbrytaren öppnar och sluter kretsen. Är kretsen bruten kan strömmen inte gå runt.' },
    magnet:   { namn: 'Magnetbrytaren', kort: 'Magnetbrytare',
                forklaring: 'Magnetbrytaren känner av magneten i dörren. Öppnas dörren slår brytaren om, kretsen sluts och larmet går.' },
    tryck:    { namn: 'Tryckplattan', kort: 'Tryckplatta',
                forklaring: 'Tryckplattan sluter kretsen när någon trampar på den.' },
    rorelse:  { namn: 'Rörelsesensorn', kort: 'Rörelsesensor',
                forklaring: 'Rörelsesensorn känner av värmen från en kropp som rör sig framför den.' },
    ljus:     { namn: 'Ljussensorn', kort: 'Ljussensor',
                forklaring: 'Ljussensorn känner av hur ljust det är och ändrar sig när ljuset försvinner eller skyms.' }
  };

  var FRASER = {
    start: 'Larmlabbet. Bygg en krets som lyser, låter eller rör sig. Välj först en del i lådan och tryck sedan på den tomma platsen i kretsen.',
    valjDel: 'Välj först en del i lådan.',
    klarniva: 'Snyggt! Nu går vi vidare till nästa nivå.',
    klar: 'Alla nivåer är klara! Nu vet du vad delarna i en krets heter och vad de gör.'
  };

  var nivaer = [
    {
      namn: 'Ljus, ljud och rörelse',
      intro: 'Nivå 1. Ljus, ljud och rörelse. Strömmen är framme vid den tomma platsen. Välj den del som ska sitta där, så att det händer det som frågan säger.',
      fel1: 'Inte riktigt. Läs en gång till vad som ska hända, och titta på delarna i lådan.',
      uppgifter: [
        { q: 'Ficklampan ska lysa i mörkret. Vilken del ska sitta i lamphuset?',
          del: 'lampa', bricka: ['lampa', 'summer', 'motor'],
          scen: { plats: 'ut', brytare: true, mal: null },
          bra: 'Rätt! Lampan gör strömmen till ljus. Lysdioden börjar lysa när kretsen är sluten.',
          fel2: 'Det är lampan. Den omvandlar ström till ljus, precis som lysdioden i en ficklampa.' },
        { q: 'Dörrklockan ska höras i hela huset. Vilken del ska sitta i klockan?',
          del: 'summer', bricka: ['summer', 'lampa', 'motor'],
          scen: { plats: 'ut', brytare: true, mal: null },
          bra: 'Rätt! Summersignalen gör strömmen till ljud. En liten skiva av metall vibrerar så att det ringer.',
          fel2: 'Det är summersignalen. Den gör om ström till ljud, som en liten högtalare.' },
        { q: 'Leksaksbilen ska köra i väg. Vilken del ska sitta i bilen?',
          del: 'motor', bricka: ['motor', 'lampa', 'summer'],
          scen: { plats: 'ut', brytare: true, mal: null },
          bra: 'Rätt! Motorn gör strömmen till rörelse. Den snurrar och driver hjulen.',
          fel2: 'Det är motorn. Den omvandlar ström till rörelse och snurrar hjulen.' },
        { q: 'Taklampan ska kunna tändas och släckas. Vilken del fattas på väggen?',
          del: 'brytare', bricka: ['brytare', 'batteri', 'lampa'],
          scen: { plats: 'in', brytare: false, mal: 'lampa' },
          bra: 'Rätt! Strömbrytaren öppnar och sluter kretsen. Är kretsen bruten kan strömmen inte gå runt.',
          fel2: 'Det är strömbrytaren. Den bryter kretsen så att strömmen inte kan gå runt.' },
        { q: 'Ficklampan har lampa och brytare men lyser inte. Vilken del fattas?',
          del: 'batteri', bricka: ['batteri', 'motor', 'summer'],
          scen: { plats: 'in', brytare: true, mal: 'lampa' },
          bra: 'Rätt! Batteriet driver strömmen runt i kretsen. Utan strömkälla händer ingenting.',
          fel2: 'Det är batteriet. Det ger strömmen som ska gå runt i kretsen.' }
      ]
    },
    {
      namn: 'Larm och sensorer',
      intro: 'Nivå 2. Larm och sensorer. En sensor känner av något i omgivningen. Välj den sensor som passar larmet.',
      fel1: 'Inte riktigt. Tänk på vad larmet ska känna av, och välj den sensor som gör just det.',
      uppgifter: [
        { q: 'Larmet ska larma när ytterdörren öppnas. Vilken del ska sitta vid dörren?',
          del: 'magnet', bricka: ['magnet', 'tryck', 'rorelse'],
          scen: { plats: 'in', brytare: false, mal: 'summer' },
          bra: 'Rätt! Magnetbrytaren känner av magneten i dörren. Öppnas dörren slår brytaren om, kretsen sluts och larmet går.',
          fel2: 'Det är magnetbrytaren. Den känner av magneten i dörren, och när dörren öppnas sluts kretsen och larmet går.' },
        { q: 'Butiken vill larma när någon kliver in genom dörren. Vilken del lägger man under mattan?',
          del: 'tryck', bricka: ['tryck', 'magnet', 'ljus'],
          scen: { plats: 'in', brytare: false, mal: 'summer' },
          bra: 'Rätt! Tryckplattan sluter kretsen när någon trampar på den.',
          fel2: 'Det är tryckplattan. Den sluter kretsen när någon trampar på den.' },
        { q: 'Utomhuslampan ska tändas när det blir mörkt. Vilken del behövs?',
          del: 'ljus', bricka: ['ljus', 'magnet', 'tryck'],
          scen: { plats: 'in', brytare: false, mal: 'lampa' },
          bra: 'Rätt! Ljussensorn känner av hur ljust det är och slår på lampan när det blir mörkt.',
          fel2: 'Det är ljussensorn. Den känner av ljuset och tänder lampan när det blir mörkt.' },
        { q: 'Larmet i korridoren ska reagera när någon går förbi. Vilken del behövs?',
          del: 'rorelse', bricka: ['rorelse', 'ljus', 'magnet'],
          scen: { plats: 'in', brytare: false, mal: 'summer' },
          bra: 'Rätt! Rörelsesensorn känner av värmen från en kropp som rör sig framför den.',
          fel2: 'Det är rörelsesensorn. Den känner av värmen från en kropp som rör sig.' },
        { q: 'En rökdetektor reagerar när rök skymmer ljuset inuti den. Vilken sensor sitter i den?',
          del: 'ljus', bricka: ['ljus', 'rorelse', 'magnet'],
          scen: { plats: 'in', brytare: false, mal: 'summer' },
          bra: 'Rätt! I en optisk rökdetektor sitter en ljussensor. När rök skymmer ljuset går larmet.',
          fel2: 'Det är ljussensorn. Röken skymmer ljuset inuti detektorn, och sensorn märker det.' }
      ]
    },
    {
      namn: 'Ljud, ljus eller rörelse',
      intro: 'Nivå 3. Ljud, ljus eller rörelse. Nu väljer du själv vilken utsignal som passar bäst för uppgiften.',
      fel1: 'Inte riktigt. Tänk på vad som behövs i just den situationen: ska det höras, synas eller röra sig?',
      uppgifter: [
        { q: 'Brandlarmet ska höras i hela skolan. Vilken utsignal ska det ha?',
          del: 'summer', bricka: ['summer', 'lampa', 'motor'],
          scen: { plats: 'ut', brytare: true, mal: null },
          bra: 'Rätt! Ljud når runt hörn och genom dörrar. Därför sitter en summersignal i brandlarmet.',
          fel2: 'Det är summersignalen. Ljudet hörs i hela byggnaden, även där man inte ser larmet.' },
        { q: 'En grind ska öppnas av sig själv när bilen kommer. Vilken utsignal behövs?',
          del: 'motor', bricka: ['motor', 'summer', 'lampa'],
          scen: { plats: 'ut', brytare: true, mal: null },
          bra: 'Rätt! Motorn ger rörelsen som öppnar grinden.',
          fel2: 'Det är motorn. Den ger rörelsen som öppnar grinden.' },
        { q: 'En varningsskylt ska synas i mörker. Vilken utsignal ska den ha?',
          del: 'lampa', bricka: ['lampa', 'motor', 'summer'],
          scen: { plats: 'ut', brytare: true, mal: null },
          bra: 'Rätt! Lampan ger ljus så att skylten syns i mörkret.',
          fel2: 'Det är lampan. Den ger ljus så att skylten syns.' },
        { q: 'I ett inbrottslarm: vilken del gör själva ljudet?',
          del: 'summer', bricka: ['summer', 'magnet', 'batteri'],
          scen: { plats: 'ut', brytare: false, mal: null },
          bra: 'Rätt! Sensorn känner av och summersignalen gör ljudet. Tillsammans blir det ett larm.',
          fel2: 'Det är summersignalen. Sensorn känner av, och summersignalen gör ljudet.' },
        { q: 'En krets behöver strömkälla, ledningar och något som använder strömmen. Vilken del är strömkällan?',
          del: 'batteri', bricka: ['batteri', 'lampa', 'brytare'],
          scen: { plats: 'in', brytare: false, mal: 'lampa' },
          bra: 'Rätt! Batteriet är strömkällan. Ledningarna leder strömmen och lampan använder den.',
          fel2: 'Det är batteriet. Det är kretsens strömkälla.' }
      ]
    }
  ];

  var ANTAL = nivaer.reduce(function (a, n) { return a + n.uppgifter.length; }, 0);

  var api = { DELAR: DELAR, nivaer: nivaer, FRASER: FRASER, ANTAL: ANTAL };
  G.LF = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})();
