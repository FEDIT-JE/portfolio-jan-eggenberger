import type { ProjectSlug } from "./data";

export type Locale = "de" | "en";

type WorkPage = {
  label: string;
  short: string;
  role: string;
  status: string;
  tagline: string;
  overview: string;
  highlights: { value: string; label: string }[];
  sections: { title: string; body: string }[];
};

type Job = {
  company: string;
  place: string;
  role: string;
  period: string;
  type: string;
  points: string[];
};

const de = {
  nav: {
    work: "Projekte",
    expertise: "Expertise",
    journey: "Werdegang",
    contact: "Kontakt",
    resume: "Lebenslauf",
    menu: "Menü",
    switchTo: "English",
  },

  hero: {
    hello: "Hallo, ich bin",
    role: "Software Engineer & Gründer",
    subtext:
      "Tagsüber entwickle ich Unternehmenssoftware mit C# und .NET und bilde Lernende aus. Daneben baue ich eigene Produkte: eine Webagentur, eine Karriereplattform, Rechnungssoftware, iPhone-Apps und KI-Arbeitsplätze für Schweizer KMU.",
    cta1: "Projekte ansehen",
    cta2: "Kontakt aufnehmen",
    location: "Reitnau, Schweiz",
    stats: [
      { label: "Jahre in der Softwareentwicklung" },
      { label: "Eigene Produkte und Ventures" },
      { label: "Jahre als Berufsbildner für Lernende" },
    ],
    since: "Entwickler seit 2017",
  },

  projects: {
    label: "Ausgewählte Projekte",
    heading: "Sechs Produkte,",
    headingAccent: "die ich baue und betreibe.",
    intro:
      "Agentur, Plattform, SaaS, Beratung und zwei iPhone-Apps. Alles selbst konzipiert, gebaut und betrieben.",
    viewProject: "Projekt ansehen",
    drag: "Seitlich wischen",
  },

  expertise: {
    label: "Mein Handwerk",
    heading: "Womit",
    headingAccent: "ich arbeite.",
    intro: "Seit 2017 schreibe ich Software, seit 2021 für Firmenkunden der Federer Informatik AG. Das hier setze ich regelmässig ein.",
    items: [
      {
        title: "C# & .NET",
        description:
          "Mein tägliches Werkzeug. Ich entwickle robuste Desktop- und Webanwendungen mit C#, .NET, Blazor und WPF für Firmenkunden.",
      },
      {
        title: "Daten",
        description:
          "Saubere relationale Modelle und schnelle Abfragen. Datenintegrität und Performance von Anfang an.",
      },
      {
        title: "Fullstack Web",
        description:
          "Komplette Produkte von der Landingpage bis zur Abrechnung: Next.js im Frontend, Supabase im Backend, Stripe für Zahlungen.",
      },
      {
        title: "iPhone-Apps",
        description:
          "Ruhige, private Apps, deren Daten auf dem Gerät bleiben. Apple Intelligence direkt auf dem iPhone statt auf einem Server.",
      },
      {
        title: "KI für KMU",
        description:
          "Mit Offload Studios richte ich KI-Arbeitsplätze ein: Offerten, Protokolle und Routinearbeit, aufgebaut auf den Vorlagen des Betriebs.",
      },
      {
        title: "Ausbildung",
        description:
          "Als Berufsbildner plane ich die Ausbildung der Lernenden und begleite sie. Werkzeuge erkläre ich so, dass sie genutzt werden.",
      },
    ],
  },

  journey: {
    label: "Werdegang",
    heading: "Vom Lernenden",
    headingAccent: "zum Berufsbildner.",
    experienceTitle: "Berufserfahrung",
    venturesTitle: "Eigene Projekte",
    educationTitle: "Aus- & Weiterbildung",
    skillsTitle: "Kenntnisse",
    languagesTitle: "Sprachen",
    processTitle: "So arbeite ich",
    fullResume: "Ganzen Lebenslauf ansehen",
    quote: "Gemeinsam mit Jan haben wir die gesamte Homepage sowie die Prozesse erstellt. Sein Know-how, seine Initiative und sein Einsatz waren ein grosser Gewinn für das Unternehmen.",
    quoteSource: "Quelle: ha-meira.ch",
  },

  resume: {
    experience: [
      {
        company: "Federer Informatik AG",
        place: "Berneck",
        role: "Berufsbildner",
        period: "08.2022 – heute",
        type: "Ausbildung",
        points: [
          "Ausbildungsplanung: Aufgaben und Tätigkeitsfelder der Lernenden planen.",
          "Lehrlingsbetreuung: Lernende unterstützen und coachen, damit starke Informatikerinnen und Informatiker auf den Markt kommen.",
        ],
      },
      {
        company: "Federer Informatik AG",
        place: "Berneck",
        role: "Software Engineer",
        period: "08.2021 – heute",
        type: "Festanstellung",
        points: [
          "Entwicklung verschiedener Applikationen mit C#, .NET und xBase++.",
          "Betreuung unterschiedlichster Firmenkunden.",
          "Support per Telefon und vor Ort.",
        ],
      },
      {
        company: "Raiffeisen Schweiz",
        place: "St. Gallen",
        role: "Ausbildung zum Software-Entwickler",
        period: "08.2017 – 08.2021",
        type: "Lehre",
        points: [
          "Die Grundsätze der Software-Entwicklung erlernt.",
          "In Scrum-Teams mitgearbeitet und ein eigenes Projekt geleitet.",
          "Umgang mit Kunden, Support und Zusammenarbeit mit Scrum-Mastern und Projektleitern.",
        ],
      },
    ] as Job[],
    ventures: [
      {
        company: "Offload Studios",
        place: "Schweiz",
        role: "Gründer & KI-Berater",
        period: "2026 – heute",
        type: "Selbständig",
        points: ["KI-Arbeitsplätze für Schweizer KMU einrichten, Teams schulen und im Abo betreuen."],
      },
      {
        company: "HA MEIRA",
        place: "Reitnau",
        role: "Co-Founder & Software Engineer",
        period: "2025 – heute",
        type: "Webagentur",
        points: [
          "Websites und Webapplikationen für Schweizer Unternehmen, von der Architektur bis zum Launch.",
          "Eigenes Produkt der Agentur: die Rechnungssoftware HelvetiBill.",
        ],
      },
      {
        company: "CVolution GmbH",
        place: "Oberentfelden",
        role: "CTO & Software Engineer",
        period: "2025 – heute",
        type: "Karriereplattform",
        points: ["Website, Shop, Self-Service und interne Prozesse des Bewerbungsservice aufgebaut."],
      },
    ] as Job[],
    education: [
      { title: "Berufsbildnerkurs", place: "ZbW, St. Gallen", period: "09.2023" },
      { title: "Informatiker Applikationsentwicklung", place: "Berufsschule, St. Gallen", period: "08.2017 – 07.2021" },
      { title: "Bankenkurs", place: "CYP, Zürich", period: "09.2017 – 07.2018" },
    ],
    languages: [
      { name: "Deutsch", level: "Muttersprache" },
      { name: "Englisch", level: "C1" },
    ],
    steps: [
      { title: "Verstehen", description: "Ziele, Rahmenbedingungen und Alltag klären, bevor eine Zeile Code entsteht." },
      { title: "Bauen", description: "Den Kern schnell validieren, modular bauen und in kurzen Schritten verfeinern." },
      { title: "Betreiben", description: "Deployment, Monitoring und Tests. Software ist nicht fertig, wenn sie gemergt ist." },
    ],
  },

  resumePage: {
    label: "Lebenslauf",
    role: "Software Engineer · Berufsbildner · Gründer",
    summary:
      "Software Engineer aus Reitnau im Kanton Aargau. Seit 2017 in der Softwareentwicklung, seit 2021 bei der Federer Informatik AG und seit 2022 Berufsbildner. Daneben Mitgründer der Webagentur HA MEIRA, CTO von CVolution und Gründer von Offload Studios.",
    details: "Details",
    location: "Reitnau, Aargau, Schweiz",
    age: "Jahre alt",
    license: "Führerschein Kategorie B",
    skillGroups: { daily: "Tagesgeschäft", web: "Web", more: "Weitere" },
    contact: "Kontakt aufnehmen",
  },

  photo: {
    label: "Hinter der Kamera",
    heading: "Wenn ich nicht code,",
    headingAccent: "fotografiere ich.",
    text: "Konzerte, Strassen, Autos und Details. Fotografie schult denselben Blick, den gute Oberflächen brauchen.",
    instagram: "Mehr auf Instagram",
    alts: ["Strassenmarkierung bei Nacht", "Gitarrist auf der Bühne", "Rote Rosen", "Glasdach einer Passage"],
  },

  cta: {
    label: "Zusammenarbeiten",
    heading: "Schreib",
    headingAccent: "mir.",
    text: "Website, Webapplikation, KI-Arbeitsplatz oder eine Frage zu einem meiner Produkte: Schreib kurz, worum es geht, und ich melde mich.",
    emailLabel: "E-Mail",
    locationLabel: "Standort",
    form: {
      name: "Name",
      email: "E-Mail",
      subject: "Betreff",
      subjectPlaceholder: "Worum geht es?",
      message: "Nachricht",
      messagePlaceholder: "Erzähl mir von deinem Projekt...",
      send: "Nachricht senden",
      sending: "Wird gesendet...",
      success: "Nachricht gesendet! Ich melde mich bald.",
      error: "Etwas ist schiefgelaufen. Bitte versuch es erneut.",
    },
  },

  footer: {
    tagline: "Software Engineer und Berufsbildner aus Reitnau im Kanton Aargau.",
    top: "Nach oben",
  },

  projectDetail: {
    allProjects: "Alle Projekte",
    visitSite: "Website besuchen",
    overview: "Überblick",
    role: "Rolle",
    year: "Jahr",
    status: "Status",
    stack: "Stack",
    next: "Nächstes Projekt",
  },

  notFound: {
    title: "Seite nicht gefunden",
    text: "Diese Seite existiert nicht oder wurde verschoben.",
    home: "Zur Startseite",
  },

  workPages: {
    "ha-meira": {
      label: "Webagentur",
      short:
        "Schweizer Webstudio, das ich mit Sarina führe. Websites und Webapplikationen für Schweizer Unternehmen, persönlich betreut.",
      role: "Co-Founder & Software Engineer",
      status: "Aktiv seit 2025",
      tagline:
        "Webdesign und Webentwicklung aus der Schweiz. Ein kleines Studio mit kurzen Wegen, klaren Zuständigkeiten und direktem Kontakt.",
      overview:
        "HA MEIRA wird von Sarina Eggenberger und mir geführt. Sarina verantwortet Marketing und Backoffice, ich das gesamte Engineering. Wir bauen Websites und Webapplikationen für Schweizer Unternehmen, Selbständige und Organisationen. Kunden sprechen direkt mit den Menschen, die ihr Projekt gestalten und entwickeln. Der Name ist hebräisch und bedeutet «das Leuchtende»: Websites, die Orientierung geben statt im Dunkeln zu lassen.",
      highlights: [
        { value: "2025", label: "Gegründet" },
        { value: "ab CHF 849", label: "One-Pager" },
        { value: "24h", label: "Typische Erstreaktion" },
        { value: "100%", label: "Direkte Betreuung" },
      ],
      sections: [
        {
          title: "Engineering",
          body: "Jedes Projekt entsteht mit Next.js für schnelle, suchmaschinenfreundliche Seiten und Tailwind CSS für präzises, responsives Design. Wo dynamische Daten nötig sind, kommt Supabase als Backend dazu. So bleibt der Stack schlank und wartbar. Optimierte Bilder, Server-Side Rendering und saubere Core Web Vitals sind Standard.",
        },
        {
          title: "Leistungen",
          body: "One-Pager ab CHF 849, mehrseitige Websites ab CHF 1'999 und individuelle Webentwicklung ab CHF 2'999, mit API-Integrationen und Datenbankanbindung. Nach dem Launch gibt es Website-Pflege ab CHF 49 pro Monat. Der Ablauf hat vier Schritte: Kennenlernen, Konzept, Umsetzung, Launch.",
        },
        {
          title: "Kunden & Produkte",
          body: "Zu den Kunden gehören CVolution, Empact, eine Coaching-Praxis und ein Singer-Songwriter. Aus der Agentur stammen auch eigene Produkte wie HelvetiBill.",
        },
      ],
    },
    cvolution: {
      label: "HR & Karriereplattform",
      short:
        "Bewerbungsservice im DACH-Raum, den ich als CTO baue. Lebenslauf, Motivationsschreiben und Lohnanalyse vom Profi oder im Self-Service.",
      role: "CTO & Software Engineer",
      status: "Aktiv seit 2025",
      tagline:
        "Ein Bewerbungsservice für den DACH-Raum mit über 10 Jahren Recruiting-Erfahrung. Vom Profi erstellt oder selbst gemacht im Self-Service.",
      overview:
        "CVolution ist ein Bewerbungsservice der CVolution GmbH aus Oberentfelden. Ich baue die Plattform als CTO gemeinsam mit CEO Armend Mustafa, der über 10 Jahre Recruiting-Erfahrung mitbringt. Stellensuchende erhalten Lebenslauf, Motivationsschreiben, Lohnanalyse und Laufbahnberatung von Recruiting-Profis. Über 1'000 Kundinnen und Kunden wurden bereits unterstützt.",
      highlights: [
        { value: "1'000+", label: "Unterstützte Kunden" },
        { value: "10+", label: "Jahre Recruiting-Erfahrung" },
        { value: "CHF 13.90", label: "Self-Service pro Monat" },
        { value: "DACH", label: "Einsatzgebiet" },
      ],
      sections: [
        {
          title: "Plattform",
          body: "Gebaut mit Next.js und Supabase. Die Plattform deckt Angebotsseiten, Warenkorb und Buchung, Auftragsverwaltung und Kundenkommunikation ab. Im Self-Service erstellen Nutzer Lebenslauf und Motivationsschreiben selbst, verwalten ihre Bewerbungen und ordnen den eigenen Lohn ein. Ein Ratgeber mit Lohnwissen, Lebenslauf-Mustern und Bewerbungstipps bringt Besucher über die Suche auf die Seite.",
        },
        {
          title: "Angebot",
          body: "Self-Service für CHF 13.90 pro Monat, Lohnanalyse ab CHF 69, Lebenslauf und Motivationsschreiben je CHF 99, Laufbahnberatung CHF 149 pro Stunde, Dokumenten-Check ab CHF 59, LinkedIn-Profil-Optimierung CHF 149, RAV-Unterstützung ab CHF 99 und Downloads ab CHF 19.90.",
        },
        {
          title: "Meine Rolle",
          body: "Als CTO verantworte ich den gesamten technischen Stack: Datenmodell, Schnittstellen, Frontend, Deployment und die internen Prozesse. Armend betreut Beratung und Inhalte. So trifft echte Recruiting-Expertise auf ein zuverlässiges Produkt.",
        },
      ],
    },
    helvetibill: {
      label: "Schweizer Rechnungssoftware",
      short:
        "Schlanke Rechnungssoftware für Dienstleister. Offerte, QR-Rechnung, Zahlungsabgleich, Mahnung und Treuhand-Export in einem Ablauf.",
      role: "Gründer & Software Engineer",
      status: "Live",
      tagline:
        "Offerte, QR-Rechnung und Zahlung in einem Ablauf. Schlanke Schweizer Rechnungssoftware für Freelancer, Agenturen und Dienstleister.",
      overview:
        "HelvetiBill ist ein SaaS-Produkt von HA MEIRA, das ich von Grund auf entworfen und entwickelt habe. Es richtet sich an alle, denen ein ERP zu gross und Excel zu wenig ist. HelvetiBill ist bewusst keine Vollbuchhaltung. Es macht den Teil davor sauber: Offerte gewinnen, Rechnung stellen, Zahlung klären, Export für den Treuhänder vorbereiten.",
      highlights: [
        { value: "v2.3", label: "SIX QR-Rechnungsstandard" },
        { value: "2 Min.", label: "Bis startklar" },
        { value: "CHF 12", label: "Einstieg pro Monat" },
        { value: "7 Tage", label: "Kostenlos testen" },
      ],
      sections: [
        {
          title: "Der Ablauf",
          body: "Offerten gehen als Portal-Link an den Kunden und werden online angenommen oder kommentiert. Aus der angenommenen Offerte entsteht eine QR-Rechnung nach SIX-Standard v2.3 mit strukturierter Adresse und CH-/LI-IBAN-Prüfung. Der Bankimport gleicht Zahlungen ab und erkennt Teilzahlungen, Überzahlungen und Duplikate. Mahnungen werden direkt aus der Rechnung ausgelöst. Am Ende steht ein Treuhand-Exportpaket mit Journal, offenen Posten und MWST-Quartal.",
        },
        {
          title: "Technische Architektur",
          body: "Gebaut auf dem Next.js App Router mit Supabase für Authentifizierung, Postgres-Datenbank und Ablage der generierten PDFs. Stripe verwaltet die Abos in zwei Stufen: Pro für CHF 12 pro Monat (bis 20 Kunden, 10 Rechnungen pro Monat) und Pro+ für CHF 24 pro Monat (unbegrenzt, mit Kundenportal, Zahlungsabgleich, Mahnwesen und Treuhand-Export).",
        },
        {
          title: "Design-Philosophie",
          body: "Schweizer Betriebe vertrauen Werkzeugen, die zuverlässig und vertraut wirken. Die Oberfläche ist bewusst ruhig: klare Tabellen, vorhersehbare Abläufe, kein Feature-Überfluss. Jeder Screen beantwortet eine Frage: Was muss der Nutzer jetzt tun?",
        },
      ],
    },
    "offload-studios": {
      label: "KI-Beratung",
      short:
        "Meine KI-Beratung für Schweizer KMU. Ich richte KI-Arbeitsplätze ein, die Teams wirklich nutzen, und bleibe Ansprechpartner.",
      role: "Gründer & KI-Berater",
      status: "Aktiv seit 2026",
      tagline:
        "Weniger Routine, mehr Zeit. KI-Arbeitsplätze für Schweizer KMU, eingerichtet, geschult und im Abo betreut.",
      overview:
        "Mit Offload Studios richte ich KI in Betrieben so ein, dass das Team sie wirklich nutzt. Ich bin Software-Entwickler und Berufsbildner und weiss, wie schnell gute Werkzeuge in der Schublade verschwinden, wenn sie niemand erklärt. Deshalb verkaufe ich keine Tools. Ich richte ein, was das Team braucht, schule an echten Beispielen aus dem Betrieb und bleibe erreichbar.",
      highlights: [
        { value: "CHF 1'800", label: "Einstiegspaket Fokus" },
        { value: "3", label: "Pakete: Fokus, Team, Partner" },
        { value: "30 Min.", label: "Kostenloses Erstgespräch" },
        { value: "bis 40", label: "Personen pro Betrieb" },
      ],
      sections: [
        {
          title: "Was ich einrichte",
          body: "Offerten und E-Mails als Entwürfe im Ton des Betriebs, aufgebaut auf dessen Vorlagen und Preislisten. Sitzungsprotokolle mit Pendenzen aus Notizen. Eine Wissensbasis für Weisungen und Abläufe. Dazu wiederkehrende Abläufe wie Zusammenfassungen, Übersetzungen, Stelleninserate und Social-Media-Texte.",
        },
        {
          title: "Ablauf",
          body: "Zuhören, einrichten, dranbleiben. Im Erstgespräch zeigt mir der Betrieb seinen Alltag und ich sage ehrlich, wo KI hilft und wo nicht. Danach folgen Einrichtung und Schulung mit den eigenen Vorlagen. Im Abo kommen jeden Monat neue Abläufe dazu, mit einem festen Ansprechpartner.",
        },
        {
          title: "Pakete",
          body: "Fokus für kleine Teams bis 5 Personen: CHF 1'800 einmalig. Team bis 15 Personen: CHF 790 pro Monat plus CHF 3'600 Einrichtung. Partner bis 40 Personen: CHF 1'690 pro Monat plus CHF 6'900 Einrichtung, inklusive Anbindung an Microsoft 365 oder Google Workspace.",
        },
      ],
    },
    morrow: {
      label: "iPhone-App",
      short:
        "Ruhiger, privater Kalorientracker fürs iPhone. Barcode scannen, Teller fotografieren, Wasser loggen. Ohne Konto, mit Fuchs.",
      role: "Design & Entwicklung",
      status: "Bald im App Store",
      tagline:
        "Dein übliches Frühstück, einen Scan entfernt. Ein ruhiges, privates Ernährungstagebuch fürs iPhone.",
      overview:
        "Das meiste, was wir essen, ist dieselbe Handvoll Lebensmittel. Morrow ist so gebaut, dass genau diese keine Arbeit mehr machen. Einmal gescannt, ist ein Produkt am nächsten Morgen sofort da, auch offline. Ein freundlicher Fuchs begleitet durch den Tag, und das Tagebuch verlässt das iPhone nie.",
      highlights: [
        { value: "12'000+", label: "Lebensmittel integriert" },
        { value: "4", label: "Sprachen" },
        { value: "0", label: "Konten nötig" },
        { value: "Offline", label: "Suchen und scannen" },
      ],
      sections: [
        {
          title: "Erfassen in Sekunden",
          body: "Der Barcode-Scan prüft zuerst die eigene Bibliothek, dann Open Food Facts. Bei neuen Produkten liest Morrow die Nährwerte aus einem Foto der Verpackung. Ohne Barcode erkennt Apple Intelligence die Lebensmittel auf dem Teller direkt auf dem iPhone, mit Portion und Kalorien zur Kontrolle vor dem Speichern.",
        },
        {
          title: "Der ganze Tag",
          body: "Kalorien, Protein, Kohlenhydrate und Fett pro Mahlzeit. Wasser mit einem Tipp. Gewicht mit Wochenschnitt und Verlauf, Schritte und optionaler Abgleich mit Apple Health. Ein kurzes Journal, private Fortschrittsfotos und eine Live-Aktivität auf dem Sperrbildschirm und in der Dynamic Island.",
        },
        {
          title: "Privat gebaut",
          body: "Kein Konto, keine Werbung, kein Tracking. Tagebuch, Gewicht, Journal und Fotos bleiben auf dem Gerät. Alles lässt sich jederzeit exportieren oder in einem Schritt löschen. Verfügbar in Deutsch, Englisch, Französisch und Italienisch.",
        },
      ],
    },
    keeps: {
      label: "iPhone-App",
      short:
        "Link-Speicher fürs iPhone. Reels, TikToks und Webseiten in zwei Tipps sichern und aus der Erinnerung wiederfinden.",
      role: "Design & Entwicklung",
      status: "Bald im App Store",
      tagline:
        "Wo habe ich das gespeichert? Ein ruhiger Ort für Reels, TikToks und Links, die man wiederfinden will.",
      overview:
        "Gespeicherte Beiträge liegen verstreut in vielen Apps. Keeps gibt ihnen ein Zuhause und merkt sich, worum es jeweils ging. Gesichert wird über das Teilen-Menü in zwei Tipps, gefunden wird über das, woran man sich erinnert: den Ort, das Gericht, den Account oder die eigene Notiz.",
      highlights: [
        { value: "2 Tipps", label: "Zum Speichern" },
        { value: "0", label: "Konten nötig" },
        { value: "On-device", label: "Sortierung auf dem iPhone" },
        { value: "Gratis", label: "Ohne Abo, ohne Werbung" },
      ],
      sections: [
        {
          title: "Speichern und wiederfinden",
          body: "Aus Instagram, TikTok oder Safari teilen und Keeps wählen. Die App holt Titel und Vorschau, schlägt eine Kategorie vor und speichert denselben Link nie doppelt. Die Suche zeigt, ob der Treffer aus dem Titel, dem Beitrag oder der eigenen Notiz stammt. Der Originallink bleibt erhalten und öffnet sich dort, wo er hingehört.",
        },
        {
          title: "Auf dem Gerät sortiert",
          body: "Keeps fragt das Modell auf dem iPhone, in welche Kategorie ein Link gehört, und schlägt eine neue vor, wenn keine passt. Nichts geht dafür an einen Server. Ohne Apple Intelligence funktioniert es mit einfachen eingebauten Regeln.",
        },
        {
          title: "Privat gebaut",
          body: "Kein Konto, keine Werbung, kein Tracking. Speicherungen, Notizen und Kategorien bleiben auf dem iPhone. Online geht Keeps nur, um die Vorschau eines Links zu laden. In den Einstellungen löscht ein Schritt alle Daten.",
        },
      ],
    },
  } as Record<ProjectSlug, WorkPage>,
};

