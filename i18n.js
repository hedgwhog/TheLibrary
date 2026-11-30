/* ==========================================================================
   i18n.js — TRANSLATIONS
   --------------------------------------------------------------------------
   This file is the ONLY place you need to touch to add/edit translations.
   layout.js and projects.js are untouched — every piece of text there is
   still just the normal English text, used as the fallback whenever a
   translation below is missing or left empty.

   HOW IT WORKS
   - LANGS lists the languages, in the order the toggle button cycles through.
     The site always boots in the first one (English).
   - Every translatable string has an English version (already written, in
     layout.js / projects.js / below) plus one entry per *other* language here.
   - Leave any string here as '' (empty) and that piece of text will just
     keep showing in English until you fill it in — nothing breaks.

   WHERE TO TYPE WHAT
   1) I18N_LABELS   — the text painted onto the drawing (shelves/walls).
                      Key = the `key` of that entry in the LABELS array
                      in projects.js.
   2) I18N_PROJECTS — everything on a project's book page.
                      Key = that project's `id` in projects.js.
   3) I18N_UI       — small interface text (not part of your content):
                      the "Description"/"Preview" labels, the close button,
                      etc. English is written out here since there's no
                      other file it could fall back to.

   ADDING A LANGUAGE (e.g. Swedish)
   This file is the ONLY thing you touch — layout.js, projects.js and
   index.html don't change at all. Three steps, all in this file:
     a) Add its code to LANGS below, e.g. ['en', 'nl', 'sv'].
        (the 2-letter codes are just labels you pick — 'sv' isn't magic,
        it's only ever used as an object key in this file)
     b) In I18N_LABELS and I18N_PROJECTS, add an `sv: { ... }` sibling next
        to every `nl: { ... }` you see, with the same fields inside.
     c) In I18N_UI, add `sv: '...'` next to every `nl: '...'`.
   Until you fill an `sv` entry in, that piece of text just shows in
   English — so you can add the language and translate gradually.
   ========================================================================== */

const LANGS = ['en', 'nl', 'sv', 'uk'];
// Example with a third language added, for when you're ready — swap the line
// above for this one and follow steps (b) and (c) above:
// const LANGS = ['en', 'nl', 'sv'];

/* --------------------------------------------------------------------------
   1) LABELS — shelf / wall text.
   For each key, fill in `text` (and `sub`, for the contact block entries)
   for every language other than English.

   FONT SIZE: these labels already auto-shrink to fit their box in every
   language (down to 10px), so most of the time you won't need to touch
   size at all. If a translation is still cramped, or you'd simply prefer
   it start smaller, add a `size` (px) next to that language's `text` —
   it overrides that label's normal starting size (set in projects.js)
   for that language only:
     miscellaneous: { nl: { text: 'Diversen', size: 40 } },
   -------------------------------------------------------------------------- */
const I18N_LABELS = {
  libraryTitle: {
    nl: { text: 'De Bibliotheek', size: '30' },
    sv: { text: 'Biblioteket' },
    uk: { text: 'Бібліотека' }
  },
  libraryTagline: {
    nl: { text: 'Het volledige archief' },
    sv: { text: 'Det kompletta arkivet' },
    uk: { text: 'Повний архів' }
  },
  coding: {
    nl: { text: 'Coderen' },
    sv: { text: 'Kodning' },
    uk: { text: 'Програмування' }
  },
  drawnBy: {
    nl: { text: 'Illustraties van Neekey', size: 24 },
    sv: { text: 'Illustrationer av Neekey', size: 24 },
    uk: { text: 'Ілюстрації Neekey', size: 24 }
  },
  projectsHeading: {
    nl: { text: 'Projecten' },
    sv: { text: 'Projekt' },
    uk: { text: 'Проєкти' }
  },
  byAuthor: {
    nl: { text: 'Door: Lucas Bouwmeester', size: 27 },
    sv: { text: 'Av: Lucas Bouwmeester', size: 27 },
    uk: { text: 'Автор: Lucas Bouwmeester', size: 27 }
  },
  animations: {
    nl: { text: 'Animaties' },
    sv: { text: 'Animationer' },
    uk: { text: 'Анімації' }
  },
  miscellaneous: {
    nl: { text: 'Diversen' },
    sv: { text: 'Diverse' },
    uk: { text: 'Різне' }
  },
  featured: {
    nl: { text: '*Uitgelicht*' },
    sv: { text: '*Utvald*' },
    uk: { text: '*Рекомендоване*' }
  },
  contactPersonal: {
    nl: { text: '(Persoonlijke) E-mail' },
    sv: { text: '(Privat) E-post' },
    uk: { text: '(Особиста) електронна пошта' }
  },
  contactOnline: {
    nl: { text: '(Online RP) E-mail' },
    sv: { text: '(Online-rollspel) E-post' },
    uk: { text: '(Онлайн рольова гра) електронна пошта' }
  },
  contactGithub: {
    nl: { text: 'Github' },
    sv: { text: 'Github' },
    uk: { text: 'GitHub' }
  },
};

/* --------------------------------------------------------------------------
   2) PROJECTS — one entry per project id (see the `id:` of each project in
   projects.js). Fill in whichever fields you want translated; the rest
   quietly fall back to the English text already in projects.js.

   `links` translates the labels of that project's `links` array, in the
   same order — e.g. links: ['Live site', ''] translates only the first link
   and leaves the second (e.g. "Github") in English.

   `description` uses backticks ( ` ` ) instead of quotes, same as in
   projects.js — that's on purpose: only backtick strings can contain real
   line breaks, so leave a blank line between paragraphs to get the same
   spacing as the English text, e.g.:
     description: `First paragraph.

     Second paragraph, with a blank line above it.`

   Keep Dutch and Swedish entries paired for each translated project,
   right alongside its `nl: { ... }`.
   -------------------------------------------------------------------------- */
