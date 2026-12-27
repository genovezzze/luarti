import type { L } from "@/lib/i18n";

/**
 * Service detail pages (/[locale]/services/[id]).
 * To add a service: add an object to `services` below; the general
 * services page and the detail page pick it up automatically.
 */
export type ServicePage = {
  id: string;
  /** package id used to preselect the contact form */
  package: string;
  title: L;
  lead: L;
  image: { src: string; alt: L; aspect: string };
  stats: { label: L; value: L }[];
  fit: { quote: L; text: L }[];
  /** The typical doubt ("why do I even need this?") with an honest answer */
  objection: { quote: L; text: L };
  includes: { title: L; text: L }[];
  cases: string[];
  steps: { title: L; time: L }[];
  prices: { name: L; price: L }[];
  priceNote: L;
  related?: { id: string; text: L };
  faq: { q: L; a: L }[];
};

const onRequest: L = { en: "On request", lv: "Pēc pieprasījuma" };
const free: L = { en: "Free", lv: "Bezmaksas" };
const firstCall = { label: { en: "First conversation", lv: "Pirmā saruna" }, value: { en: "free", lv: "bezmaksas" } };
const estimate = { label: { en: "Estimate", lv: "Tāme" }, value: { en: "after the audit", lv: "pēc audita" } };
const price = (en: string, lv: string): L => ({ en, lv });