const en: typeof de = {
  nav: {
    work: "Work",
    expertise: "Expertise",
    journey: "Journey",
    contact: "Contact",
    resume: "Resume",
    menu: "Menu",
    switchTo: "Deutsch",
  },

  hero: {
    hello: "Hello, I'm",
    role: "Software Engineer & Founder",
    subtext:
      "By day I build enterprise software in C# and .NET and train apprentices. On the side I build my own products: a web agency, a career platform, invoicing software, iPhone apps, and AI workplaces for Swiss SMEs.",
    cta1: "Explore my work",
    cta2: "Get in touch",
    location: "Reitnau, Switzerland",
    stats: [
      { label: "Years in software development" },
      { label: "Own products and ventures" },
      { label: "Years as a vocational trainer" },
    ],
    since: "Developer since 2017",
  },

  projects: {
    label: "Selected work",
    heading: "Six products",
    headingAccent: "I build and run.",
    intro:
      "An agency, a platform, a SaaS, a consultancy, and two iPhone apps. All designed, built, and run by me.",
    viewProject: "View project",
    drag: "Swipe sideways",
  },

  expertise: {
    label: "My craft",
    heading: "What I",
    headingAccent: "work with.",
    intro: "I've been writing software since 2017, and since 2021 for the business customers of Federer Informatik AG. These are the things I use regularly.",
    items: [
      {
        title: "C# & .NET",
        description:
          "My daily driver. I build robust desktop and web applications with C#, .NET, Blazor, and WPF for business customers.",
      },
      {
        title: "Data",
        description:
          "Clean relational models and fast queries. Data integrity and performance from day one.",
      },
      {
        title: "Fullstack web",
        description:
          "Complete products from landing page to billing: Next.js on the frontend, Supabase on the backend, Stripe for payments.",
      },
      {
        title: "iPhone apps",
        description:
          "Calm, private apps that keep data on the device, with Apple Intelligence running on the iPhone instead of a server.",
      },
      {
        title: "AI for SMEs",
        description:
          "With Offload Studios I set up AI workplaces: quotes, meeting minutes, and routine work, built on the company's own templates.",
      },
      {
        title: "Training",
        description:
          "As a vocational trainer I plan and guide our apprentices' training. I explain tools so that they actually get used.",
      },
    ],
  },

  journey: {
    label: "Journey",
    heading: "From apprentice",
    headingAccent: "to vocational trainer.",
    experienceTitle: "Work experience",
    venturesTitle: "Own ventures",
    educationTitle: "Education & training",
    skillsTitle: "Skills",
    languagesTitle: "Languages",
    processTitle: "How I work",
    fullResume: "View full resume",
    quote: "Together with Jan we built the entire website and our processes. His know-how, his initiative, and his commitment were a great gain for the company.",
    quoteSource: "Source: ha-meira.ch (translated)",
  },

  resume: {
    experience: [
      {
        company: "Federer Informatik AG",
        place: "Berneck",
        role: "Vocational Trainer",
        period: "08.2022 – Present",
        type: "Training",
        points: [
          "Training planning: defining tasks and fields of activity for our apprentices.",
          "Apprentice support: coaching apprentices so that strong IT professionals enter the market.",
        ],
      },
      {
        company: "Federer Informatik AG",
        place: "Berneck",
        role: "Software Engineer",
        period: "08.2021 – Present",
        type: "Full-time",
        points: [
          "Developing a range of applications with C#, .NET, and xBase++.",
          "Looking after a wide variety of business customers.",
          "Support by phone and on site.",
        ],
      },
      {
        company: "Raiffeisen Switzerland",
        place: "St. Gallen",
        role: "Software Developer Apprenticeship",
        period: "08.2017 – 08.2021",
        type: "Apprenticeship",
        points: [
          "Learned the fundamentals of software development.",
          "Worked in Scrum teams and led a project of my own.",
          "Customer contact, support, and collaboration with Scrum masters and project leads.",
        ],
      },
    ],
    ventures: [
      {
        company: "Offload Studios",
        place: "Switzerland",
        role: "Founder & AI Consultant",
        period: "2026 – Present",
        type: "Self-employed",
        points: ["Setting up AI workplaces for Swiss SMEs, training teams, and supporting them on a monthly plan."],
      },
      {
        company: "HA MEIRA",
        place: "Reitnau",
        role: "Co-Founder & Software Engineer",
        period: "2025 – Present",
        type: "Web agency",
        points: [
          "Websites and web applications for Swiss businesses, from architecture to launch.",
          "The agency's own product: the invoicing software HelvetiBill.",
        ],
      },
      {
        company: "CVolution GmbH",
        place: "Oberentfelden",
        role: "CTO & Software Engineer",
        period: "2025 – Present",
        type: "Career platform",
        points: ["Built the website, shop, self-service, and internal processes of the application service."],
      },
    ],
    education: [
      { title: "Vocational trainer course", place: "ZbW, St. Gallen", period: "09.2023" },
      { title: "IT Specialist, Application Development", place: "Vocational school, St. Gallen", period: "08.2017 – 07.2021" },
      { title: "Banking course", place: "CYP, Zurich", period: "09.2017 – 07.2018" },
    ],
    languages: [
      { name: "German", level: "Native" },
      { name: "English", level: "C1" },
    ],
    steps: [
      { title: "Understand", description: "Clarify goals, constraints, and daily reality before a line of code exists." },
      { title: "Build", description: "Validate the core fast, build modular, and refine in short steps." },
      { title: "Run", description: "Deployment, monitoring, and tests. Software isn't done when it's merged." },
    ],
  },

  resumePage: {
    label: "Resume",
    role: "Software Engineer · Vocational Trainer · Founder",
    summary:
      "Software engineer from Reitnau in the canton of Aargau. In software development since 2017, at Federer Informatik AG since 2021, and a vocational trainer since 2022. Also co-founder of the web agency HA MEIRA, CTO of CVolution, and founder of Offload Studios.",
    details: "Details",
    location: "Reitnau, Aargau, Switzerland",
    age: "years old",
    license: "Driving licence category B",
    skillGroups: { daily: "Daily work", web: "Web", more: "More" },
    contact: "Get in touch",
  },

  photo: {
    label: "Behind the camera",
    heading: "When I'm not coding,",
    headingAccent: "I take photos.",
    text: "Concerts, streets, cars, and details. Photography trains the same eye that good interfaces need.",
    instagram: "More on Instagram",
    alts: ["Road marking at night", "Guitarist on stage", "Red roses", "Glass roof of an arcade"],
  },

  cta: {
    label: "Let's work together",
    heading: "Write",
    headingAccent: "to me.",
    text: "A website, a web application, an AI workplace, or a question about one of my products: tell me briefly what it's about and I'll get back to you.",
    emailLabel: "Email",
    locationLabel: "Location",
    form: {
      name: "Name",
      email: "Email",
      subject: "Subject",
      subjectPlaceholder: "What's it about?",
      message: "Message",
      messagePlaceholder: "Tell me about your project...",
      send: "Send message",
      sending: "Sending...",
      success: "Message sent! I'll get back to you soon.",
      error: "Something went wrong. Please try again.",
    },
  },

  footer: {
    tagline: "Software engineer and vocational trainer from Reitnau, canton of Aargau.",
    top: "Back to top",
  },

  projectDetail: {
    allProjects: "All projects",
    visitSite: "Visit site",
    overview: "Overview",
    role: "Role",
    year: "Year",
    status: "Status",
    stack: "Stack",
    next: "Next project",
  },

  notFound: {
    title: "Page not found",
    text: "The page you're looking for doesn't exist or has been moved.",
    home: "Go home",
  },

  workPages: {
    "ha-meira": {
      label: "Web agency",
      short:
        "A Swiss web studio I run with Sarina. Websites and web applications for Swiss businesses, with direct personal support.",
      role: "Co-Founder & Software Engineer",
      status: "Active since 2025",
      tagline:
        "Web design and web development from Switzerland. A small studio with short paths, clear responsibilities, and direct contact.",
      overview:
        "HA MEIRA is run by Sarina Eggenberger and me. Sarina handles marketing and back office; I handle all of the engineering. We build websites and web applications for Swiss companies, freelancers, and organisations. Clients talk directly to the people who design and develop their project. The name is Hebrew for \"the shining one\": websites that give orientation instead of leaving people in the dark.",
      highlights: [
        { value: "2025", label: "Founded" },
        { value: "from CHF 849", label: "One-pager" },
        { value: "24h", label: "Typical first response" },
        { value: "100%", label: "Direct support" },
      ],
      sections: [
        {
          title: "Engineering",
          body: "Every project is built with Next.js for fast, search-friendly pages and Tailwind CSS for precise, responsive design. Where dynamic data is needed, Supabase comes in as the backend, which keeps the stack lean and maintainable. Optimised images, server-side rendering, and clean Core Web Vitals are standard.",
        },
        {
          title: "Services",
          body: "One-pagers from CHF 849, multi-page websites from CHF 1,999, and custom web development from CHF 2,999, including API integrations and database work. After launch there is website care from CHF 49 per month. The process has four steps: get to know each other, concept, build, launch.",
        },
        {
          title: "Clients & products",
          body: "Clients include CVolution, Empact, a coaching practice, and a singer-songwriter. The agency also builds its own products, such as HelvetiBill.",
        },
      ],
    },
    cvolution: {
      label: "HR & career platform",
      short:
        "An application service for the DACH region that I build as CTO. CVs, cover letters, and salary analysis from professionals or via self-service.",
      role: "CTO & Software Engineer",
      status: "Active since 2025",
      tagline:
        "An application service for the DACH region backed by 10+ years of recruiting experience. Done by professionals, or done yourself with self-service.",
      overview:
        "CVolution is the application service of CVolution GmbH in Oberentfelden. I build the platform as CTO together with CEO Armend Mustafa, who brings more than 10 years of recruiting experience. Job seekers get CVs, cover letters, salary analysis, and career counselling from recruiting professionals. More than 1,000 clients have been supported so far.",
      highlights: [
        { value: "1,000+", label: "Clients supported" },
        { value: "10+", label: "Years of recruiting experience" },
        { value: "CHF 13.90", label: "Self-service per month" },
        { value: "DACH", label: "Region served" },
      ],
      sections: [
        {
          title: "Platform",
          body: "Built with Next.js and Supabase. The platform covers service pages, cart and booking, order management, and client communication. With self-service, users create their own CV and cover letter, manage their applications, and benchmark their salary. A guide section with salary knowledge, CV samples, and application tips brings visitors in through search.",
        },
        {
          title: "Services",
          body: "Self-service for CHF 13.90 per month, salary analysis from CHF 69, CV and cover letter at CHF 99 each, career counselling at CHF 149 per hour, document check from CHF 59, LinkedIn profile optimisation at CHF 149, RAV support from CHF 99, and downloads from CHF 19.90.",
        },
        {
          title: "My role",
          body: "As CTO I own the full technical stack: data model, APIs, frontend, deployment, and the internal processes. Armend handles consulting and content. Clients get real recruiting expertise combined with a reliable product.",
        },
      ],
    },
    helvetibill: {
      label: "Swiss invoicing software",
      short:
        "Lean invoicing software for service providers. Quote, QR invoice, payment reconciliation, dunning, and fiduciary export in one flow.",
      role: "Founder & Software Engineer",
      status: "Live",
      tagline:
        "Quote, QR invoice, and payment in one flow. Lean Swiss invoicing software for freelancers, agencies, and service providers.",
      overview:
        "HelvetiBill is a SaaS product by HA MEIRA that I designed and built from scratch. It is for everyone who finds an ERP too big and Excel too little. HelvetiBill is deliberately not full accounting software. It cleans up the part before that: win the quote, send the invoice, settle the payment, prepare the export for the fiduciary.",
      highlights: [
        { value: "v2.3", label: "SIX QR-invoice standard" },
        { value: "2 min", label: "To get started" },
        { value: "CHF 12", label: "Entry price per month" },
        { value: "7 days", label: "Free trial" },
      ],
      sections: [
        {
          title: "The flow",
          body: "Quotes go to the customer as a portal link and are accepted or commented on online. An accepted quote becomes a QR invoice following SIX standard v2.3, with structured address and CH/LI IBAN validation. The bank import reconciles payments and detects partial payments, overpayments, and duplicates. Reminders are triggered straight from the invoice. At the end there is a fiduciary export package with journal, open items, and the VAT quarter.",
        },
        {
          title: "Technical architecture",
          body: "Built on the Next.js App Router with Supabase for authentication, the Postgres database, and storage of generated PDFs. Stripe manages subscriptions in two tiers: Pro at CHF 12 per month (up to 20 customers, 10 invoices per month) and Pro+ at CHF 24 per month (unlimited, with customer portal, payment reconciliation, dunning, and fiduciary export).",
        },
        {
          title: "Design philosophy",
          body: "Swiss businesses trust tools that feel reliable and familiar. The interface is intentionally calm: clear tables, predictable flows, no feature bloat. Every screen answers one question: what does the user need to do right now?",
        },
      ],
    },
    "offload-studios": {
      label: "AI consulting",
      short:
        "My AI consultancy for Swiss SMEs. I set up AI workplaces that teams actually use, and I stay on as their contact.",
      role: "Founder & AI Consultant",
      status: "Active since 2026",
      tagline:
        "Less routine, more time. AI workplaces for Swiss SMEs: set up, trained, and supported on a monthly plan.",
      overview:
        "With Offload Studios I set up AI in companies in a way the team actually uses. I'm a software developer and vocational trainer, and I know how quickly good tools end up in a drawer when nobody explains them. That's why I don't sell tools. I set up what the team needs, train on real examples from the business, and stay reachable.",
      highlights: [
        { value: "CHF 1,800", label: "Entry package Fokus" },
        { value: "3", label: "Packages: Fokus, Team, Partner" },
        { value: "30 min", label: "Free first call" },
        { value: "up to 40", label: "People per company" },
      ],
      sections: [
        {
          title: "What I set up",
          body: "Quotes and emails as drafts in the company's own tone, built on its templates and price lists. Meeting minutes with action items from raw notes. A knowledge base for policies and procedures. Plus recurring workflows such as summaries, translations, job ads, and social media copy.",
        },
        {
          title: "Process",
          body: "Listen, set up, stay on. In the first call the company shows me its daily work and I say honestly where AI helps and where it doesn't. Then come setup and training with the company's own templates. On the monthly plan, new workflows are added every month, with one fixed contact person.",
        },
        {
          title: "Packages",
          body: "Fokus for small teams of up to 5 people: CHF 1,800 one-off. Team for up to 15 people: CHF 790 per month plus CHF 3,600 setup. Partner for up to 40 people: CHF 1,690 per month plus CHF 6,900 setup, including integration with Microsoft 365 or Google Workspace.",
        },
      ],
    },
    morrow: {
      label: "iPhone app",
      short:
        "A calm, private calorie tracker for iPhone. Scan a barcode, photograph your plate, log water. No account, and a friendly fox.",
      role: "Design & Development",
      status: "Coming soon to the App Store",
      tagline:
        "Your usual breakfast, one scan away. A calm, private food diary for iPhone.",
      overview:
        "Most of what we eat is the same handful of foods. Morrow is built so those stop being work. Scan a product once and it is there instantly the next morning, even offline. A friendly fox keeps you company through the day, and the diary never leaves the iPhone.",
      highlights: [
        { value: "12,000+", label: "Foods built in" },
        { value: "4", label: "Languages" },
        { value: "0", label: "Accounts needed" },
        { value: "Offline", label: "Search and scan" },
      ],
      sections: [
        {
          title: "Logging in seconds",
          body: "The barcode scan checks your own library first, then Open Food Facts. For new products, Morrow reads the nutrition values from a photo of the package. Without a barcode, Apple Intelligence recognises the foods on your plate right on the iPhone, with portion and calories to review before anything is saved.",
        },
        {
          title: "The whole day",
          body: "Calories, protein, carbs, and fat per meal. Water in one tap. Weight with weekly averages and charts, steps, and optional sync with Apple Health. A short journal, private progress photos, and a Live Activity on the Lock Screen and in the Dynamic Island.",
        },
        {
          title: "Private by design",
          body: "No account, no ads, no tracking. Diary, weight, journal, and photos stay on the device. Everything can be exported at any time or deleted in one step. Available in English, German, French, and Italian.",
        },
      ],
    },
    keeps: {
      label: "iPhone app",
      short:
        "A link saver for iPhone. Save Reels, TikToks, and web pages in two taps and find them again from memory.",
      role: "Design & Development",
      status: "Coming soon to the App Store",
      tagline:
        "Where did I save that? One calm place for the Reels, TikToks, and links you want to find again.",
      overview:
        "Saved posts end up scattered across apps. Keeps gives them one home and remembers what each one was about. You save from the share sheet in two taps and find things by whatever you remember: the place, the dish, the account, or your own note.",
      highlights: [
        { value: "2 taps", label: "To save" },
        { value: "0", label: "Accounts needed" },
        { value: "On-device", label: "Sorting on the iPhone" },
        { value: "Free", label: "No subscription, no ads" },
      ],
      sections: [
        {
          title: "Save and find again",
          body: "Share from Instagram, TikTok, or Safari and choose Keeps. The app fetches title and preview, suggests a category, and never saves the same link twice. Search shows whether a match came from the title, the post, or your own note. The original link is kept and opens where it lives.",
        },
        {
          title: "Sorted on the device",
          body: "Keeps asks the on-device model which category a link belongs in and proposes a new one when none fits. Nothing is sent to a server for that. Without Apple Intelligence it works with simple built-in rules.",
        },
        {
          title: "Private by design",
          body: "No account, no ads, no tracking. Saves, notes, and categories stay on the iPhone. Keeps only goes online to load a link's preview. One step in Settings deletes all data.",
        },
      ],
    },
  },
};

export const translations = { de, en };

export type Translations = typeof de;