const I18N_PROJECTS = {
  thelibrary: { 
    nl: { title: 'De Bibliotheek', type: 'Creativiteit - Archief - AI', status: 'Voltooid & onderhouden', date: 'September - 2026', group: 'Neekey: Tekeningen – Ikzelf: Programmeren en ontwerpen', duration: 'Opdrachten: 12 dagen - Programmeren: 1 dag', description: `
    Rond begin augustus 2026 besefte ik dat ik een overzichtspagina voor al mijn projecten nodig had, aangezien de pagina op mijn portfolio hopeloos verouderd was. Ik vroeg een vriendin, Neekey, om een ​​'bibliotheek' voor de pagina te ontwerpen en te illustreren. Toen zij klaar was met de illustraties, kon ik aan de laatste details werken en het project tot leven brengen. 

    Voor het eerst besloot ik het meeste programmeerwerk aan AI over te laten, vooral omdat ik weinig vrije tijd had. Ik ben geen groot voorstander van AI, dus wilde ik het creatieve gedeelte van het project, en dan vooral het ontwerp, volledig in eigen hand houden. Ik zette AI vooral in voor optimalisatie, responsiveness en een deel van de technische implementatie. 

    Hoewel dit project voor mij enigszins experimenteel was, ben ik blij met het eindresultaat.`, 
    links: ['Live website', 'Github'] },


    sv: { title: 'Biblioteket', type: 'Kreativitet – Arkiv – AI', status: 'Slutfört och underhållet', date: 'September 2026', group: 'Neekey: Teckningar – Jag: Programmering och design', duration: 'Uppdrag: 12 dagar – Programmering: 1 dag', description: `
    I början av augusti 2026 insåg jag att jag behövde en navigeringssida för alla mina projekt, eftersom den på min portfolio var kraftigt föråldrad. Jag gav en vän, Neekey, i uppdrag att designa och illustrera ett bibliotekstema till sidan. När hon var klar med illustrationerna kunde jag börja arbeta med finliret och ge liv åt projektet. 

    För första gången valde jag att låta AI sköta merparten av kodningen, främst för att jag hade ont om tid. Jag är inte någon större anhängare av AI, så jag ville behålla den kreativa delen av projektet, särskilt designen,  helt för egen del. Jag använde AI främst för optimering, responsivitet och delar av den mer tekniska implementeringen. 

    Även om projektet var något av ett experiment för mig är jag nöjd med slutresultatet.`, 
    links: ['Live-webbplats', 'Github']},

      uk: {
      title: 'Бібліотека',
      type: 'Творчість – Архів – ШІ',
      status: 'Завершено та підтримується',
      date: 'Вересень 2026',
      group: 'Neekey: Ілюстрації – Я: Програмування та дизайн',
      duration: 'Ілюстрації: 12 днів – Програмування: 1 день',
      description: `
На початку серпня 2026 року я зрозумів, що мені потрібна окрема сторінка з усіма моїми проєктами, оскільки сторінка в моєму портфоліо вже давно застаріла. Я попросив свою подругу Neekey розробити дизайн бібліотеки та створити ілюстрації для цієї сторінки. Коли вона завершила роботу над ілюстраціями, я зміг зайнятися останніми деталями та втілити проєкт у життя.

Уперше я вирішив довірити більшу частину програмування штучному інтелекту, головним чином через брак вільного часу. Я не є великим прихильником ШІ, тому хотів повністю залишити творчу частину проєкту, особливо дизайн, у власних руках. Переважно я використовував ШІ для оптимізації, адаптивності та деяких технічних аспектів реалізації.

Хоча цей проєкт був для мене певним експериментом, я задоволений кінцевим результатом.`,
      links: ['Відкрити сайт', 'GitHub']
    }

  },

  cursor:     { 
    nl: { title: 'Onderzoek cursor', type: 'Onderzoeksartikel - Expo - Interactie', status: 'Voltooid', date: 'Juni - 2026', group: 'Individueel', duration: '1 maand', description: `
    Voor mijn laatste les in de specialisatie softwareontwikkeling moest ik een onderzoeksverslag schrijven en een website maken die aansloot bij het onderwerp van dat verslag.

    Op de website kun je diverse elementen van een fictieve krant aanpassen; deze krant fungeert tevens als interactieve handleiding. Via de rode knop heb je toegang tot het instellingenmenu, waarmee je verschillende aspecten van de krant kunt wijzigen en de werking ervan kunt verkennen.`, 
    links: ['Live website', 'Onderzoeksartikel', 'Github'] },
    

    sv: { title: 'Forskning om muspekare', type: 'Forskningsuppsats – Expo – Interaktion', status: 'Färdig', date: 'Juni - 2026', group: 'Individuellt', duration: '1 månad', description: `
    För min sista kurs inom inriktningen mjukvaruutveckling skulle jag skriva en uppsats och skapa en webbplats kopplad till uppsatsens ämne.

    På webbplatsen kan man anpassa olika delar av en fiktiv tidning, som samtidigt fungerar som en interaktiv genomgång. Via inställningsmenyn – som nås genom den röda knappen – kan man ändra olika aspekter av tidningen och utforska hur den fungerar. `, 
    links: ['Live-webbplats', 'Forskningsuppsats', 'Github'] },

    uk: {
      title: 'Дослідження курсора',
      type: 'Дослідницька робота – Експозиція – Інтерактивність',
      status: 'Завершено',
      date: 'Червень 2026',
      group: 'Індивідуальний',
      duration: '1 місяць',
      description: `
Для останнього заняття зі спеціалізації розробки програмного забезпечення мені потрібно було написати дослідницьку роботу та створити вебсайт, пов'язаний із темою цієї роботи.

На вебсайті можна змінювати різні елементи вигаданої газети, яка водночас слугує інтерактивним посібником. За допомогою червоної кнопки можна відкрити меню налаштувань, де доступні різні параметри газети та можливість дослідити принцип її роботи.`,
      links: ['Відкрити сайт', 'Дослідницька робота', 'GitHub']
    }
  },

  undercurrentOfNoy: {
    nl: {
      title: 'Just a Little Undercurrent of Noy',
      type: 'RPG - ASCII - VoIP - Vissen',
      status: 'In ontwikkeling',
      date: 'Oktober 2026 -> nu',
      group: 'Silte: Muziekproducent - Ikzelf: Ontwikkelaar',
      duration: 'Lopend',
      description: `
      Just a Little Undercurrent of Noy is een ouderwetse tekst-RPG gecombineerd met ASCII-beelden. Het project voelt bijzonder door zijn originaliteit en functies die je niet vaak tegenkomt. Het bevat VoIP, quests, een verhaallijn en meer.`
    },
    sv: {
      title: 'Just a Little Undercurrent of Noy',
      type: 'RPG - ASCII - VoIP - Fiske',
      status: 'Pågående',
      date: 'Oktober 2026 -> nu',
      group: 'Silte: Musikproducent - Jag: Utvecklare',
      duration: 'Pågående',
      description: `
      Just a Little Undercurrent of Noy är ett klassiskt textbaserat RPG kombinerat med ASCII-grafik. Projektet känns speciellt tack vare sin originalitet och funktioner som man sällan stöter på. Det innehåller VoIP, uppdrag, en berättelse och mer.`
    },

        uk: {
      title: 'Just a Little Undercurrent of Noy',
      type: 'RPG – ASCII – VoIP – Риболовля',
      status: 'У розробці',
      date: 'Жовтень 2026 → дотепер',
      group: 'Silte: Музичний продюсер – Я: Розробник',
      duration: 'У процесі',
      description: `
Just a Little Undercurrent of Noy — це класична текстова RPG, поєднана з ASCII-графікою. Проєкт вирізняється своєю оригінальністю та функціями, які нечасто зустрічаються в подібних іграх. Він містить VoIP, завдання, сюжетну лінію та багато іншого.`
    }
  },

  nen:        { 
    nl: { title: 'HxH krachtsysteem', type: 'Backend - Randomizer - HxH', status: 'Voltooid', date: 'Juni - 2026', group: 'Individueel', duration: '1 volledige nacht', description: `
    Voor mijn eindopdracht TypeScript had ik twee opties: de door de docenten voorbereide opdracht uitvoeren of een eigen idee pitchen. Als mijn pitch goed genoeg was, mocht ik mijn eigen project voor de eindopdracht maken. Laten we zeggen dat de pitch slaagde en dat ik uiteindelijk dit heb gemaakt.

    Ik heb het krachtsysteem uit *Hunter x Hunter*, bekend als 'Nen', nagebouwd. Even ter toelichting: wanneer je in *HxH* Nen leert, word je ingedeeld in een van de zes types. Vijf daarvan zijn de hoofdtypes, terwijl het zesde type – Specialisatie – bedoeld is voor vaardigheden die niet netjes in de andere categorieën passen.

    Je kunt ook zien welke types aan jouw eigen type grenzen. Hoewel je vaardigheden van deze aangrenzende types kunt gebruiken, ben je er doorgaans minder efficiënt in dan in je primaire type.

    Het was een leuk project dat ik snel kon afronden. Ik denk dat ik ongeveer drie uur kwijt was aan het daadwerkelijke programmeren, gevolgd door nog eens drie uur karaoke zingen tijdens de nacht doorwerken.  `, 
    links: ['Live website', 'Github'] },


     sv: { title: 'HxH kraftsystem', type: 'Backend – Slumpgenerator – HxH', status: 'Färdig', date: 'Juni - 2026', group: 'Individuellt', duration: '1 hel natt', description: `
    Inför mitt slutprojekt i TypeScript hade jag två alternativ: att genomföra uppgiften som lärarna tagit fram eller att presentera en egen idé. Om idén var tillräckligt bra fick jag göra ett eget projekt. Låt oss bara säga att presentationen gick bra, och att det slutade med att jag skapade det här.

    Jag återskapade kraftsystemet från *Hunter x Hunter*, känt som Nen. Som en kort bakgrund: när man lär sig Nen i *HxH* hamnar man i en av sex kategorier. Fem av dessa är huvudkategorier, medan den sjätte – specialisering – är till för förmågor som inte passar in i de övriga kategorierna.

    Man kan också se vilka kategorier som ligger intill ens egen. Även om man kan använda förmågor från dessa närliggande kategorier, är man oftast inte lika effektiv med dem som med sin primära kategori.

    Projektet var roligt och gick snabbt att genomföra. Jag tror att jag lade ungefär tre timmar på själva programmeringen, följt av ytterligare tre timmar med karaoke under den där natten då vi satt uppe och jobbade.`, 
    links: ['Live-webbplats', 'Github']},

     uk: {
      title: 'Система Нен із HxH',
      type: 'Backend – Генератор випадкових значень – HxH',
      status: 'Завершено',
      date: 'Червень 2026',
      group: 'Індивідуальний',
      duration: '1 повна ніч',
      description: `
Для мого фінального завдання з TypeScript у мене було два варіанти: виконати завдання, підготовлене викладачами, або запропонувати власну ідею. Якщо моя пропозиція була б достатньо хорошою, я міг би створити власний проєкт. Скажімо так: презентація пройшла успішно, і в результаті я створив саме це.

Я відтворив систему сил із *Hunter x Hunter*, відому як «Нен». Коротке пояснення: коли персонаж у *HxH* опановує Нен, він належить до одного з шести типів. П'ять із них є основними, а шостий — Спеціалізація — призначений для здібностей, які не вписуються в інші категорії.

Також можна побачити, які типи межують із твоїм власним. Хоча ти можеш використовувати здібності суміжних типів, зазвичай ти менш ефективний у них, ніж у своєму основному типі.

Це був цікавий проєкт, який мені вдалося досить швидко завершити. Думаю, на саме програмування я витратив приблизно три години, а потім ще три години співав караоке під час нічної роботи.`,
      links: ['Відкрити сайт', 'GitHub']
    }
  },

  lypmy:      { 
    nl: { title: 'LYPMY', type: 'Applicatie - UI/UX - Chatplatform - Sociaal contact', status: 'Onvoltooid & Lopend', date: 'September 2026 -> Nu', group: 'Sophie: Backend – Ik: Frontend & Design', duration: 'Lopend', description: `
    LYMPY is een chatplatform dat mensen aanmoedigt om actief te delen wat ze die week hebben gedaan. Het idee is simpel: je moet per week 2 tot 5 foto's uploaden voor elke groepschat waarin je zit. Zodra de wekelijkse deadline is verstreken, worden de foto's samengevoegd tot een collage en in de groepschat gedeeld, zodat iedereen ze kan zien.

    De voorwaarde is dat je daadwerkelijk foto's deelt; doe je dat niet, dan verlies je voor die week de toegang tot de groepschat. Het doel is om mensen aan te sporen echt met elkaar te interageren, in plaats van gesprekken langzaam te laten doodbloeden.

    Ik werk voornamelijk aan de frontend, en dan vooral aan de UI/UX, responsiveness en toegankelijkheid. Een functie waar ik erg blij mee ben, is het systeem voor 'patch notes'; hiermee kunnen zowel wij als de gebruikers nieuwe wijzigingen en updates bijhouden.

    Leuk weetje: de naam LYMPY staat voor "Lucas, Your Parents Miss You" (Lucas, je ouders missen je). Sophie vond het grappig om te verwijzen naar de reden waarom ik oorspronkelijk op het idee kwam: ik was voor mijn stage naar het buitenland verhuisd. `, 
    links: ['Live website', 'Github']},
  

    sv: { title: 'LYPMY', type: 'Applikation – UI/UX – Chattplattform – Socialt umgänge', status: 'Oavslutat och pågående', date: 'September 2026 -> Nu', group: 'Sophie: Backend – Jag: Frontend & Design', duration: 'Pågående', description: `
    LYMPY är en chattplattform som ska uppmuntra människor att aktivt dela med sig av vad de har gjort under veckan. Konceptet är enkelt: du måste ladda upp 2–5 bilder i veckan för varje gruppchatt du är med i. När veckans tidsfrist har löpt ut sammanställs bilderna till ett collage som delas i gruppchatten så att alla kan se det.

    Haken är att du faktiskt måste dela bilder; om du inte gör det förlorar du tillgången till gruppchatten under den veckan. Syftet är att uppmuntra människor att faktiskt interagera med varandra istället för att låta samtalen sakta rinna ut i sanden.

    Jag arbetar främst med frontend-utveckling, särskilt UI/UX, responsivitet och tillgänglighet. En funktion jag är särskilt nöjd med är systemet för versionsinformation (patch notes), som gör att både vi och användarna kan hålla koll på nyligen lanserade ändringar och uppdateringar.

    En kul detalj: namnet LYMPY står för ”Lucas, Your Parents Miss You” (Lucas, dina föräldrar saknar dig). Sophie tyckte att det vore roligt att anspela på anledningen till att jag fick idén från början: jag hade flyttat utomlands för min praktik.  `, 
    links: ['Live-webbplats', 'Github']},

     uk: {
      title: 'LYPMY',
      type: 'Застосунок – UI/UX – Чат-платформа – Соціальна взаємодія',
      status: 'Не завершено та в розробці',
      date: 'Вересень 2026 → дотепер',
      group: 'Sophie: Backend – Я: Frontend та дизайн',
      duration: 'У процесі',
      description: `
LYMPY — це чат-платформа, яка заохочує людей активно ділитися тим, чим вони займалися протягом тижня. Ідея проста: потрібно щотижня завантажувати від 2 до 5 фотографій для кожного групового чату, у якому ти береш участь. Після завершення тижневого дедлайну фотографії об'єднуються в колаж, який публікується в груповому чаті, щоб усі могли його побачити.

Але є одна умова: потрібно справді ділитися фотографіями. Якщо цього не зробити, ти втрачаєш доступ до групового чату на цей тиждень. Мета полягає в тому, щоб заохочувати людей по-справжньому взаємодіяти одне з одним, а не дозволяти розмовам поступово згасати.

Я переважно працюю над frontend-частиною, особливо над UI/UX, адаптивністю та доступністю. Одна з функцій, якою я особливо задоволений, — система «patch notes», що дозволяє як нам, так і користувачам відстежувати нові зміни та оновлення.

Цікавий факт: назва LYMPY розшифровується як "Lucas, Your Parents Miss You" (Лукасе, твої батьки сумують за тобою). Sophie здалося кумедним згадати причину, через яку я спочатку придумав цю ідею: я переїхав за кордон на час стажування.`,
      links: ['Відкрити сайт', 'GitHub']
    }
  },

  azurae:     { 
    nl: { title: 'Het verhaal van Azurae', type: 'Verhaal - Mythe - Boek', status: 'Onvoltooid', date: 'November - 2025', group: 'Individueel', duration: '2 weken', description: `
    Het verhaal van Azurae is een webapplicatie die gebaseerd is op een mythe die ik voor de les Engels heb geschreven. Het begon als een leuk nevenproject waaraan ik naast de eigenlijke opdracht werkte. Uiteindelijk heb ik het na het verstrijken van de deadline laten rusten, aangezien wat ik al had voltooid voldoende was voor de opdracht.

    De mythe zelf is onvoltooid gebleven, omdat ik de woordlimiet bereikte voordat ik het verhaal volledig kon uitwerken.

    Voor de les moest ik onderzoek doen naar een historisch onderwerp op het gebied van mythen dat mijn interesse wekte. Ik besloot me bij mijn onderzoek vooral te richten op de oorsprong en geschiedenis van de zeven hoofdzonden; dit vormde een van de belangrijkste inspiratiebronnen voor zowel de mythe als de webapplicatie.  `, 
    links: ['Live website', 'Onderzoeksartikel', 'Github'] },


    sv: { title: 'Berättelsen om Azurae', type: 'Berättelse – Myt – Bok', status: 'Oavslutat', date: 'November - 2025', group: 'Individuellt', duration: '2 veckor', description: `
    "Berättelsen om Azurae" är en webbapplikation som bygger på en myt jag skrev till en engelsklektion. Det började som ett roligt sidoprojekt som jag arbetade med parallellt med själva skoluppgiften. När inlämningsdatumet väl hade passerat lade jag projektet åt sidan, eftersom det jag redan hunnit göra räckte gott och väl för uppgiften.

    Själva myten är ofullbordad eftersom jag nådde ordgränsen innan jag hann utveckla berättelsen fullt ut.

    För kursen behövde jag göra efterforskningar kring ett historiskt ämne med koppling till myter som jag fann intressant. Jag valde att i första hand fokusera på ursprunget och historien bakom de sju dödssynderna, vilket blev en av de främsta inspirationskällorna till både myten och webbapplikationen.`, 
    links: ['Live-webbplats', 'Forskningsuppsats', 'Github'] },

    uk: {
      title: 'Історія Azurae',
      type: 'Історія – Міф – Книга',
      status: 'Не завершено',
      date: 'Листопад 2025',
      group: 'Індивідуальний',
      duration: '2 тижні',
      description: `
Історія Azurae — це вебзастосунок, заснований на міфі, який я написав для уроку англійської мови. Спочатку це був цікавий побічний проєкт, над яким я працював паралельно з основним завданням. Зрештою, після завершення дедлайну я відклав його, оскільки того, що я вже встиг зробити, було достатньо для виконання завдання.

Сам міф так і залишився незавершеним, оскільки я досяг обмеження за кількістю слів, перш ніж зміг повністю розкрити історію.

Для уроку мені потрібно було дослідити історичну тему, пов'язану з міфами, яка мене зацікавила. Я вирішив зосередитися переважно на походженні та історії семи смертних гріхів. Це стало одним із головних джерел натхнення як для самого міфу, так і для вебзастосунку.`,
      links: ['Відкрити сайт', 'Дослідницька робота', 'GitHub']
    }
  },

  gachiakuta: { 
    nl: { title: 'Gachiakuta Game', type: 'Frontend - UI/UX - Ontwerp van vechtspellen', status: 'Onvoltooid', date: 'November - 2025', group: 'Individueel', duration: '1 volledige nacht', description: `
    Gachiakuta is een anime-/mangareeks die de laatste tijd behoorlijk populair is geworden. Ik kwam online een concept en ontwerp tegen voor een Gachiakuta-vechtspel en besloot te proberen de frontend ervan na te maken.

    Ik herinner me niet veel details van het programmeerwerk, aangezien ik nauwelijks had geslapen... Wat ik me wel herinner, is dat ik tijdens die nacht doorwerken veel nieuwe dingen moest leren om het te kunnen ontwikkelen. Ook moest ik proberen de ontwerpafbeeldingen na te maken en veel screenshots van het concept gebruiken; dat was een interessant proces. `, 
    links: ['Live website', 'Github', 'Conceptidee']},


    sv: { title: 'Gachiakuta Game', type: 'Frontend – UI/UX – Design av fightingspel', status: 'Oavslutat', date: 'November - 2025', group: 'Individuellt', duration: '1 hel natt', description: `
    Gachiakuta är en anime- och mangaserie som har blivit ganska populär på sistone. Jag hittade konceptet och designen för ett Gachiakuta-fightingspel på nätet och bestämde mig för att försöka återskapa dess gränssnitt.

    Jag minns inte så många detaljer från själva programmeringen, eftersom jag var helt sömnlös... Det jag däremot minns är att jag behövde lära mig en hel del under den där natten för att kunna utveckla det. Jag fick också försöka återskapa designbilderna och ta skärmdumpar av olika delar från konceptet, vilket var en intressant process.`, 
    links: ['Live-webbplats', 'Github', 'Konceptidé']},

        uk: {
      title: 'Гра Gachiakuta',
      type: 'Frontend – UI/UX – Дизайн файтинг-ігор',
      status: 'Не завершено',
      date: 'Листопад 2025',
      group: 'Індивідуальний',
      duration: '1 повна ніч',
      description: `
Gachiakuta — це аніме та манґа, які останнім часом стали досить популярними. Я натрапив в інтернеті на концепцію та дизайн файтингу за мотивами Gachiakuta й вирішив спробувати відтворити його frontend.

Я не дуже добре пам'ятаю деталі програмування, оскільки майже не спав... Проте я пам'ятаю, що тієї ночі мені довелося вивчити багато нового, щоб реалізувати проєкт. Також потрібно було відтворити зображення з дизайну та використовувати багато скриншотів концепції. Це був цікавий процес.`,
      links: ['Відкрити сайт', 'GitHub', 'Ідея концепції']
    }
  },

  neocity:    {
   nl: { title: 'Neocity-li', type: 'Full-stack - Neocity - Interactief - API', status: 'Voltooid', date: 'Juni - 2026', group: 'Individueel', duration: 'Ontwerpen: 3 uur - Programmeren: 19 uur', description: `
  Voor het vak "Interface" moesten we een groot eindproject maken waaraan we gedurende alle vier de semesters werkten. Het idee was dat alles wat we in de verschillende onderdelen van het curriculum hadden geleerd, samenkwam in dit ene grote eindproject.

  Nu je de context kent, ga ik uitleggen hoe je een project *niet* moet aanpakken. Hoewel we er negen maanden de tijd voor hadden, begon ik er pas twee dagen voor de deadline aan. Op de een-na-laatste dag ontwierp ik Neocity. Op de laatste dag moest ik negentien uur achter elkaar programmeren, met slechts één korte pauze.

  Desondanks ben ik ontzettend blij met het resultaat, ook al slaan sommige programmeertechnieken die ik gebruikte nergens op. Zo zijn de contouren van de huizen bijvoorbeeld gemaakt met SCSS-boxen en randen (borders), en werkte de API voor het restaurant slechts één dag voordat hij ermee ophield.

  Ik heb veel geleerd van dit project van één dag. Het was de eerste keer dat ik met React werkte, en aanvankelijk vond ik het totaal overbodig. Maar na er bijna een hele dag mee bezig te zijn geweest, begon ik het erg te waarderen en gebruik ik React nu veel vaker. Ook heb ik geleerd om geen vormen te tekenen met CSS-randen en – nog belangrijker – om veel eerder aan grote projecten te beginnen dan anderhalve dag voor de deadline.

  Korte toelichting: Neocity-li staat voor "Neocity Light" en de sfeer van de stad is sterk geïnspireerd door een van mijn absolute favoriete games: Stray.`, 
  links: ['Live website', 'Github']},


  sv: { title: 'Neostad-li', type: 'Fullstack – Neocity – Interaktivt – API', status: 'Färdig', date: 'Juni - 2026', group: 'Individuellt', duration: 'Design: 3 timmar – Programmering: 19 timmar', description: `
  Inom ramen för kursen "Interface" skulle vi genomföra ett omfattande slutprojekt som löpte över alla fyra terminer. Tanken var att samla kunskaperna från de olika delkurserna i ett enda stort slutprojekt.

  Med den bakgrunden ska jag nu berätta hur man *inte* bör gå tillväga när man utvecklar ett projekt. Trots att vi hade nio månader på oss påbörjade jag arbetet först två dagar före deadline. Jag designade Neocity under den näst sista dagen, och på själva slutdagen programmerade jag i 19 timmar i sträck med bara en enda paus.

  Trots detta är jag väldigt nöjd med slutresultatet, även om vissa av programmeringsteknikerna jag använde är helt ologiska. Husens konturer är till exempel skapade med hjälp av SCSS-boxar med ramar, och API:et för restaurangen fungerade bara i en dag innan det slutade fungera.

  Jag lärde mig mycket av detta projekt som i praktiken genomfördes på en dag. Det var första gången jag använde React, och till en början tyckte jag att det kändes helt onödigt. Men efter att ha arbetat med det i nästan en hel dag började jag verkligen uppskatta det, och numera använder jag React flitigt. Jag lärde mig också att man inte bör rita saker med hjälp av CSS-ramar – och framför allt att man bör påbörja stora projekt långt tidigare än 1,5 dagar före deadline.

  En liten notering: Neocity-li står för "Neocity Light", och stadens känsla är starkt inspirerad av ett av mina absoluta favoritspel, Stray.  `, 
  links: ['Live-webbplats', 'Github']},
  
   uk: {
      title: 'Neocity-li',
      type: 'Full-stack – Neocity – Інтерактивність – API',
      status: 'Завершено',
      date: 'Червень 2026',
      group: 'Індивідуальний',
      duration: 'Дизайн: 3 години – Програмування: 19 годин',
      description: `
Для предмета «Interface» ми мали створити великий фінальний проєкт, над яким працювали протягом усіх чотирьох семестрів. Ідея полягала в тому, щоб об'єднати знання, отримані в різних частинах навчальної програми, в одному великому проєкті.

Тепер, коли ти знаєш контекст, розповім, як НЕ варто працювати над проєктом. Попри те, що в нас було дев'ять місяців, я почав працювати над ним лише за два дні до дедлайну. Передостаннього дня я розробив дизайн Neocity. В останній день мені довелося програмувати дев'ятнадцять годин поспіль, зробивши лише одну коротку перерву.

Попри це, я дуже задоволений кінцевим результатом, навіть якщо деякі використані мною методи програмування були абсолютно нелогічними. Наприклад, контури будинків створені за допомогою SCSS-блоків і рамок, а API ресторану пропрацював лише один день, перш ніж перестав працювати.

Я багато чого навчився завдяки цьому одноденному проєкту. Це був мій перший досвід роботи з React, і спочатку я вважав його абсолютно непотрібним. Але після майже цілого дня роботи з ним я почав дуже цінувати цю технологію і тепер використовую React набагато частіше. Також я зрозумів, що не варто малювати фігури за допомогою CSS-рамок — і, що ще важливіше, великі проєкти потрібно починати набагато раніше, ніж за півтора дня до дедлайну.

Невелике пояснення: Neocity-li означає "Neocity Light", а атмосфера міста значною мірою натхненна однією з моїх найулюбленіших ігор — Stray.`,
      links: ['Відкрити сайт', 'GitHub']
    }
  },

  lifestyle:  { 
    nl: { title: 'Lifestyle-animatie', type: 'Animatie van 3 frames', status: 'Onvoltooid', date: 'Juni - 2026', group: 'Individueel', duration: '7 uur', description: `
    Een korte animatie die ik heb gemaakt voor een creatieve opdracht bij het vak 'Lifestyle'. Bij de meeste creatieve opdrachten waarbij ik zelf mag bepalen wat ik maak, kies ik voor animaties.

    Het idee achter het verhaal was dat, ook al heb je ergens geen zin in, je je er toch toe zetten je leven een stuk leuker kan maken. Dat is echter niet echt terug te zien in de animatie, omdat deze nog niet af is. Ik vond het vooral erg leuk om eraan te werken.  ` },
    
    sv: { title: 'Livsstilsanimation', type: 'Animering med 3 bildrutor', status: 'Oavslutat', date: 'Juni - 2026', group: 'Individuellt', duration: '7 timmar', description: `
    En liten animation som jag gjorde till en kreativ uppgift i kursen ”Lifestyle”. När det gäller kreativa uppgifter där jag själv får bestämma vad jag vill skapa, väljer jag oftast att göra animationer.

    Tanken bakom berättelsen var att även om man inte har lust att göra något, kan det göra livet mycket roligare om man ändå bestämmer sig för att genomföra det. Det framgår dock inte riktigt av animationen, eftersom den inte är färdigställd. Jag tyckte helt enkelt att det var väldigt roligt att skapa den. ` },

     uk: {
      title: 'Анімація Lifestyle',
      type: 'Анімація з 3 кадрів',
      status: 'Не завершено',
      date: 'Червень 2026',
      group: 'Індивідуальний',
      duration: '7 годин',
      description: `
Коротка анімація, яку я створив для творчого завдання з предмета «Lifestyle». Коли мені дають творчі завдання, у яких я можу самостійно вирішувати, що створювати, я найчастіше обираю анімацію.

Ідея історії полягала в тому, що навіть якщо тобі чогось не хочеться робити, іноді достатньо змусити себе спробувати, щоб зробити своє життя набагато цікавішим. Проте в самій анімації це не дуже помітно, оскільки вона ще не завершена. Мені просто дуже сподобалося працювати над нею.`
    }
  },

  metrohall:  { 
    nl: { title: 'Metrohal-scène', type: 'Animatie met 8 frames', status: 'Onvoltooid', date: 'December - 2025', group: 'Individueel', duration: '14 uur', description: `
    Een korte animatie die ik maakte toen ik tijdens schooltijd even pauze wilde van het programmeren.

    Ja, ik weet dat de friet veel te goedkoop is.  `},

    sv: { title: 'Sekvensen i Metro Hall', type: 'Animation med 8 bildrutor', status: 'Oavslutat', date: 'December - 2025', group: 'Individuellt', duration: '14 timmar', description: `
    En liten animation jag gjorde när jag behövde en paus från programmeringen under skoltid.

    Ja, jag vet att pommes fritesen är alldeles för billiga.  `},

     uk: {
      title: 'Сцена Metro Hall',
      type: 'Анімація з 8 кадрів',
      status: 'Не завершено',
      date: 'Грудень 2025',
      group: 'Індивідуальний',
      duration: '14 годин',
      description: `
Невелика анімація, яку я створив, коли під час навчання в школі захотів зробити перерву від програмування.

Так, я знаю, що картопля фрі коштує набагато дешевше, ніж мала б.`
    }
    
    },


  cv:         { 
    nl: { title: 'CV', description: `
     Bekijk mijn CV en krijg een snel overzicht van mijn vaardigheden en ervaringen! `, 
      links: ['Bekijk het Nederlandse CV', 'Bekijk het Engelse CV'] }, 

    
    sv: { title: 'CV', description: `
     Ta en titt på mitt CV och få en snabb överblick över mina färdigheter och erfarenheter! `, 
      links: ['Titta på det nederländska CV:t', 'Titta på det engelska CV:t'] }, 

      uk: {
      title: 'Резюме',
      description: `
Переглянь моє резюме та швидко ознайомся з моїми навичками й досвідом!`,
      links: ['Переглянути резюме нідерландською', 'Переглянути резюме англійською']
    }
  },


  portfolio:  { 
    nl: { title: 'Portfolio website', type: 'Frontend, interactief, ASCII, kunstwerk', status: 'Onvoltooid', date: 'Februari 2026 -> Mei 2026', group: 'Individueel', duration: 'bijna 250 uur', description: `
    Mijn portfolio-website is het grootste project dat ik ooit heb ontwikkeld. De reden dat ik hem maakte, was dat mijn mentor sterk aanraadde een website over mezelf te creëren; dit zou het makkelijker maken om aangenomen te worden voor stages.

Om de een of andere reden leek het me een geweldig idee om geen traditioneel portfolio te maken, maar juist een creatief exemplaar dat draaide om interactie en storytelling. Dat betekende dat ik, naast het programmeren, een ontwerp moest maken waarmee mensen konden interageren en waarbij ze een basisverhaallijn konden ontdekken. O ja, ik moet ook nog even vermelden dat ik besloot om in het hele project geen enkele afbeelding te gebruiken. Ik wilde in plaats daarvan ASCII-art gebruiken en vond het indrukwekkend om uitsluitend dat formaat toe te passen. Dat idee pakte echter heel verkeerd uit.

Voor het ontwerp en de verhaallijn had ik niet veel gepland, dus besloot ik gewoon op mijn gevoel af te gaan. Ik schreef wat basisideeën op en maakte schetsen voor elke pagina. Ik koos voor een volledig zwart-wit kleurenpalet, geïnspireerd door de korte animatie "Ninjago: Monstrosity". Bekijk de links voor de animatie.

In die animatie zat het hoofdpersonage vast in een "verlaten oord" na een wereldschokkende gebeurtenis. Omdat ik altijd al een groot fan ben geweest van het horrorgenre "Liminal", besloot ik mijn belangrijkste reiselement te baseren op het concept van "no-clipping".

Vanuit die inspiratie kreeg de verhaallijn van mijn portfolio de volgende opzet: in de wereld die ik creëerde, reis je door verschillende rijken om nieuwe plekken te ontdekken. Het hoofdpersonage – ikzelf dus – reist door deze rijken en probeert de weg terug naar huis te vinden, terwijl jij als gebruiker beslist waar je naartoe gaat.

De ontwerpen voor de portalen naar andere rijken waren erg gaaf. Sommige waren duidelijk zichtbaar, zoals een deur, terwijl andere veel beter verborgen waren. Om te reizen moest je op de portalen klikken; een kompas gaf aan of je vanaf die locatie naar een nieuw rijk kon reizen.

O ja, nog iets: alle ontwerpen waren gemaakt in ASCII, wat ik zelf moest creëren en vormgeven. Een van de redenen waarom dit project zo lang duurde, was dat ik minstens een derde van de tijd kwijt was aan het simpelweg typen van ASCII...

Helaas heb ik het nooit kunnen afronden. Ik had er nog veel meer plannen voor, maar uiteindelijk kwam ik tijd tekort.

Ik heb veel geleerd van dit project. Werken zonder afbeeldingen was een hele opgave, maar ik leerde wel hoe ik 'pre' en 'clamp' goed moest gebruiken – kennis die ik tot op de dag van vandaag in veel projecten toepas. Ook leerde ik ASCII-art maken en werken met ASCII-compilers, al ben ik niet van plan om in de toekomst nog veel met ASCII te doen.

Maar het belangrijkste dat ik heb geleerd, is dat je – als je gepassioneerd bent over een project – er consequent tijd in moet steken. Ik heb veel ideeën en plannen voor projecten (of dingen in het algemeen), maar vaak maak ik ze niet af omdat ik bang ben dat ik het verkeerd doe of tijd tekortkom. Ik heb geleerd dat je bij alles wat je nieuw begint onvermijdelijk tegen tegenslagen aanloopt, en dat dat prima is. Hoewel ik vanaf het begin wist dat ik dit project waarschijnlijk niet zou kunnen afronden, was ik toch blij met wat ik had weten te creëren.

Kortom: als je ergens trots op wilt zijn, moet je er gewoon aan beginnen en er de nodige uren in steken. Uiteindelijk zul je er altijd met een glimlach op terugkijken.

In dit gedeelte deel ik enkele leuke weetjes, plannen en ervaringen:

• De hele wereld heet "The World of Realms". Het idee was dat alle 'realms' (rijken) op dezelfde planeet bestaan, maar dat ze er elk net iets anders uitzien – waarbij de verschillen uiteindelijk extreem worden. De portalen brengen je niet naar een ander multiversum, maar naar een andere laag van de planeet. Ik schrijf deze beschrijving zeven maanden nadat ik aan mijn portfolio begon, en ik besef dat het idee erg lijkt op de film "The Backrooms" van Kane Parsons.

• Er zit daadwerkelijk een krachtsysteem in de rijken verwerkt. Als je goed naar het kompas kijkt, zie je dat het een erg ingewikkeld ontwerp heeft. Het kompas fungeerde eigenlijk als de magische cirkel voor het krachtensysteem. KIJK IN JE SCHETSBOEK ALS JE THUIS BENT, LUCAS!

• Tijdens de ontwikkeling stuitte ik ooit op een bug die zo groot was dat het me zes uur kostte om hem op te lossen. En weet je wat het probleem was? Ik had op een willekeurige regel de verkeerde haakjes gebruikt...

• Ook heb ik samen met mijn beste vriend vijf uur besteed aan het corrigeren van alle grammaticale fouten. Dankjewel, Alex.

• Oorspronkelijk was ik van plan om het portfolio onderdeel te laten zijn van een grotere website. Op die website zou een sectie komen met de naam "Crossroad-1". Van daaruit kon je kiezen om naar drie verschillende werelden te gaan. De eerste wereld was het gebouw "I Want You for the Company", dat zou leiden naar het gedeelte van de website over stages. De tweede wereld heette het "Realm of Monsters"; ik was van plan een korte animatiefilm te maken over het betreden ervan, maar ik ben niet verder gekomen dan het storyboard. De derde wereld heette "The BeforeRealm" en zou leiden naar een ijzig labyrint.  

• Leuk weetje: op de eerste pagina sneeuwt het. Althans, zo dacht ik dat mensen het zouden zien. De meeste mensen dachten echter dat het as van het kampvuur was. Ik heb het zo gelaten, omdat ik vind dat de schoonheid van creatieve omgevingen juist schuilt in het feit dat mensen dingen op hun eigen manier kunnen zien.`, 
    links: ['Live website', 'Github', 'ASCII', 'Liminal', 'Ninjago: Monstrosity']},

    sv: { title: 'Portföljwebbplats', type: 'Frontend, interaktivt, ASCII, grafik', status: 'Oavslutat', date: 'Februari 2026 –> Maj 2026', group: 'Individuellt', duration: 'nästan 250 timmar', description: `
     Min portföljwebbplats är det största projekt jag någonsin har utvecklat. Anledningen till att jag skapade den var att min mentor starkt rekommenderade att jag skulle göra en webbplats om mig själv för att öka mina chanser att få praktikplatser.

Av någon anledning tyckte jag att det vore en bra idé att inte göra en traditionell portfölj, utan istället skapa en kreativ variant med fokus på interaktion och berättande. Det innebar att jag, utöver själva programmeringen, behövde ta fram en design som besökarna kunde interagera med och en grundläggande berättelse de kunde utforska. Just det, en sak jag bör nämna är att jag bestämde mig för att inte använda en enda bild i hela projektet. Jag ville istället använda ASCII-konst och tyckte att det vore imponerande att hålla sig till enbart det formatet. Den idén slog dock rejält fel.

När det gällde designen och berättelsen hade jag inte planerat så mycket, så jag bestämde mig för att bara ”följa strömmen”. Jag skrev ner några grundläggande idéer och skissade upp varje sida. Jag valde en helt svartvit färgpalett, eftersom jag hämtat inspiration till stilen från en kortanimation vid namn ”Ninjago: Monstrosity”. Se länkarna för att titta på animationen.

I animationen var huvudpersonen strandsatt i ett ”övergivet land” efter en världsomvälvande händelse. Jag har alltid gillat skräckgenren ”Liminal”, så jag bestämde mig för att låta mitt huvudsakliga sätt att förflytta sig bygga på idén om ”no-clipping” (att kunna gå igenom väggar eller fasta objekt).

Med den inspirationen som grund utformades berättelsen i min portfölj på följande sätt: I den värld jag skapade reser man genom olika riken för att utforska nya platser. Huvudpersonen – alltså jag – färdas genom dessa riken i ett försök att hitta tillbaka till mitt hemrike, samtidigt som du som användare fattar beslut om vart vi ska ta vägen.

Designen för portalerna till de andra rikena var riktigt häftig. Vissa var uppenbara, som en dörr, medan andra var mycket mer dolda. För att resa behövde man klicka på portalerna, och en kompass visade om det gick att ta sig till ett nytt rike från den aktuella platsen.

Just det, en sak till: all grafik var gjord i ASCII-format, vilket jag var tvungen att skapa och designa helt på egen hand. En av anledningarna till att det här projektet tog så lång tid var att minst en tredjedel av tiden gick åt till att bara skriva ASCII-tecken...

Tyvärr lyckades jag aldrig slutföra det. Jag hade många fler planer för projektet, men tiden rann till slut ut.

Jag lärde mig mycket av det här projektet. Att arbeta utan bilder var besvärligt, men jag lärde mig att använda "pre" och "clamp" på rätt sätt – kunskaper som jag fortfarande har nytta av i många projekt. Jag lärde mig också att skapa ASCII-konst och arbeta med ASCII-kompilatorer, även om jag inte planerar att arbeta särskilt mycket med ASCII i framtiden.

Men det viktigaste jag lärde mig är att om man brinner för ett projekt måste man lägga ner tid på det kontinuerligt. Jag har massor av idéer och planer för projekt – eller saker i allmänhet – men ofta fullföljer jag dem aldrig eftersom jag är rädd att göra fel eller att tiden inte ska räcka till. Jag insåg att när man påbörjar något nytt kommer man oundvikligen att stöta på motgångar, och det är helt okej. Även om jag från början visste att jag förmodligen inte skulle kunna slutföra projektet, var jag ändå nöjd med det jag lyckades skapa.

Kort sagt: om du vill kunna vara stolt över något är det bara att sätta igång och lägga ner arbetet. I slutändan kommer du alltid att kunna se tillbaka på det med ett leende.

Här är några roliga fakta, planer och erfarenheter som jag vill dela med mig av:

• Hela världen kallas "The World of Realms". Tanken var att alla riken (realms) skulle finnas på samma planet, men att de såg lite olika ut – och att skillnaderna med tiden blev extrema. Portalerna skickar dig inte till ett annat multiversum, utan snarare till ett annat skikt av planeten. Jag skriver den här beskrivningen sju månader efter att jag började arbeta med min portfolio, och jag inser att idén påminner mycket om filmen "The Backrooms" av Kane Parsons.

• Det finns faktiskt ett kraftsystem i dessa riken. Om du tittar närmare på kompassen ser du att den har en mycket komplicerad utformning. Kompassen fungerade i själva verket som en magisk cirkel för kraftsystemet. KOLLA SKISSBOKEN DÄRHEMMA, LUCAS!

• Under utvecklingsarbetet stötte jag en gång på ett så pass allvarligt fel att det tog mig sex timmar att åtgärda det. Och vet du vad problemet var? Jag hade använt fel sorts parenteser på en slumpmässig rad...

• Jag fick också ägna fem timmar åt att rätta till alla grammatiska fel tillsammans med min bästa vän. Tack, Alex.

• Från början var tanken att portfolion skulle vara en del av en större webbplats. På webbplatsen fanns en sektion med namnet ”Crossroad-1”. Därifrån skulle man kunna välja att bege sig till tre olika världar. Den första världen var byggnaden ”I Want You for the Company”, som skulle leda vidare till webbplatsens avsnitt om praktikplatser. Den andra världen kallades ”Realm of Monsters”, och jag hade planerat att göra en animerad kortfilm om hur man tog sig in i den. Jag hann dock bara färdigställa storyboarden till filmen. Den tredje världen kallades ”The BeforeRealm” och skulle ha lett till en isig labyrint. 

• Kul detalj: på första sidan snöar det. Eller det var i alla fall så jag tänkte att folk skulle uppfatta det. De flesta trodde snarare att det var aska från lägerelden. Jag lät det vara så, eftersom jag tycker att det fina med kreativa miljöer är att människor kan se saker på sitt eget sätt.`, 
    links: ['Live-webbplats', 'Github', 'ASCII', 'Liminal', 'Ninjago: Monstrosity' ]}  ,

      uk: {
      title: 'Сайт-портфоліо',
      type: 'Frontend – Інтерактивність – ASCII – Мистецтво',
      status: 'Не завершено',
      date: 'Лютий 2026 → Травень 2026',
      group: 'Індивідуальний',
      duration: 'Майже 250 годин',
      description: `
Мій сайт-портфоліо — це найбільший проєкт, який я коли-небудь розробляв. Причиною його створення стало те, що мій наставник наполегливо рекомендував мені зробити вебсайт про себе. Це мало полегшити пошук місця для стажування.

Чомусь мені здалося чудовою ідеєю не створювати традиційне портфоліо, а натомість зробити щось креативне, зосереджене на взаємодії та розповіді історії. Це означало, що окрім програмування, мені потрібно було розробити дизайн, з яким відвідувачі могли б взаємодіяти, а також основну сюжетну лінію, яку вони могли б досліджувати. До речі, варто згадати, що я вирішив не використовувати в усьому проєкті жодного зображення. Натомість я хотів застосувати ASCII-графіку й вважав, що було б вражаюче використати виключно цей формат. Однак ця ідея виявилася далеко не найкращою.

Щодо дизайну та сюжету, я майже нічого не планував, тому вирішив просто імпровізувати. Я записав кілька основних ідей і зробив начерки кожної сторінки. Я обрав повністю чорно-білу палітру, натхненну короткою анімацією "Ninjago: Monstrosity". Посилання на неї можна знайти нижче.

У цій анімації головний герой опинився в «покинутому місці» після події, яка змінила весь світ. Оскільки я завжди захоплювався жанром жахів «Liminal», я вирішив побудувати основний механізм переміщення на концепції «no-clipping».

На основі цього натхнення сюжет мого портфоліо сформувався таким чином: у створеному мною світі ти подорожуєш різними світами, щоб відкривати нові місця. Головний герой — тобто я — мандрує цими світами, намагаючись знайти дорогу додому, а ти як користувач вирішуєш, куди нам вирушити.

Дизайн порталів до інших світів був справді крутим. Деякі з них були очевидними, наприклад двері, тоді як інші було набагато важче знайти. Щоб переміститися, потрібно було натиснути на портал, а компас показував, чи можна з поточного місця потрапити до нового світу.

І ще дещо: усі зображення були створені у форматі ASCII, який я повинен був самостійно розробити та оформити. Одна з причин, чому цей проєкт зайняв так багато часу, полягає в тому, що щонайменше третину часу я витратив просто на введення ASCII-символів...

На жаль, мені так і не вдалося завершити цей проєкт. У мене було ще багато планів, але зрештою мені забракло часу.

Я багато чого навчився завдяки цьому проєкту. Робота без зображень була справжнім випробуванням, але я навчився правильно використовувати "pre" та "clamp" — знання, які й досі застосовую в багатьох проєктах. Також я навчився створювати ASCII-графіку та працювати з ASCII-компіляторами, хоча не планую активно використовувати ASCII у майбутньому.

Але найважливіше, чого я навчився, — якщо ти захоплений проєктом, потрібно регулярно приділяти йому час. У мене багато ідей і планів для проєктів та інших речей, але часто я їх не завершую, бо боюся зробити щось неправильно або не встигнути. Я зрозумів, що коли починаєш щось нове, неминуче стикаєшся з труднощами, і це цілком нормально. Хоча я від самого початку знав, що, найімовірніше, не зможу завершити цей проєкт, я все одно був задоволений тим, що мені вдалося створити.

Коротко кажучи: якщо хочеш пишатися чимось, просто почни працювати над цим і присвяти цьому необхідний час. Зрештою ти завжди зможеш згадувати про це з усмішкою.

Ось кілька цікавих фактів, планів і вражень, якими я хочу поділитися:

• Увесь світ називається "The World of Realms". Ідея полягала в тому, що всі світи існують на одній планеті, але кожен із них трохи відрізняється від інших, причому з часом ці відмінності стають надзвичайно великими. Портали переносять тебе не в інший мультивсесвіт, а на інший рівень тієї самої планети. Я пишу цей опис через сім місяців після початку роботи над портфоліо й помічаю, що ця ідея дуже нагадує фільм "The Backrooms" від Kane Parsons.

• У цих світах насправді існує система сил. Якщо уважно придивитися до компаса, можна помітити, що він має дуже складний дизайн. Насправді компас виконував роль магічного кола для системи сил. ПЕРЕВІР СВІЙ СКЕТЧБУК, КОЛИ БУДЕШ УДОМА, LUCAS!

• Під час розробки я одного разу натрапив на настільки серйозну помилку, що витратив шість годин на її виправлення. І знаєш, у чому була проблема? Я використав неправильні дужки в якомусь випадковому рядку...

• Також ми з моїм найкращим другом витратили п'ять годин на виправлення всіх граматичних помилок. Дякую, Alex.

• Спочатку я планував зробити портфоліо частиною більшого вебсайту. На ньому мав бути розділ під назвою "Crossroad-1". Звідти можна було б обрати один із трьох різних світів. Першим був будинок "I Want You for the Company", який мав вести до розділу сайту про стажування. Другий світ називався "Realm of Monsters". Я планував створити короткий анімаційний фільм про потрапляння до нього, але не просунувся далі розкадрування. Третій світ називався "The BeforeRealm" і мав вести до крижаного лабіринту.

• Цікавий факт: на першій сторінці йде сніг. Принаймні саме так я хотів, щоб люди це сприймали. Проте більшість вважала, що це попіл від багаття. Я залишив усе як є, оскільки вважаю, що краса творчих середовищ полягає саме в тому, що кожен може бачити в них щось своє.`,
      links: ['Відкрити сайт', 'GitHub', 'ASCII', 'Liminal', 'Ninjago: Monstrosity']
    }
  },

  ikea:      { 
    nl: { title: 'De IKEA-kamers', type: 'Minigames - Feest - Sociaal - Plezier', status: 'Voltooid', date: 'September 2026 -> Nu', group: 'Individueel', duration: 'Lopend', description: `
    Een website met party-minigames in IKEA-thema

    Ik heb dit project gemaakt om te oefenen met React en JS.`, 
    links: ['Live website', 'Github']},
  

    sv: { title: 'IKEA-rummen', type: 'Minispel - Fest - Socialt - Kul', status: 'Färdigt', date: 'September 2026 -> Nu', group: 'Individuellt', duration: 'Pågående', description: `
    En webbplats med partyminispel på Ikea-tema

    Jag skapade det här projektet för att öva på React och JS.`, 
    links: ['Live-webbplats', 'Github']},

    uk: {
      title: 'Кімнати IKEA',
      type: 'Мініігри – Вечірки – Соціальна взаємодія – Розваги',
      status: 'Завершено',
      date: 'Вересень 2026 → дотепер',
      group: 'Індивідуальний',
      duration: 'У процесі',
      description: `
Вебсайт із вечірковими мінііграми в стилі IKEA.

Я створив цей проєкт, щоб попрактикуватися з React та JavaScript.`,
      links: ['Відкрити сайт', 'GitHub']
    }
  },

gamblingrpg:      { 
    nl: { type: 'RPG - webpagina - Onserieusheid - Make-a-thon - Gokken', status: 'Afgerond', date: 'April 2026', group: 'Sophie: Game-ontwikkeling (Fullstack) - Thijs & Alaa: Game-ontwikkeling (Ontwerp) - Thomas: Webpagina (Backend) - Ikzelf: Webpagina (Frontend & ontwerp)', duration: '3.5 dagen', description: `
    WAARSCHUWING: Dit project is eigenlijk een grap en totaal niet serieus bedoeld! 

    Dit project is ontwikkeld tijdens een driedaagse 'make-a-thon', samen met vier klasgenoten. Het thema was "Red de wereld", maar we besloten onze eigen weg te gaan en maakten in plaats daarvan een leuke RPG. 

    We hadden van tevoren afgesproken dat het vooral om het plezier ging en niet om het winnen. Tijdens die dagen heb ik dan ook maar twee uur geslapen, meer dan twintig blikjes Red Bull gedronken en van alles gedaan dat niets met programmeren te maken had. 

    Het eindresultaat zag er grappig uit en het ontwerp was niet best, maar we hebben enorm veel plezier gehad. Het verbaasde ons dan ook niet dat we uiteindelijk als laatste eindigden in de competitie. 

    Leuk weetje (voor jou, niet voor mij): op de laatste dag werd ik ziek door het slaapgebrek en de Red Bull. Het ergste was nog dat ik diezelfde nacht op vakantie zou gaan. Ik moest dus acht uur lang in de auto zitten...

    - Het was het waard :)`, 
    links: ['Live website', 'Github']},
  

    sv: { type: 'Rollspel – webbsida – lekfullhet – Make-A-Thon – hasardspel', status: 'Färdig', date: 'April 2026', group: 'Sophie: Spelutveckling (Fullstack) - Thijs & Alaa: Spelutveckling (Design) - Thomas: Webbsida (Backend) - Jag själv: Webbsida (Frontend & design)', duration: '3,5 dagar', description: `
    VARNING: Det här projektet är i princip ett skämt och inte alls seriöst! 

    Projektet togs fram under ett tre dagar långt "make-a-thon" tillsammans med fyra av mina klasskamrater. Temat var "Rädda världen", men vi bestämde oss för att köra vårt eget race och skapade istället ett roligt rollspel. 

    Vi bestämde oss redan från början för att vi var där för att ha kul, snarare än för att vinna. Under dessa dagar sov jag därför bara två timmar, drack över 20 burkar Red Bull och ägnade mig åt en hel del annat än själva programmeringen. 

    Resultatet blev ett projekt som såg komiskt ut och var dåligt utformat, men vi hade väldigt roligt. Vi blev inte särskilt förvånade över att hamna sist i tävlingen. 

    Rolig fakta (för er, inte för mig): Jag blev sjuk sista dagen på grund av sömnbristen och all Red Bull. Det värsta var att jag skulle åka på semester natten därpå. Så jag fick sitta i en bil i åtta timmar...

    – Det var värt det :)`, 
    links: ['Live-webbplats', 'Github']},

     uk: {
      type: 'RPG – Вебсайт – Гумор – Make-a-thon – Азартні ігри',
      status: 'Завершено',
      date: 'Квітень 2026',
      group: 'Sophie: Розробка гри (Fullstack) – Thijs та Alaa: Розробка гри (Дизайн) – Thomas: Вебсайт (Backend) – Я: Вебсайт (Frontend та дизайн)',
      duration: '3,5 дні',
      description: `
УВАГА: Цей проєкт насправді є жартом і зовсім не призначений для серйозного сприйняття!

Цей проєкт був створений під час триденного «make-a-thon» разом із чотирма однокласниками. Тема була «Врятуй світ», але ми вирішили піти власним шляхом і натомість створили веселу RPG.

Ми заздалегідь домовилися, що головне — отримати задоволення, а не перемогти. Протягом цих днів я спав лише дві години, випив понад двадцять банок Red Bull і займався багатьма речами, які взагалі не мали стосунку до програмування.

Кінцевий результат виглядав кумедно, а дизайн був далеко не найкращим, але ми отримали величезне задоволення. Тому нас зовсім не здивувало, що в змаганні ми зрештою посіли останнє місце.

Цікавий факт (для тебе, а не для мене): в останній день я захворів через брак сну та Red Bull. Найгірше було те, що тієї ж ночі я мав вирушити у відпустку. Тож мені довелося провести в автомобілі вісім годин...

— Воно того варте :)`,
      links: ['Відкрити сайт', 'GitHub']
    }
  },

  index: {
    nl: {
      type: 'Applicatie - Terminal - Agenda - Productiviteit',
      status: 'Afgerond & onderhouden',
      group: 'Individueel',
      duration: '2 dagen',
      description: `
    Index is een agenda in terminalstijl die ik voor mezelf heb gemaakt. Ik merkte dat ik steeds dingen vergat (vooral verjaardagen), dus besloot ik een applicatie te ontwikkelen waarin ik mijn plannen kan noteren en kan zien wanneer ze gepland staan.

    De applicatie werkt ook op telefoons, maar is daar niet voor geoptimaliseerd. Het is het handigst om nieuwe dingen op je pc toe te voegen, maar je kunt alles prima bekijken op je telefoon.

    De applicatie bevat ook een takenlijst en een bucketlist.

    Ik heb de applicatie alleen voor mezelf gemaakt, dus de enige inloggegevens zijn die van mijzelf.`,
      links: []
    },

    sv: {
      type: 'Applikation - Terminal - Kalender - Produktivitet',
      status: 'Färdig & underhållen',
      group: 'Individuellt',
      duration: '2 dagar',
      description: `
    Index är en kalender i terminalstil som jag skapade för eget bruk. Jag märkte att jag hela tiden glömde saker (särskilt födelsedagar), så jag bestämde mig för att utveckla en applikation där jag kan skriva ner mina planer och se när de är inplanerade.

    Applikationen fungerar även på telefoner, men är inte optimerad för dem. Det är bäst att lägga till nya saker på datorn, men du kan enkelt se allt på telefonen.

    Den innehåller även en att göra-lista och en bucketlist.

    Jag har skapat applikationen enbart för eget bruk, så de enda inloggningsuppgifterna är mina egna.`,
      links: []
    },

    uk: {
      type: 'Застосунок – Термінал – Календар – Продуктивність',
      status: 'Завершено та підтримується',
      group: 'Індивідуальний',
      duration: '2 дні',
      description: `
    Index — це календар у стилі термінала, який я створив для себе. Я помітив, що постійно щось забуваю (особливо дні народження), тому вирішив розробити застосунок, у якому можу записувати свої плани й бачити, на коли їх заплановано.

    Застосунок працює й на телефонах, але не оптимізований для них. Нові записи найзручніше додавати з комп'ютера, але переглядати все можна і з телефона.

    Також у застосунку є список завдань і список бажань (bucket list).

    Я створив цей застосунок лише для себе, тому єдині дані для входу — мої власні.`,
      links: []
    }
  },
  lgdeck: {
    nl: {
      type: 'Talen leren - Flashcards - Oefentool',
      status: 'In ontwikkeling',
      group: 'Individueel',
      duration: 'Doorlopend',
      description: `
    LgDeck is een eenvoudige flashcardapplicatie die ik heb gemaakt om mezelf te helpen met het leren en oefenen van Oekraïens. In de applicatie kan de gebruiker de taal kiezen die hij of zij wil oefenen door het alfabet toe te voegen, gevolgd door woorden om met behulp van de flashcards te oefenen.

    Het ontwerp is eenvoudig en is gebaseerd op een kaartspel.`,
      links: ['Live website', 'Github']
    },

    sv: {
      type: 'Språkinlärning - Flashcards - Övningsverktyg',
      status: 'Pågående',
      group: 'Individuellt',
      duration: 'Löpande',
      description: `
    LgDeck är en enkel flashcard-applikation som jag skapade för att hjälpa mig att studera och öva på ukrainska. I applikationen kan användaren välja vilket språk hen vill öva på genom att lägga till alfabetet och sedan ord att träna på med hjälp av flashcards.

    Designen är enkel och baserad på en kortlek.`,
      links: ['Live-webbplats', 'Github']
    },

    uk: {
      type: 'Вивчення мов – Флешкартки – Інструмент для практики',
      status: 'У розробці',
      group: 'Індивідуальний',
      duration: 'У процесі',
      description: `
    LgDeck — це простий застосунок із флешкартками, який я створив, щоб допомогти собі вивчати та практикувати українську мову. У застосунку користувач може обрати мову, яку хоче практикувати: спочатку додати її алфавіт, а потім слова для тренування за допомогою флешкарток.

    Дизайн простий і натхненний колодою карт.`,
      links: ['Відкрити сайт', 'GitHub']
    }
  },

  // Add a new project later? Just add `yourNewId: { nl: { ... } }` here,
  // matching its `id` in projects.js — it isn't required, translations
  // simply won't show for it until you do.
};