export const services: ServicePage[] = [
  {
    id: "consult",
    package: "audit",
    title: { en: "Consultation & first audit", lv: "Konsultācija un sākotnējais audits" },
    lead: {
      en: "A free conversation about your business. You tell us how the work goes day to day, and we show where automation and AI can save time and money.",
      lv: "Bezmaksas saruna par jūsu biznesu. Jūs izstāstāt, kā ikdienā notiek darbs, un mēs parādām, kur automatizācija un AI var ietaupīt laiku un naudu.",
    },
    image: { src: "/images/home/office.jpg", alt: { en: "Conversation with a team", lv: "Saruna ar komandu" }, aspect: "3 / 2" },
    stats: [
      { label: { en: "Price", lv: "Cena" }, value: free },
      { label: { en: "Time", lv: "Ilgums" }, value: price("about 1 hour", "ap 1 stundu") },
      { label: { en: "Where", lv: "Kur" }, value: price("at your office or online", "pie jums vai tiešsaistē") },
      { label: { en: "Result", lv: "Rezultāts" }, value: price("first ideas and next step", "pirmās idejas un nākamais solis") },
    ],
    fit: [
      { quote: { en: "“We feel we waste time, but don’t know where”", lv: "“Jūtam, ka tērējam laiku, bet nezinām, kur”" }, text: { en: "We ask simple questions and find the tasks that repeat every day.", lv: "Uzdodam vienkāršus jautājumus un atrodam darbus, kas atkārtojas katru dienu." } },
      { quote: { en: "“We hear about AI, but don’t know what it can do for us”", lv: "“Dzirdam par AI, bet nezinām, ko tas var dot mums”" }, text: { en: "We explain in plain words what is possible in your field and what is not.", lv: "Vienkāršiem vārdiem izskaidrojam, kas jūsu nozarē ir iespējams un kas nav." } },
      { quote: { en: "“We want to grow, but don’t know where to start”", lv: "“Gribam augt, bet nezinām, ar ko sākt”" }, text: { en: "We name one or two places where a change gives the biggest effect.", lv: "Nosaucam vienu vai divas vietas, kur izmaiņas dos lielāko efektu." } },
    ],
    objection: { quote: { en: "“A free conversation is just a sales pitch”", lv: "“Bezmaksas saruna ir tikai pārdošana”" }, text: { en: "We first listen and ask. If we see that you don’t need anything yet, we will say so honestly.", lv: "Vispirms klausāmies un jautājam. Ja redzam, ka jums pagaidām neko nevajag, godīgi to pateiksim." } },
    includes: [
      { title: { en: "Your story", lv: "Jūsu stāsts" }, text: { en: "You tell us about your field, team and typical day.", lv: "Jūs pastāstāt par nozari, komandu un parastu darba dienu." } },
      { title: { en: "Questions", lv: "Jautājumi" }, text: { en: "We ask where time goes and what annoys the team most.", lv: "Jautājam, kur aiziet laiks un kas komandu kaitina visvairāk." } },
      { title: { en: "First ideas", lv: "Pirmās idejas" }, text: { en: "What could be automated and what AI could take over.", lv: "Ko varētu automatizēt un ko varētu uzticēt AI." } },
      { title: { en: "Next step", lv: "Nākamais solis" }, text: { en: "If it makes sense, we suggest a deep audit.", lv: "Ja tam ir jēga, piedāvājam padziļinātu auditu." } },
    ],
    cases: [],
    steps: [
      { title: { en: "You leave a request", lv: "Jūs atstājat pieteikumu" }, time: price("2 minutes", "2 minūtes") },
      { title: { en: "We agree on a time", lv: "Vienojamies par laiku" }, time: price("1-2 working days", "1-2 darba dienas") },
      { title: { en: "Conversation", lv: "Saruna" }, time: price("about 1 hour", "ap 1 stundu") },
      { title: { en: "Short summary", lv: "Īss kopsavilkums" }, time: price("after the meeting", "pēc tikšanās") },
    ],
    prices: [{ name: { en: "Consultation and first audit", lv: "Konsultācija un sākotnējais audits" }, price: free }],
    priceNote: { en: "No obligations. You decide whether to continue.", lv: "Bez saistībām. Jūs izlemjat, vai turpināt." },
    related: { id: "audit", text: { en: "Want us to go deeper?", lv: "Gribat, lai ieskatāmies dziļāk?" } },
    faq: [
      { q: { en: "Do we need to prepare anything?", lv: "Vai kaut kas jāsagatavo?" }, a: { en: "No. It is enough to tell us how your work goes.", lv: "Nē. Pietiek izstāstīt, kā notiek jūsu darbs." } },
      { q: { en: "Who comes to the meeting?", lv: "Kurš atnāk uz tikšanos?" }, a: { en: "Both founders: one understands the business side, the other the technical side.", lv: "Abi dibinātāji: viens pārzina biznesa pusi, otrs tehnisko." } },
    ],
  },
  {
    id: "audit",
    package: "audit",
    title: { en: "Deep process audit", lv: "Padziļināts procesu audits" },
    lead: {
      en: "We spend a day with you and go through your work from A to Z. You get a report: what to automate, which tool to build and what it will save.",
      lv: "Vienu dienu pavadām kopā ar jums un izejam visu darbu no A līdz Z. Jūs saņemat atskaiti: ko automatizēt, kādu rīku izveidot un ko tas ietaupīs.",
    },
    image: { src: "/images/home/process-screen.jpg", alt: { en: "Process review", lv: "Procesu izpēte" }, aspect: "3 / 2" },
    stats: [
      { label: { en: "Price", lv: "Cena" }, value: onRequest },
      { label: { en: "Time", lv: "Termiņš" }, value: price("1-2 weeks", "1-2 nedēļas") },
      { label: { en: "At your office", lv: "Pie jums" }, value: price("1 day", "1 diena") },
      { label: { en: "Result", lv: "Rezultāts" }, value: price("written report", "rakstiska atskaite") },
    ],
    fit: [
      { quote: { en: "“Every employee does it their own way”", lv: "“Katrs darbinieks to dara savādāk”" }, text: { en: "We write down how the work really goes and where it gets stuck.", lv: "Pierakstām, kā darbs notiek patiesībā un kur tas iestrēgst." } },
      { quote: { en: "“We work in several systems at once”", lv: "“Strādājam vairākās sistēmās vienlaikus”" }, text: { en: "We see where data is copied by hand and how systems can be connected.", lv: "Redzam, kur dati tiek kopēti ar rokām un kā sistēmas var savienot." } },
      { quote: { en: "“We need numbers before we invest”", lv: "“Pirms ieguldām, vajag skaitļus”" }, text: { en: "For each proposal we estimate the hours saved and the cost.", lv: "Katram priekšlikumam novērtējam ietaupītās stundas un izmaksas." } },
      { quote: { en: "“Ready-made tools don’t fit us”", lv: "“Gatavie rīki mums neder”" }, text: { en: "We look for a solution for your process, not a process for a tool.", lv: "Meklējam risinājumu jūsu procesam, nevis procesu rīkam." } },
    ],
    objection: { quote: { en: "“We know our business better than anyone”", lv: "“Savu biznesu pazīstam vislabāk”" }, text: { en: "Yes, that is why we spend a day with you and ask. A look from outside sees routine that the team stopped noticing long ago.", lv: "Jā, tāpēc mēs pavadām dienu kopā ar jums un jautājam. Skats no malas ierauga rutīnu, ko komanda sen vairs nepamana." } },
    includes: [
      { title: { en: "Day with the team", lv: "Diena ar komandu" }, text: { en: "We go through the work step by step and ask detailed questions.", lv: "Izejam darbu soli pa solim un uzdodam sīkus jautājumus." } },
      { title: { en: "Process map", lv: "Procesu karte" }, text: { en: "Who does what, in which system and how long it takes.", lv: "Kurš ko dara, kurā sistēmā un cik ilgi tas aizņem." } },
      { title: { en: "Where time goes", lv: "Kur aiziet laiks" }, text: { en: "The tasks that repeat and take the most hours.", lv: "Darbi, kas atkārtojas un aizņem visvairāk stundu." } },
      { title: { en: "Proposals", lv: "Priekšlikumi" }, text: { en: "What to automate, which tool to build, what AI can do.", lv: "Ko automatizēt, kādu rīku izveidot, ko var AI." } },
      { title: { en: "Estimate", lv: "Novērtējums" }, text: { en: "Hours saved, cost and payback for each idea.", lv: "Ietaupītās stundas, izmaksas un atmaksāšanās katrai idejai." } },
      { title: { en: "Plan", lv: "Plāns" }, text: { en: "What to do first and what can wait.", lv: "Ko darīt vispirms un kas var pagaidīt." } },
    ],
    cases: ["shadowy"],
    steps: [
      { title: { en: "Free conversation", lv: "Bezmaksas saruna" }, time: price("about 1 hour", "ap 1 stundu") },
      { title: { en: "A day at your office", lv: "Diena pie jums" }, time: price("1 day", "1 diena") },
      { title: { en: "Analysis", lv: "Analīze" }, time: price("3-5 days", "3-5 dienas") },
      { title: { en: "Report and discussion", lv: "Atskaite un pārrunas" }, time: price("1 meeting", "1 tikšanās") },
    ],
    prices: [
      { name: { en: "Audit of one department or process", lv: "Vienas nodaļas vai procesa audits" }, price: onRequest },
      { name: { en: "Audit of the whole company", lv: "Visa uzņēmuma audits" }, price: onRequest },
    ],
    priceNote: { en: "The price depends on the size of the team and the number of processes. Excl. VAT.", lv: "Cena atkarīga no komandas lieluma un procesu skaita. Bez PVN." },
    related: { id: "automation", text: { en: "Already know what to automate?", lv: "Jau zināt, ko automatizēt?" } },
    faq: [
      { q: { en: "Do we have to order the work from you after the audit?", lv: "Vai pēc audita darbs jāpasūta pie jums?" }, a: { en: "No. The report is yours, and you can use it with anyone.", lv: "Nē. Atskaite ir jūsu, un to varat izmantot ar jebkuru." } },
      { q: { en: "Will the audit disturb the team?", lv: "Vai audits traucēs komandai?" }, a: { en: "Very little. We watch and ask while people do their normal work.", lv: "Ļoti maz. Mēs vērojam un jautājam, kamēr cilvēki dara savu parasto darbu." } },
      { q: { en: "What about confidential data?", lv: "Kā ar konfidenciāliem datiem?" }, a: { en: "We sign a confidentiality agreement before the audit.", lv: "Pirms audita parakstām konfidencialitātes līgumu." } },
    ],
  },
  {
    id: "automation",
    package: "automation",
    title: { en: "Simple & complex automations", lv: "Vienkāršas un sarežģītas automatizācijas" },
    lead: {
      en: "Invoices, documents, data entry and reports happen by themselves. From one small automation to a chain of steps across several programs.",
      lv: "Rēķini, dokumenti, datu ievade un pārskati notiek paši. No vienas nelielas automatizācijas līdz soļu ķēdei vairākās programmās.",
    },
    image: { src: "/images/home/automation-docs.jpg", alt: { en: "Working with documents", lv: "Darbs ar dokumentiem" }, aspect: "3 / 2" },
    stats: [
      { label: { en: "Price", lv: "Cena" }, value: price("from €499", "no €499") },
      { label: { en: "Time", lv: "Termiņš" }, value: price("1-4 weeks", "1-4 nedēļas") },
      firstCall,
      { label: { en: "Example", lv: "Piemērs" }, value: price("3 h → 5 min", "3 h → 5 min") },
    ],
    fit: [
      { quote: { en: "“We retype invoices into the system”", lv: "“Pārrakstām rēķinus sistēmā”" }, text: { en: "Data is read from PDFs, scans and emails automatically.", lv: "Dati tiek nolasīti no PDF, skeniem un e-pastiem automātiski." } },
      { quote: { en: "“The monthly report takes a whole day”", lv: "“Mēneša pārskats aizņem visu dienu”" }, text: { en: "The report is built and sent on schedule. In our own case, 3 hours became 5 minutes.", lv: "Pārskats tiek sagatavots un nosūtīts pēc grafika. Mūsu pašu gadījumā 3 stundas kļuva par 5 minūtēm." } },
      { quote: { en: "“Contracts are made by hand every time”", lv: "“Līgumus katru reizi taisām ar rokām”" }, text: { en: "Templates fill themselves from your data.", lv: "Veidnes aizpildās pašas no jūsu datiem." } },
      { quote: { en: "“Mistakes appear when copying”", lv: "“Kopējot rodas kļūdas”" }, text: { en: "Checks catch errors and notify a person.", lv: "Pārbaudes atrod kļūdas un paziņo cilvēkam." } },
    ],
    objection: { quote: { en: "“It only takes a couple of hours a week”", lv: "“Tas aizņem tikai pāris stundas nedēļā”" }, text: { en: "A couple of hours a week is about 100 hours a year, plus the mistakes. Automating one process usually pays off quickly.", lv: "Pāris stundas nedēļā ir ap 100 stundu gadā, plus kļūdas. Viena procesa automatizācija parasti atmaksājas ātri." } },
    includes: [
      { title: { en: "Process review", lv: "Procesa apskate" }, text: { en: "We find the steps that take the most time.", lv: "Atrodam soļus, kas aizņem visvairāk laika." } },
      { title: { en: "Reading", lv: "Nolasīšana" }, text: { en: "PDFs, scans and emails turned into data.", lv: "PDF, skeni un e-pasti pārvērsti datos." } },
      { title: { en: "Templates", lv: "Veidnes" }, text: { en: "Contracts and documents filled automatically.", lv: "Līgumi un dokumenti aizpildās automātiski." } },
      { title: { en: "Checks", lv: "Pārbaudes" }, text: { en: "Rules that catch mistakes before they spread.", lv: "Noteikumi, kas atrod kļūdas, pirms tās izplatās." } },
      { title: { en: "Sending", lv: "Nosūtīšana" }, text: { en: "To email, your program or a shared folder.", lv: "Uz e-pastu, jūsu programmu vai kopīgu mapi." } },
      { title: { en: "Adjustments", lv: "Pielāgošana" }, text: { en: "Need one more step? We add it.", lv: "Vajag vēl vienu soli? Pieliekam klāt." } },
    ],
    cases: ["shadowy"],
    steps: [
      { title: { en: "Conversation and examples", lv: "Saruna un piemēri" }, time: price("1-3 days", "1-3 dienas") },
      { title: { en: "Fixed price", lv: "Fiksēta cena" }, time: price("before the start", "pirms sākuma") },
      { title: { en: "Building the automation", lv: "Automatizācijas izveide" }, time: price("1-3 weeks", "1-3 nedēļas") },
      { title: { en: "Testing on real documents", lv: "Testi ar reāliem dokumentiem" }, time: price("2-3 days", "2-3 dienas") },
    ],
    prices: [
      { name: { en: "One simple automation", lv: "Viena vienkārša automatizācija" }, price: price("from €499", "no €499") },
      { name: { en: "Chain of steps across several programs", lv: "Soļu ķēde vairākās programmās" }, price: onRequest },
    ],
    priceNote: { en: "The price depends on the documents and the systems they go to. Excl. VAT.", lv: "Cena atkarīga no dokumentiem un sistēmām, uz kurām tie nonāk. Bez PVN." },
    related: { id: "agents", text: { en: "Need AI to understand the content?", lv: "Vajag, lai AI saprot saturu?" } },
    faq: [
      { q: { en: "Will it work with our accounting software?", lv: "Vai tas strādās ar mūsu grāmatvedības programmu?" }, a: { en: "Usually yes, through import files, email or an API. We check this in the first conversation.", lv: "Parasti jā, caur importa failiem, e-pastu vai API. To pārbaudām pirmajā sarunā." } },
      { q: { en: "What if a document is unusual?", lv: "Ko, ja dokuments ir neparasts?" }, a: { en: "It goes to a person for review instead of being processed blindly.", lv: "Tas nonāk pie cilvēka pārbaudei, nevis tiek apstrādāts akli." } },
    ],
  },
  {
    id: "agents",
    package: "automation",
    title: { en: "AI assistants & chatbots", lv: "AI asistenti un čatboti" },
    lead: {
      en: "A chatbot for your clients or a personal AI assistant for your team. It works from your information, and a person always checks the important things.",
      lv: "Čatbots jūsu klientiem vai individuāls AI asistents jūsu komandai. Tas strādā ar jūsu informāciju, un svarīgo vienmēr pārbauda cilvēks.",
    },
    image: { src: "/cases/shadowy/employee-view.webp", alt: { en: "AI-assisted entry in Shadowy", lv: "AI atbalstīta ievade Shadowy" }, aspect: "1600 / 900" },
    stats: [
      { label: { en: "Price", lv: "Cena" }, value: price("from €499", "no €499") },
      { label: { en: "Time", lv: "Termiņš" }, value: price("1-3 weeks", "1-3 nedēļas") },
      firstCall,
      estimate,
    ],
    fit: [
      { quote: { en: "“We answer the same questions all day”", lv: "“Visu dienu atbildam uz vieniem jautājumiem”" }, text: { en: "The chatbot answers from your information and passes hard cases to a person.", lv: "Čatbots atbild no jūsu informācijas un sarežģītos gadījumus nodod cilvēkam." } },
      { quote: { en: "“Entering work data takes too long”", lv: "“Datu ievade aizņem pārāk ilgi”" }, text: { en: "Say or type it, and AI prepares a structured entry, as in Shadowy.", lv: "Pasakiet vai uzrakstiet, un AI sagatavo strukturētu ierakstu, kā Shadowy." } },
      { quote: { en: "“We’re afraid AI will make mistakes”", lv: "“Baidāmies, ka AI kļūdīsies”" }, text: { en: "Nothing important happens without human approval.", lv: "Nekas svarīgs nenotiek bez cilvēka apstiprinājuma." } },
      { quote: { en: "“Our rules are specific”", lv: "“Mums ir savi noteikumi”" }, text: { en: "The assistant is set up for your documents, terms and tone.", lv: "Asistents tiek iestatīts jūsu dokumentiem, terminiem un tonim." } },
    ],
    objection: { quote: { en: "“We don’t need AI”", lv: "“AI mums nav vajadzīgs”" }, text: { en: "Maybe you really don’t. In the first conversation we will honestly say whether it will save you time.", lv: "Varbūt tiešām nē. Pirmajā sarunā godīgi pateiksim, vai tas jums ietaupīs laiku." } },
    includes: [
      { title: { en: "Finding the task", lv: "Uzdevuma atrašana" }, text: { en: "Where AI saves time and where it doesn’t.", lv: "Kur AI ietaupa laiku un kur ne." } },
      { title: { en: "Your knowledge", lv: "Jūsu zināšanas" }, text: { en: "The assistant works from your documents and rules.", lv: "Asistents strādā ar jūsu dokumentiem un noteikumiem." } },
      { title: { en: "Where it works", lv: "Kur tas strādā" }, text: { en: "Chat on the site, email, messengers or inside your system.", lv: "Čats vietnē, e-pasts, čati vai jūsu sistēmā." } },
      { title: { en: "Human approval", lv: "Cilvēka apstiprinājums" }, text: { en: "A person confirms before anything is saved or sent.", lv: "Cilvēks apstiprina, pirms kaut kas tiek saglabāts vai nosūtīts." } },
      { title: { en: "Logs", lv: "Žurnāls" }, text: { en: "Every action is recorded and can be checked.", lv: "Katra darbība tiek ierakstīta un ir pārbaudāma." } },
      { title: { en: "Improvements", lv: "Uzlabojumi" }, text: { en: "We tune answers based on real conversations.", lv: "Pielāgojam atbildes pēc reālām sarunām." } },
    ],
    cases: ["shadowy"],
    steps: [
      { title: { en: "Conversation and task choice", lv: "Saruna un uzdevuma izvēle" }, time: price("1-2 days", "1-2 dienas") },
      { title: { en: "Knowledge and rules", lv: "Zināšanas un noteikumi" }, time: price("2-4 days", "2-4 dienas") },
      { title: { en: "Building the assistant", lv: "Asistenta izveide" }, time: price("1-2 weeks", "1-2 nedēļas") },
      { title: { en: "Test with your team", lv: "Tests ar jūsu komandu" }, time: price("2-3 days", "2-3 dienas") },
    ],
    prices: [
      { name: { en: "Chatbot or assistant for one task", lv: "Čatbots vai asistents vienam uzdevumam" }, price: price("from €499", "no €499") },
      { name: { en: "Assistant inside your system with approvals", lv: "Asistents jūsu sistēmā ar apstiprināšanu" }, price: onRequest },
    ],
    priceNote: { en: "AI service usage (tokens) is paid separately at cost. Excl. VAT.", lv: "AI servisa lietošana (tokeni) tiek apmaksāta atsevišķi pēc pašizmaksas. Bez PVN." },
    related: { id: "automation", text: { en: "Mostly about documents?", lv: "Galvenokārt par dokumentiem?" } },
    faq: [
      { q: { en: "Is our data safe?", lv: "Vai mūsu dati ir drošībā?" }, a: { en: "The assistant sees only what it needs for the task, and every action is logged.", lv: "Asistents redz tikai to, kas vajadzīgs uzdevumam, un katra darbība tiek ierakstīta." } },
      { q: { en: "What if the AI doesn’t know the answer?", lv: "Ko, ja AI nezina atbildi?" }, a: { en: "It says so and passes the question to a person.", lv: "Tas to pasaka un nodod jautājumu cilvēkam." } },
    ],
  },
  {
    id: "integrations",
    package: "software",
    title: { en: "System integrations", lv: "Sistēmu integrācijas" },
    lead: {
      en: "Your programs start talking to each other. Data entered once appears everywhere it is needed, without copying by hand.",
      lv: "Jūsu programmas sāk sarunāties savā starpā. Vienreiz ievadīti dati parādās visur, kur tie vajadzīgi, bez kopēšanas ar rokām.",
    },
    image: { src: "/cases/shadowy/dashboard-wide.png", alt: { en: "Dashboard example", lv: "Paneļa piemērs" }, aspect: "1916 / 821" },
    stats: [
      { label: { en: "Price", lv: "Cena" }, value: onRequest },
      { label: { en: "Time", lv: "Termiņš" }, value: price("1-4 weeks", "1-4 nedēļas") },
      firstCall,
      estimate,
    ],
    fit: [
      { quote: { en: "“We work in several systems at once”", lv: "“Strādājam vairākās sistēmās vienlaikus”" }, text: { en: "We connect them, so each piece of data lives in one place.", lv: "Savienojam tās, lai katrs ieraksts glabātos vienā vietā." } },
      { quote: { en: "“The same client is entered three times”", lv: "“Vienu klientu ievadām trīs reizes”" }, text: { en: "Entered once, it appears in the CRM, accounting and reports.", lv: "Ievadīts vienreiz, tas parādās CRM, grāmatvedībā un pārskatos." } },
      { quote: { en: "“Numbers in different programs don’t match”", lv: "“Skaitļi dažādās programmās nesakrīt”" }, text: { en: "Synchronisation and checks keep the data the same everywhere.", lv: "Sinhronizācija un pārbaudes uztur vienādus datus visur." } },
    ],
    objection: { quote: { en: "“Our programs can’t be connected”", lv: "“Mūsu programmas nevar savienot”" }, text: { en: "Most can, through an API, import files or email. If there really is no way, we will say so in the first conversation.", lv: "Lielāko daļu var, caur API, importa failiem vai e-pastu. Ja tiešām nav iespējams, to pateiksim pirmajā sarunā." } },
    includes: [
      { title: { en: "Systems map", lv: "Sistēmu karte" }, text: { en: "Which data lives where and where it should go.", lv: "Kuri dati kur dzīvo un kur tiem jānonāk." } },
      { title: { en: "API connections", lv: "API savienojumi" }, text: { en: "Direct links between your programs.", lv: "Tieši savienojumi starp jūsu programmām." } },
      { title: { en: "Synchronisation", lv: "Sinhronizācija" }, text: { en: "Data updates on schedule or in real time.", lv: "Dati atjaunojas pēc grafika vai reāllaikā." } },
      { title: { en: "Error notifications", lv: "Paziņojumi par kļūdām" }, text: { en: "If something fails, a person knows right away.", lv: "Ja kaut kas neizdodas, cilvēks to uzzina uzreiz." } },
    ],
    cases: [],
    steps: [
      { title: { en: "Conversation and systems review", lv: "Saruna un sistēmu apskate" }, time: price("2-3 days", "2-3 dienas") },
      { title: { en: "Fixed price", lv: "Fiksēta cena" }, time: price("before the start", "pirms sākuma") },
      { title: { en: "Building the connections", lv: "Savienojumu izveide" }, time: price("1-3 weeks", "1-3 nedēļas") },
      { title: { en: "Testing and launch", lv: "Testi un palaišana" }, time: price("2-3 days", "2-3 dienas") },
    ],
    prices: [
      { name: { en: "Connection between two systems", lv: "Savienojums starp divām sistēmām" }, price: onRequest },
      { name: { en: "Several systems and data checks", lv: "Vairākas sistēmas un datu pārbaudes" }, price: onRequest },
    ],
    priceNote: { en: "The price depends on the systems and how open they are. Excl. VAT.", lv: "Cena atkarīga no sistēmām un tā, cik tās ir atvērtas. Bez PVN." },
    related: { id: "platform", text: { en: "Need one system instead of many?", lv: "Vajag vienu sistēmu daudzu vietā?" } },
    faq: [
      { q: { en: "Do we have to change our programs?", lv: "Vai jāmaina mūsu programmas?" }, a: { en: "No. We connect what you already use.", lv: "Nē. Savienojam to, ko jūs jau izmantojat." } },
      { q: { en: "What happens if one system changes?", lv: "Kas notiek, ja kāda sistēma mainās?" }, a: { en: "With monthly support we watch the connections and fix them.", lv: "Ar ikmēneša uzturēšanu mēs uzraugām savienojumus un tos salabojam." } },
    ],
  },
  {
    id: "platform",
    package: "software",
    title: { en: "Custom software", lv: "Programmatūras izstrāde" },
    lead: {
      en: "Your own system for the team: platform, CRM or client account. Built around how you work, not the other way round.",
      lv: "Jūsu pašu sistēma komandai: platforma, CRM vai klienta kabinets. Veidota ap to, kā jūs strādājat, nevis otrādi.",
    },
    image: { src: "/cases/shadowy/beige-laptop.webp", alt: { en: "Shadowy platform", lv: "Shadowy platforma" }, aspect: "1615 / 891" },
    stats: [
      { label: { en: "Price", lv: "Cena" }, value: onRequest },
      { label: { en: "Time", lv: "Termiņš" }, value: price("4-8 weeks", "4-8 nedēļas") },
      firstCall,
      estimate,
    ],
    fit: [
      { quote: { en: "“Work lives in spreadsheets and chats”", lv: "“Darbs dzīvo tabulās un čatos”" }, text: { en: "We move it into one system where everyone sees the same data.", lv: "Pārnesam to vienā sistēmā, kur visi redz vienus datus." } },
      { quote: { en: "“Ready-made tools don’t fit our process”", lv: "“Gatavie rīki neder mūsu procesam”" }, text: { en: "We build exactly the screens and steps your team needs.", lv: "Uzbūvējam tieši tos ekrānus un soļus, kas vajadzīgi jūsu komandai." } },
      { quote: { en: "“We don’t see what each client costs”", lv: "“Neredzam, cik izmaksā katrs klients”" }, text: { en: "Reports by client, employee and type of work, like in Shadowy.", lv: "Pārskati pa klientiem, darbiniekiem un darba veidiem, kā Shadowy." } },
      { quote: { en: "“Everything depends on one person”", lv: "“Viss turas uz viena cilvēka”" }, text: { en: "The process is written into the system, not into someone’s head.", lv: "Process ir ierakstīts sistēmā, nevis kāda galvā." } },
    ],
    objection: { quote: { en: "“Excel is enough for us”", lv: "“Mums pietiek ar Excel”" }, text: { en: "While the team is small, yes. When there are more people and clients, spreadsheets start losing time and data. We will honestly tell you if it is too early.", lv: "Kamēr komanda ir maza, jā. Kad cilvēku un klientu kļūst vairāk, tabulas sāk zaudēt laiku un datus. Godīgi pateiksim, ja vēl ir par agru." } },
    includes: [
      { title: { en: "Planning", lv: "Plānošana" }, text: { en: "We map the process and agree what goes into the first version.", lv: "Izkartējam procesu un vienojamies, kas būs pirmajā versijā." } },
      { title: { en: "Design", lv: "Dizains" }, text: { en: "Clear screens for every role: employee, manager, owner.", lv: "Skaidri ekrāni katrai lomai: darbiniekam, vadītājam, īpašniekam." } },
      { title: { en: "Roles and access", lv: "Lomas un piekļuves" }, text: { en: "Everyone sees only what they need.", lv: "Katrs redz tikai to, kas viņam vajadzīgs." } },
      { title: { en: "Reports", lv: "Pārskati" }, text: { en: "Dashboards and export to Excel or PDF.", lv: "Paneļi un eksports uz Excel vai PDF." } },
      { title: { en: "AI where it helps", lv: "AI, kur tas palīdz" }, text: { en: "AI drafts entries, a person approves.", lv: "AI sagatavo ierakstus, cilvēks apstiprina." } },
      { title: { en: "Launch", lv: "Palaišana" }, text: { en: "Server, domain, data import and team onboarding.", lv: "Serveris, domēns, datu imports un komandas apmācība." } },
    ],
    cases: ["shadowy"],
    steps: [
      { title: { en: "Audit and process review", lv: "Audits un procesa apskate" }, time: price("1 week", "1 nedēļa") },
      { title: { en: "Screens and prototype", lv: "Ekrāni un prototips" }, time: price("1-2 weeks", "1-2 nedēļas") },
      { title: { en: "Development", lv: "Izstrāde" }, time: price("3-5 weeks", "3-5 nedēļas") },
      { title: { en: "Launch and onboarding", lv: "Palaišana un apmācība" }, time: price("1 week", "1 nedēļa") },
    ],
    prices: [
      { name: { en: "System for one process", lv: "Sistēma vienam procesam" }, price: onRequest },
      { name: { en: "Platform or CRM with roles and reports", lv: "Platforma vai CRM ar lomām un pārskatiem" }, price: onRequest },
      { name: { en: "Platform with integrations and AI", lv: "Platforma ar integrācijām un AI" }, price: onRequest },
    ],
    priceNote: { en: "The price depends on the number of screens, roles and connected services. Excl. VAT.", lv: "Cena atkarīga no ekrānu, lomu un savienoto servisu skaita. Bez PVN." },
    related: { id: "support", text: { en: "Who looks after it after launch?", lv: "Kurš par to rūpējas pēc palaišanas?" } },
    faq: [
      { q: { en: "Who owns the code?", lv: "Kam pieder kods?" }, a: { en: "You do. The code and data stay with you.", lv: "Jums. Kods un dati paliek pie jums." } },
      { q: { en: "Can we start small?", lv: "Vai var sākt ar mazu?" }, a: { en: "Yes. We start with one main process and add the rest step by step.", lv: "Jā. Sākam ar vienu galveno procesu un pārējo pievienojam pa solim." } },
      { q: { en: "Where is the data stored?", lv: "Kur glabājas dati?" }, a: { en: "On servers in the EU.", lv: "Serveros ES." } },
    ],
  },
  {
    id: "support",
    package: "support",
    title: { en: "Monthly support", lv: "Ikmēneša tehniskā uzturēšana" },
    lead: {
      en: "We keep your automations and systems running: we watch, fix, update and improve them every month. You don’t need your own IT person for this.",
      lv: "Uzturam jūsu automatizācijas un sistēmas darbā: katru mēnesi uzraugām, labojam, atjaunojam un uzlabojam. Savs IT cilvēks tam nav vajadzīgs.",
    },
    image: { src: "/images/home/warehouse.jpg", alt: { en: "Systems at work", lv: "Sistēmas darbā" }, aspect: "3 / 2" },
    stats: [
      { label: { en: "Price", lv: "Cena" }, value: onRequest },
      { label: { en: "Payment", lv: "Maksājums" }, value: price("monthly", "reizi mēnesī") },
      { label: { en: "Includes", lv: "Iekļauts" }, value: price("hosting, fixes, improvements", "hostings, labojumi, uzlabojumi") },
      { label: { en: "Contract", lv: "Līgums" }, value: price("can be stopped any month", "var pārtraukt jebkurā mēnesī") },
    ],
    fit: [
      { quote: { en: "“We have no IT person”", lv: "“Mums nav IT cilvēka”" }, text: { en: "We are your technical team for the systems we built.", lv: "Mēs esam jūsu tehniskā komanda sistēmām, ko izveidojām." } },
      { quote: { en: "“What if something breaks?”", lv: "“Ko darīt, ja kaut kas salūzt?”" }, text: { en: "We get the notification first and fix it, often before you notice.", lv: "Mēs pirmie saņemam paziņojumu un salabojam, bieži pirms jūs to pamanāt." } },
      { quote: { en: "“The business changes all the time”", lv: "“Bizness visu laiku mainās”" }, text: { en: "Each month we add small changes so the system keeps up.", lv: "Katru mēnesi pieliekam nelielas izmaiņas, lai sistēma turētu līdzi." } },
    ],
    objection: { quote: { en: "“Why pay every month if it already works?”", lv: "“Kāpēc maksāt katru mēnesi, ja viss jau strādā?”" }, text: { en: "Programs update, AI services change, your process grows. Support keeps the system working and useful, not just running.", lv: "Programmas atjaunojas, AI servisi mainās, jūsu process aug. Uzturēšana nodrošina, ka sistēma strādā un ir noderīga, nevis tikai ieslēgta." } },
    includes: [
      { title: { en: "Hosting", lv: "Hostings" }, text: { en: "Servers, database and backups.", lv: "Serveri, datubāze un rezerves kopijas." } },
      { title: { en: "Monitoring", lv: "Uzraudzība" }, text: { en: "We see errors and fix them quickly.", lv: "Redzam kļūdas un ātri tās labojam." } },
      { title: { en: "Updates", lv: "Atjauninājumi" }, text: { en: "Security and new versions of the tools.", lv: "Drošība un rīku jaunās versijas." } },
      { title: { en: "Small changes", lv: "Nelielas izmaiņas" }, text: { en: "New fields, steps and reports when you need them.", lv: "Jauni lauki, soļi un pārskati, kad tie vajadzīgi." } },
      { title: { en: "Monthly overview", lv: "Mēneša pārskats" }, text: { en: "What was done and what we suggest next.", lv: "Kas izdarīts un ko iesakām tālāk." } },
      { title: { en: "Team training", lv: "Komandas apmācība" }, text: { en: "We show new employees how to use the system.", lv: "Parādām jaunajiem darbiniekiem, kā lietot sistēmu." } },
    ],
    cases: [],
    steps: [
      { title: { en: "We agree on the scope", lv: "Vienojamies par apjomu" }, time: price("1 conversation", "1 saruna") },
      { title: { en: "Monitoring and fixes", lv: "Uzraudzība un labojumi" }, time: price("every day", "katru dienu") },
      { title: { en: "Improvements", lv: "Uzlabojumi" }, time: price("every month", "katru mēnesi") },
      { title: { en: "Monthly overview", lv: "Mēneša pārskats" }, time: price("end of month", "mēneša beigās") },
    ],
    prices: [
      { name: { en: "Support for one automation", lv: "Vienas automatizācijas uzturēšana" }, price: onRequest },
      { name: { en: "Support for a platform with integrations", lv: "Platformas ar integrācijām uzturēšana" }, price: onRequest },
    ],
    priceNote: { en: "A fixed monthly fee. The price depends on the systems and how many changes you need. Excl. VAT.", lv: "Fiksēta ikmēneša maksa. Cena atkarīga no sistēmām un tā, cik izmaiņu vajag. Bez PVN." },
    related: { id: "automation", text: { en: "Nothing to support yet?", lv: "Vēl nav, ko uzturēt?" } },
    faq: [
      { q: { en: "Can you support a system someone else built?", lv: "Vai varat uzturēt citu veidotu sistēmu?" }, a: { en: "Often yes. We look at it first and say honestly.", lv: "Bieži jā. Vispirms to apskatām un godīgi pasakām." } },
      { q: { en: "How fast do you react?", lv: "Cik ātri reaģējat?" }, a: { en: "Critical errors on the same working day.", lv: "Uz kritiskām kļūdām tajā pašā darba dienā." } },
    ],
  },
  {
    id: "products",
    package: "software",
    title: { en: "Our products by subscription", lv: "Mūsu produkti abonementā" },
    lead: {
      en: "Ready tools we built ourselves, set up for your company. The first one is Shadowy: it shows how much each client really costs and which work repeats.",
      lv: "Gatavi rīki, ko izveidojām paši, iestatīti jūsu uzņēmumam. Pirmais ir Shadowy: tas parāda, cik patiesībā izmaksā katrs klients un kurš darbs atkārtojas.",
    },
    image: { src: "/cases/shadowy/orange-laptop.webp", alt: { en: "Shadowy platform", lv: "Shadowy platforma" }, aspect: "1605 / 907" },
    stats: [
      { label: { en: "Price", lv: "Cena" }, value: onRequest },
      { label: { en: "Payment", lv: "Maksājums" }, value: price("monthly", "reizi mēnesī") },
      { label: { en: "Start", lv: "Sākums" }, value: price("1-2 weeks", "1-2 nedēļas") },
      { label: { en: "Pilot", lv: "Pilotprojekts" }, value: price("2115 entries in 4 months", "2115 ieraksti 4 mēnešos") },
    ],
    fit: [
      { quote: { en: "“We don’t know how much time each client takes”", lv: "“Nezinām, cik laika aizņem katrs klients”" }, text: { en: "The team logs work in seconds, and you see hours and cost per client.", lv: "Komanda pieraksta darbu sekundēs, un jūs redzat stundas un izmaksas katram klientam." } },
      { quote: { en: "“Some clients pay too little”", lv: "“Daži klienti maksā par maz”" }, text: { en: "With numbers it is easy to explain why the price should change.", lv: "Ar skaitļiem ir viegli izskaidrot, kāpēc cenai jāmainās." } },
      { quote: { en: "“We don’t know what to automate first”", lv: "“Nezinām, ko automatizēt vispirms”" }, text: { en: "The entries show which work repeats every month.", lv: "Ieraksti parāda, kurš darbs atkārtojas katru mēnesi." } },
    ],
    objection: { quote: { en: "“Isn’t this the same as other ready-made tools?”", lv: "“Vai tas nav tas pats, kas citi gatavie rīki?”" }, text: { en: "The base is the same, but we adjust it for you. If something is missing, we add it instead of telling you to adapt.", lv: "Pamats ir viens, bet mēs to pielāgojam jums. Ja kaut kā trūkst, mēs to pieliekam, nevis sakām jums pielāgoties." } },
    includes: [
      { title: { en: "Setup", lv: "Iestatīšana" }, text: { en: "Clients, work types and team set up for you.", lv: "Klienti, darba veidi un komanda iestatīti jums." } },
      { title: { en: "AI entries", lv: "AI ieraksti" }, text: { en: "Say or type what you did, AI prepares the entry.", lv: "Pasakiet vai uzrakstiet, ko izdarījāt, AI sagatavo ierakstu." } },
      { title: { en: "Reports", lv: "Pārskati" }, text: { en: "Hours and cost by client, employee and type of work.", lv: "Stundas un izmaksas pa klientiem, darbiniekiem un darba veidiem." } },
      { title: { en: "Your changes", lv: "Jūsu izmaiņas" }, text: { en: "Missing something? We add it.", lv: "Kaut kā trūkst? Pieliekam klāt." } },
    ],
    cases: ["shadowy"],
    steps: [
      { title: { en: "Demo", lv: "Demonstrācija" }, time: price("30 minutes", "30 minūtes") },
      { title: { en: "Setup for your team", lv: "Iestatīšana jūsu komandai" }, time: price("1 week", "1 nedēļa") },
      { title: { en: "Onboarding", lv: "Apmācība" }, time: price("1 meeting", "1 tikšanās") },
      { title: { en: "First report", lv: "Pirmais pārskats" }, time: price("after the first month", "pēc pirmā mēneša") },
    ],
    prices: [{ name: { en: "Shadowy for your team", lv: "Shadowy jūsu komandai" }, price: onRequest }],
    priceNote: { en: "Monthly fee depending on the number of users. Excl. VAT.", lv: "Ikmēneša maksa atkarībā no lietotāju skaita. Bez PVN." },
    related: { id: "audit", text: { en: "Not sure it fits?", lv: "Neesat pārliecināti, vai der?" } },
    faq: [
      { q: { en: "Is it only for accountants?", lv: "Vai tas ir tikai grāmatvežiem?" }, a: { en: "It started there, but it fits any service company that works with clients by the hour.", lv: "Tas sākās tur, bet der jebkuram pakalpojumu uzņēmumam, kas klientiem velta stundas." } },
      { q: { en: "Can we try it first?", lv: "Vai var vispirms izmēģināt?" }, a: { en: "Yes. We show a demo and can start with a short pilot.", lv: "Jā. Parādām demonstrāciju un varam sākt ar īsu pilotprojektu." } },
    ],
  },
  {
    id: "website",
    package: "website",
    title: { en: "Websites", lv: "Mājaslapas" },
    lead: {
      en: "An extra service for small companies: a fast, clear website that explains what you do and brings requests. Often we notice the need during an audit.",
      lv: "Papildu pakalpojums maziem uzņēmumiem: ātra, skaidra mājaslapa, kas izskaidro, ko jūs darāt, un atnes pieprasījumus. Bieži šo vajadzību pamanām audita laikā.",
    },
    image: { src: "/cases/pb-finanses/desktop-0.png", alt: { en: "PB Finanses website", lv: "PB Finanses mājaslapa" }, aspect: "16 / 10" },
    stats: [
      { label: { en: "Price", lv: "Cena" }, value: price("from €299", "no €299") },
      { label: { en: "Time", lv: "Termiņš" }, value: price("1-2 weeks", "1-2 nedēļas") },
      firstCall,
      { label: { en: "Languages", lv: "Valodas" }, value: price("LV, EN and more", "LV, EN un citas") },
    ],
    fit: [
      { quote: { en: "“We have no website, or it’s outdated”", lv: "“Mājaslapas nav vai tā ir novecojusi”" }, text: { en: "We make a modern site that looks good on a phone and loads fast.", lv: "Izveidojam modernu vietni, kas labi izskatās telefonā un ātri ielādējas." } },
      { quote: { en: "“People visit, but don’t contact us”", lv: "“Cilvēki ienāk, bet nesazinās”" }, text: { en: "Clear structure and one main action on every page: a call, a form or a booking.", lv: "Skaidra struktūra un viena galvenā darbība katrā lapā: zvans, forma vai pieteikums." } },
      { quote: { en: "“Requests get lost in email”", lv: "“Pieteikumi pazūd e-pastā”" }, text: { en: "The form sends requests straight to email or your system.", lv: "Forma sūta pieteikumus uzreiz uz e-pastu vai jūsu sistēmu." } },
    ],
    objection: { quote: { en: "“Business is going fine, why do I need a website?”", lv: "“Bizness jau iet labi, kāpēc man mājaslapa?”" }, text: { en: "New clients look you up on Google first. If they don’t find you there, they go to whoever they find.", lv: "Jauni klienti jūs vispirms meklē Google. Ja tur jūs neatrod, viņi aiziet pie tā, kuru atrod." } },
    includes: [
      { title: { en: "Structure and texts", lv: "Struktūra un teksti" }, text: { en: "What to say, in which order, and where to put the main button.", lv: "Ko teikt, kādā secībā un kur likt galveno pogu." } },
      { title: { en: "Design", lv: "Dizains" }, text: { en: "Made for your brand, not a template.", lv: "Veidots jūsu zīmolam, nevis pēc šablona." } },
      { title: { en: "Languages", lv: "Valodas" }, text: { en: "LV, EN and other languages if needed.", lv: "LV, EN un citas valodas, ja vajag." } },
      { title: { en: "Basic SEO", lv: "SEO pamati" }, text: { en: "Titles, descriptions and a sitemap, so Google finds you.", lv: "Virsraksti, apraksti un sitemap, lai Google jūs atrod." } },
    ],
    cases: ["pb-finanses"],
    steps: [
      { title: { en: "Conversation and estimate", lv: "Saruna un tāme" }, time: price("1 day", "1 diena") },
      { title: { en: "Structure and texts", lv: "Struktūra un teksti" }, time: price("2-3 days", "2-3 dienas") },
      { title: { en: "Design and development", lv: "Dizains un izstrāde" }, time: price("1 week", "1 nedēļa") },
      { title: { en: "Launch", lv: "Palaišana" }, time: price("1 day", "1 diena") },
    ],
    prices: [
      { name: { en: "Landing page", lv: "Landing lapa" }, price: price("from €299", "no €299") },
      { name: { en: "Company website, several pages", lv: "Uzņēmuma mājaslapa, vairākas lapas" }, price: onRequest },
    ],
    priceNote: { en: "The price depends on the number of pages and languages. Excl. VAT.", lv: "Cena atkarīga no lapu un valodu skaita. Bez PVN." },
    related: { id: "consult", text: { en: "Want to save time inside the company too?", lv: "Gribat ietaupīt laiku arī uzņēmuma iekšienē?" } },
    faq: [
      { q: { en: "Do I need to write the texts myself?", lv: "Vai tekstus jāraksta pašam?" }, a: { en: "No. We prepare the structure and texts with you; you only check the facts.", lv: "Nē. Struktūru un tekstus sagatavojam kopā ar jums; jūs tikai pārbaudāt faktus." } },
      { q: { en: "Is hosting included?", lv: "Vai hostings ir iekļauts?" }, a: { en: "We help choose and set it up. It can also be part of monthly support.", lv: "Palīdzam izvēlēties un iestatīt. Tas var būt arī daļa no ikmēneša uzturēšanas." } },
    ],
  },
];

export function getService(id: string) {
  return services.find((s) => s.id === id);
}
