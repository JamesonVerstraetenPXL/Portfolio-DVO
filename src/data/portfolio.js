export const portfolio = {
  name: 'Jameson Verstraeten',
  initials: 'JV',
  role: 'Student digitale vormgeving',
  intro:
    'Ik ben Jameson Verstraeten, student digitale vormgeving met interesse in Full-Stack development, UI design en gebruiksvriendelijke digitale producten.',
  profileImage: '',
  highlights: ['Full-Stack development', 'UI en UX design', 'Projectmatig werken'],
  about: {
    title: 'Over mij',
    body:
      'Als gedreven IT-student ligt mijn passie bij full-stack webdevelopment. Ik maak graag het complete plaatje: van het opzetten van een sterke backend-architectuur tot het ontwikkelen van een interactieve frontend. Mijn sterkte ligt in het vermogen om beide FrontEnd en BackEnd te kunnen werken en deze samen verbinden.',
    skills: [
      'Vue.js',
      'Pinia',
      'JavaScript',
      'API-integratie',
      'HTML / CSS',
      'Responsive design',
      'Figma to Code',
      'Figma',
      'UI design',
    ],
    strengths: [
      'Analytisch',
      'Probleemoplossend',
      'Verantwoordelijk',
      'Zelfstandig',
      'Flexibel',
      'Leergierig',
      'Teamgericht',
    ],
  },
  projects: [
    {
      title: 'Music Match',
      type: 'Schoolproject',
      description:
        'Een After Effects animatiefilmpje waarin eenvoudige vormen reageren op muziek.',
      longDescription:
        'Voor de opdracht Music Match maakte ik een animatiefilmpje in After Effects op basis van een opgegeven audiofragment. De muziek bepaalde de volledige tijdslijn en lengte van de clip. Eerst zocht ik in het fragment naar sleutelmomenten zoals opbouw, crescendo, percussie en ritmewissels. Daarna gebruikte ik eenvoudige vormen zoals cirkels, rechthoeken en driehoeken om visueel te reageren op die momenten. De uitdaging was om de animatie niet willekeurig te laten bewegen, maar echt te laten anticiperen en reageren op de muziek. Daarbij moest ik rekening houden met de technische richtlijnen: exporteren als MP4 met audio, 30 fps, HD-resolutie van 1920 x 1080 en een beperkt kleurenpalet van maximaal vier kleuren plus zwart en wit.',
      role:
        'Ik analyseerde het audiofragment, bepaalde de belangrijkste beats en overgangen, en werkte de volledige animatie uit in After Effects. Ik koos bewust voor eenvoudige vormen en beperkte kleuren, zodat de focus lag op timing, ritme, compositie en de match tussen beeld en geluid.',
      result:
        'Het eindresultaat is een geëxporteerde MP4-animatie waarin vorm, beweging en timing afgestemd zijn op het audiofragment. De video toont hoe eenvoudige visuele elementen toch een dynamische en muzikale animatie kunnen vormen wanneer ze goed reageren op ritme en tempo.',
      technologies: ['After Effects', 'Motion design', 'Audio sync'],
      video: '/assets/projects/project-1.mp4',
      image: '',
      link: '',
    },
    {
      title: 'Bedrijfsbestanden Database',
      type: 'Persoonlijk project',
      description:
        'Een werkende database voor alle bedrijfsbestanden van een auditerings bedrijf.',
      longDescription:
        'Een veilige, interne webgebaseerde administratie-applicatie gebouwd om de backend-activiteiten van een certificeringsbureau te stroomlijnen in een admin site. De live-site is een apart project dat hiermee gelinkt is. Het platform dient als een gecentraliseerd beheersysteem waar het personeel veilig kan werken met de certificeringsdatabase. Belangrijke functies zijn onder meer het volgen van certificeringsaanvragen van bedrijven, het beheren van bestandsrecords en een op maat gemaakte QR-code generator die afdrukbare, scanbare codes creëert. Deze codes linken direct naar een openbare, maar strikt afgeschermde verificatiepagina voor elk uitgegeven certificaat.\n\nOpmerking: In het bijgevoegde screenshot van de database zijn bepaalde gebieden onzichtbaar gemaakt met zwarte rechthoeken. Dit is uitsluitend om de privacy en gevoelige gegevens van de betrokken bedrijven te beschermen. Om dezelfde redenen van vertrouwelijkheid kan de live openbare website waarnaar deze records linken niet worden getoond.',
      role:
        'Als enige ontwikkelaar die deze interne tool heeft ontworpen, was ik verantwoordelijk voor de volledige ontwikkelingscyclus, met een sterke focus op dataveiligheid.\n\nFrontend Engineering & Authenticatie: Het bouwen van een responsieve admin-interface en het implementeren van Firebase Authentication. Hierdoor blijft de database strikt afgeschermd en is deze uitsluitend toegankelijk voor geautoriseerd personeel. Al het dataverkeer is tevens beveiligd via SSL/TLS-versleuteling (HTTPS).\n\nBackend & Data Afscherming (Gatekeeper API): Het ontwerpen van backend-functies (Cloud Functions) die als poortwachter fungeren voor de openbare QR-verificatie. Deze route doorzoekt de database veilig op de server en stuurt uitsluitend de noodzakelijke, niet-gevoelige data terug naar de frontend. Om misbruik te voorkomen, zijn de API\'s geconfigureerd met strikte CORS-regels en beveiligd met Firebase Secrets Manager voor het versleuteld opslaan van inloggegevens.\n\nFeature Integratie & Spampreventie: Het implementeren van het dynamische systeem voor QR-codes. Voor openbare interacties integreerde ik Google reCAPTCHA om de backend te beschermen tegen geautomatiseerde bots en spam-aanvallen.\n\nDatabase Integratie: Het koppelen van de frontend aan een cloudgebaseerde NoSQL-database voor het realtime, veilig ophalen en beheren van gegevens.\n\nDeployment: Het configureren en veilig uitrollen van de admin-applicatie binnen een multi-project workspace omgeving.',
      result:
        'De succesvolle oplevering van een robuuste, zeer functionele interne tool die het gegevensbeheer van de klant digitaliseert zonder concessies te doen aan veiligheid. Het elimineert handmatige tracking, biedt het team een overzichtelijke interface om hun dagelijkse activiteiten te beheren, en stelt hen in staat om met 1 simpele klik veilig verifieerbare certificaten aan hun klanten uit te reiken.',
      technologies: [
        'Angular',
        'Typescript',
        'Firebase Firestore',
        'Firebase Authentication',
        'Firebase Cloud Functions',
        'Firebase Secrets Manager',
        'Firebase Hosting',
      ],
      image: '/assets/projects/project-2.png',
      link: '',
    },
    {
      title: 'Ay Ho Silver UX onderzoek',
      type: 'Schoolproject',
      description:
        'Een UX-documentatieproject rond onderzoek, testing en prototypekeuzes voor een AR pirate boardgame app.',
      longDescription:
        'Voor Ay Ho Silver werkte ik aan de documentatie en UX-onderbouwing van een AR pirate boardgame app. De deliverables bestonden uit het verkennen van de business, benchmarking van concurrenten, doelgroepverkenning, een user testing plan, conclusies uit user tests en een klikbaar wireframe-prototype. In de documentatie werden verschillende onderzoeksmethodes verwerkt. Via Collage Conversations onderzochten we de gewenste sfeer, combat-ervaring en AR-beleving. De belangrijkste conclusie was dat het spel moest aanvoelen als een high-stakes, immersive fantasy waarin digitale elementen de fysieke boardgame versterken. Met Open Card Sorting onderzochten we hoe spelers functies zoals AR, kaart, inventaris en winkel logisch zouden groeperen. Daaruit volgde dat actieve functies zoals AR en kaart prominent op de HUD moesten staan, terwijl beheerfuncties gesplitst moesten worden in inventaris/logboek en winkel. Daarnaast werd eye tracking gebruikt om de recalibratie-workflow te evalueren. De test wees erop dat gebruikers de functie snel vonden en dat de onderbreking beperkt bleef. Tot slot werd de onboarding verbeterd met in-context hintbubbels, zodat spelers uitleg krijgen op het moment dat ze een functie nodig hebben.',
      role:
        'Ik werkte mee aan het structureren van de UX-documentatie, het analyseren van testresultaten en het vertalen van conclusies naar concrete designbeslissingen. Daarbij lag de focus op het koppelen van onderzoeksdata aan het prototype: conclusies moesten niet los in een document blijven staan, maar zichtbaar worden in navigatie, onboarding, HUD-prioriteiten en de manier waarop technische functies zoals recalibratie werden aangeboden.',
      result:
        'Het resultaat was een onderbouwd UX-dossier met duidelijke conclusies per sandbox en een wireframe-prototype dat aansloot op de bevindingen. De combinatie van benchmarking, user testing, card sorting, eye tracking en onboarding-evaluatie zorgde voor een beter gefundeerde appstructuur en een gebruiksvriendelijkere start voor nieuwe spelers.',
      technologies: ['UX research', 'User testing', 'Figma', 'Wireframes', 'Card sorting', 'Eye tracking'],
      image: '/assets/projects/project-3.png',
      link: '',
    },
  ],
  wpl2Case: {
    description:
      'Binnen WPL2 werkte ik aan een case waarin samenwerking, onderzoek, ontwerp en technische uitwerking samenkwamen. De opdracht vroeg om meer dan enkel een mooi eindproduct: we moesten een probleem begrijpen, informatie verzamelen, keuzes maken en die keuzes onderbouwen om een website en database op te bouwen voor de Red Bull Gaming Hub van PXL. In de beginfase lag de focus op analyse en planning. We brachten de verwachtingen in kaart, verdeelden taken en bespraken welke richting het project moest uitgaan. Daarna werkten we stap voor stap aan concepten, wireframes, visuele stijl en uitwerking. Door regelmatig feedback te verwerken, werd het project telkens concreter en sterker. De case leerde mij vooral hoe belangrijk structuur is in een groepsproject. Zonder duidelijke afspraken, communicatie en opvolging wordt het moeilijk om consistent te blijven werken. Tegelijk merkte ik dat een project sterker wordt wanneer verschillende perspectieven samenkomen. Iedereen kijkt anders naar een probleem dat helpt om betere keuzes te maken.',
    contribution:
      'Mijn rol/aandeel: Solo Frontend Developer (Web)\n\nAls enige Web-student in Team 08 was ik alleen verantwoordelijk voor de volledige frontend van de Red Bull Gaming Hub (RBGH) website. Ik was in principe de centrale schakel van de groep: aan de ene kant kreeg ik de visuele ontwerpen van het Design-team en aan de andere kant de code en data (C#-backend/API) van het PRO-team. Het was mijn taak om die samen te brengen tot 1 werkende applicatie.\n\nWat ik precies heb gedaan:\n- De applicatie bouwen: Ik heb de hele webapplicatie van de grond af aan opgebouwd in Vue.js. Omdat ik er alleen voor stond qua webdevelopment, heb ik de structuur en logica hiervan volledig zelfstandig uitgewerkt.\n- Ontwerpen tot leven wekken: Ik vertaalde de Figma-wireframes en designs die ik vanuit het Design-team kreeg naar een interactieve, werkende interface.\n- De backend koppelen: Ik zorgde ervoor dat onze website kon communiceren met de backend van het PRO-team. Ik implementeerde hun API-endpoints zodat er data, zoals een evenementenlijst of userdata, opgehaald en verstuurd kon worden.\n- Teamgenoten helpen: Ik heb niet alleen naar mijn eigen taken gekeken, maar ben ook bijgesprongen om het PRO-team en WEB-team op weg te helpen.\n- Alles samenvoegen onder tijdsdruk: Omdat ik de benodigde designs en API\'s pas vlak voor de deadline ontving, heb ik in de laatste dagen en nachten alles op alles gezet om in een hoog tempo alle losse puzzelstukjes samen te voegen tot een resultaat dat we konden presenteren en waar de klant uiteindelijk zeer tevreden mee was.',
    learned:
      'Tijdens dit project heb ik op technisch vlak enorme stappen gezet, omdat ik als enige webdeveloper zelfstandig de volledige Vue.js frontend heb opgebouwd en succesvol heb gekoppeld aan de API\'s van de C#-backend. De allerbelangrijkste les was persoonlijk. Ik heb geleerd hoe cruciaal het is om mijn eigen grenzen te bewaken. Doordat ik de vertragingen en fouten van teamgenoten probeerde op te vangen door mijn eigen nachtrust op te offeren, besef ik nu dat ik in de toekomst veel sneller aan de bel moet trekken. Ik neem mee dat ik assertiever moet zijn, hardere afspraken moet afdwingen en moet accepteren dat ik niet in mijn eentje een heel project kan dragen als andere disciplines hun werk niet tijdig aanleveren.',
    deliverables: [
      { label: 'Netlify website', href: 'https://wpl2-dvo-frontend-team08.netlify.app' },
      { label: 'Eindpresentatie', href: '/assets/wpl2/WPL2%20EINDPRESENTATIE%20GROEP%208%20RBGH.pptx' },
    ],
  },
  archive: {
    description:
      'Op deze aparte pagina staan de documenten die bij WPL1 en WPL2 horen. Zo blijft de basis van mijn portfolio gericht op wie ik ben en wat ik maak, terwijl de verplichte WPL-documenten toch duidelijk beschikbaar zijn.',
    wpl1: {
      title: 'CV dashboard',
      description:
        'Voor WPL1 maakte ik een CV dashboard design in Figma waarin mijn profiel, opleiding, vaardigheden en contactgegevens in een visuele interface werden geplaatst. De opdracht draaide niet alleen om inhoud verzamelen, maar ook om nadenken over hoe persoonlijke informatie overzichtelijk en aantrekkelijk gepresenteerd kan worden met constante feedback van medestudenten en docenten dat verwerkt moest worden. Ik werkte met een donkere stijl, paarse accenten, duidelijke kaarten en een dashboardachtige opbouw in de thema van mijn moodboard dat uniek aan mij moest zijn. Daardoor kon ik verschillende soorten informatie, zoals education, technical skills, contact en talen, in aparte zones tonen zonder dat het geheel onoverzichtelijk werd.',
      reflection:
        'Dit project was belangrijk omdat ik daar voor het eerst bewuster nadacht over sfeer, typografie, contrast en componenten. Ik merkte dat een dashboardstructuur goed werkt voor scanbare informatie, maar dat die structuur niet zomaar past bij elk type website. Daarom gebruik ik voor dit portfolio alleen de visuele richting van dat project, zoals de donkere kleuren en paarse accenten, maar niet de dashboardindeling zelf.',
      carousel: [
        {
          image: '/assets/wpl1/WPL%20Dashboard%20CV%20Jameson%20%281%29-1.png',
          alt: 'Profielpagina van het WPL1 CV dashboard',
          caption: 'Profielpagina met opleiding, contactgegevens, talen, technische skills en een korte about me.',
        },
        {
          image: '/assets/wpl1/WPL%20Dashboard%20CV%20Jameson%20%281%29-2.png',
          alt: 'Homepagina van het WPL1 CV dashboard',
          caption: 'Home dashboard met deadlines, kalender, dagelijkse taken, device status en muziekkaart.',
        },
        {
          image: '/assets/wpl1/WPL%20Dashboard%20CV%20Jameson%20%281%29-3.png',
          alt: 'Kalenderpagina van het WPL1 CV dashboard',
          caption: 'Kalenderoverzicht voor december 2025 met deadlines, events en een geselecteerde datum.',
        },
        {
          image: '/assets/wpl1/WPL%20Dashboard%20CV%20Jameson%20%281%29-4.png',
          alt: 'Work university pagina van het WPL1 CV dashboard',
          caption: 'Werk- en universiteitspagina met recente bestanden, actieve projecten, scratchpad en quick links.',
        },
        {
          image: '/assets/wpl1/WPL%20Dashboard%20CV%20Jameson%20%281%29-5.png',
          alt: 'Crochet Studio pagina van het WPL1 CV dashboard',
          caption: 'Crochet Studio met projectvoortgang, patrooninstructies, yarn stash en afgewerkte projecten.',
        },
        {
          image: '/assets/wpl1/WPL%20Dashboard%20CV%20Jameson%20%281%29-6.png',
          alt: 'Now Playing pagina van het WPL1 CV dashboard',
          caption: 'Muziekpagina met platenspeler, controls, zoekbalk en een library met songs.',
        },
      ],
    },
    files: [
      {
        label: 'Eindreflectie WPL2 (PDF)',
        href: '/assets/documents/Opdracht%20eindreflectie%20WPL2_Verstraeten_Jameson.pdf',
        type: 'PDF',
      },
    ],
  },
  contact: {
    email: 'jameson.verstraeten@student.pxl.be',
    linkedIn: 'https://www.linkedin.com/in/jameson-verstraeten-1822511a0',
    github: '',
    location: 'Belgie',
  },
  freeSection: {
    title: 'Interesses en groei',
    intro:
      'Naast de verplichte projectonderdelen wil ik in mijn portfolio ook tonen waar mijn interesse ligt en hoe ik mezelf verder wil ontwikkelen als digital designer.',
    items: [
      {
        title: 'Frontend en interactie',
        text:
          'Ik ben vooral geinteresseerd in de manier waarop ontwerp tot leven komt in de browser. Kleine interacties, duidelijke states, goede spacing en responsieve layouts maken voor mij een groot verschil. Daarom wil ik mij verder verdiepen in Vue, moderne CSS en toegankelijk bouwen.',
      },
      {
        title: 'Visuele sfeer',
        text:
          'Ik werk graag met moodboards, kleurpaletten en typografie om een duidelijke sfeer neer te zetten. Voor dit portfolio vertrek ik vanuit een donkere, paarse stijl met glasachtige panelen en rustige contrasten. Die stijl past bij mijn eerdere dashboardproject, maar wordt hier toegepast op een professionele portfoliosite.',
      },
      {
        title: 'Leren door projecten',
        text:
          'Ik leer het meest door concrete projecten te maken en daarna kritisch terug te kijken. Wat was duidelijk voor de gebruiker? Waar werd de code rommelig? Welke feedback kwam terug? Door die vragen te stellen, probeer ik elk project bewuster aan te pakken dan het vorige.',
      },
    ],
  },
};