/* --------------------------------------------------------------------------
   3) UI — small interface text. English is filled in (it has to live
   somewhere); add the Dutch versions. (Adding Swedish later: give each of
   these an `sv: '...'` too, next to its `nl: '...'`.)
   -------------------------------------------------------------------------- */
const I18N_UI = {
  description: {
    en: 'Description',
    nl: 'Beschrijving',
    sv: 'Beskrivning',
    uk: 'Опис'
  },
  preview: {
    en: 'Preview',
    nl: 'Voorbeeld',
    sv: 'Förhandsvisning',
    uk: 'Попередній перегляд'
  },
  noPreview: {
    en: 'no live preview',
    nl: 'geen livevoorbeeld',
    sv: 'ingen liveförhandsvisning',
    uk: 'немає попереднього перегляду'
  },
  iframeBlocked: {
    en: 'This website can’t be shown here because it blocks embedding. Please check out “Live site” to see the website.',
    nl: 'Deze website kan hier niet worden weergegeven omdat insluiten geblokkeerd is. Bekijk “Live website” om de website te zien.',
    sv: 'Den här webbplatsen kan inte visas här eftersom den blockerar inbäddning. Kolla in “Live-webbplats” för att se webbplatsen.',
    uk: 'Цей вебсайт неможливо показати тут, оскільки він блокує вбудовування. Натисни «Відкрити сайт», щоб переглянути його.'
  },
  loading: {
    en: 'loading…',
    nl: 'laden…',
    sv: 'läser in…',
    uk: 'завантаження…'
  },
  closeBook: {
    en: 'Close book',
    nl: 'Boek sluiten',
    sv: 'Stäng boken',
    uk: 'Закрити книгу'
  },
  openSite: {
    en: 'Open site',
    nl: 'Site openen',
    sv: 'Öppna webbplatsen',
    uk: 'Відкрити сайт'
  },

  typeLabel: {
    en: 'Type',
    nl: 'Type',
    sv: 'Typ',
    uk: 'Тип'
  },
  writtenInLabel: {
    en: 'Written in',
    nl: 'Gebouwd met',
    sv: 'Teknik',
    uk: 'Створено за допомогою'
  },
  statusLabel: {
    en: 'Status',
    nl: 'Status',
    sv: 'Status',
    uk: 'Статус'
  },
  dateLabel: {
    en: 'Date',
    nl: 'Datum',
    sv: 'Datum',
    uk: 'Дата'
  },
  groupLabel: {
    en: 'Group',
    nl: 'Groep',
    sv: 'Grupp',
    uk: 'Група'
  },
  durationLabel: {
    en: 'Duration',
    nl: 'Duur',
    sv: 'Varaktighet',
    uk: 'Тривалість'
  },

  languageName: {
    en: 'Toggle language 🇬🇧',
    nl: 'Taal wisselen 🇳🇱',
    sv: 'Byt språk 🇸🇪',
    uk: 'Змінити мову 🇺🇦'
  },
};