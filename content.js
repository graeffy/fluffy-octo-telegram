/* ==========================================================================
   ALLE TEKSTEN VAN DE APP STAAN IN DIT BESTAND.

   Zo pas je iets aan:
   - Verander alleen wat tussen de "aanhalingstekens" staat.
   - Laat de aanhalingstekens, dubbele punten en komma's aan het eind staan.
   - Gebruik in een tekst geen " (dubbel aanhalingsteken). Een ' mag wel.
   - Woorden links van de dubbele punt (titel:, tekst:, naam:) niet veranderen.

   Volgorde: eerst de algemene pagina's (felicitatie, cadeaus, welterusten),
   dan de knoppen, dan de stops van onder naar boven in de boom.
   De laatste stop is de ster (Bar Brio), met daarin het toetje en de kamer.
   Foto's: "naam.jpg" verwijst naar een fotobestand dat los naast dit bestand staat.
   ========================================================================== */

window.CONTENT = {
  naam: "Jill",
  leeftijd: 22,
  datum: "2026-12-01",

  knop: "Zet de kerstlampjes aan",

  felicitatie: {
    titel: "Gefeliciteerd!",
    liefde: "Ik hou van jou.<3",
    tekst: "We gaan er een mega leuke dag van maken vol gezelligheid, kerstsfeer, heeul veel lekker eten, drinken en gezelligheid",
    knop: "Laten we gaan!",
  },

  uitleg: {
    titel: "Dit is het plan.",
    tekst: "Elke bal is een stop, de slinger is het pad. Ëën bal gaat pas open zodra we verder gaan en de slinger verlicht is. De piek is voor vanavond.",
  },

  // ---------- Knoppen en kopjes ----------
  // Alle vaste teksten op knoppen en boven blokken. Pas gerust aan.
  knoppen: {
    laatZien: "Laat zien",
    weZijnEr: "Aangekomen",
    tikPakje: "Tik op het pakje.",
    eetsmakelijk: "Eetsmakelijk!",
    verder: "Verder",
    slaapLekker: "Slaap lekker",
    opnieuw: "App opnieuw beginnen",
    zekerWeten: "Zeker weten? Tik nog een keer",
    opPad: "Daar gaan we!",
    looproute: "Looproute",
    terugHotel: "Terug naar het hotel",
    routeHotel: "Route naar het hotel",
    binnen: "We zijn binnen",
    kiesMuziek: "Kies de muziek",
    opReis: "Op reis!",
    proost: "Proost!",
    klaarDoor: "Klaar, door!",
    opKamer: "We zijn op de kamer",
    proeflijst: "Proeflijst",
    fotolijst: "Fotolijst",
    lijstjes: "Lijstjes",
    terug: "Terug",
    binnenTel: "binnen",
    gemaakt: "gemaakt",
    informatie: "Informatie",
    eten: "Eten",
    drinken: "Drinken",
    fotoideeen: "Fotoideeën",
    cadeautje: "Cadeautje!",
    ingepakt: "Nog ingepakt",
    nog: "Nog",
    dePiek: "DE PIEK",
    lampje: "LAMPJE",
    van: "VAN",
  },

  playlists: [
    { titel: "Kersthits", url: "https://open.spotify.com/search/kerst%20hits" },
    { titel: "Country", url: "https://open.spotify.com/playlist/3zzDqVygZh3mTEkdnhvVJy" },
    { titel: "*", url: "https://open.spotify.com/playlist/2fgH31iVwNiKac8Cjbo7ZU" },
  ],
  spotifyZelf: { titel: "Zelf kiezen in Spotify", url: "https://open.spotify.com/" },

  // Eerste cadeau: in de auto, direct na de felicitatie
  startCadeau: {
    titel: "Eerst dit nog.",
    foto: "charmera.png",
    tekst: "Voor alle leuke foto's vandaag, en alle andere dagen <3",
    flits: true,                       // de camera flitst als hij geland is
    open: "tik", tikken: 5,            // pas open na 5 keer tikken, het pakje springt steeds wilder
    uitleg: "Tik op het pakje.",
    nogEens: "Nog een keer!",
  },


  opReis: {
    titel: "Riemen vast.",
    tekst: "Drie uur rijden. Op naar Keulen!",
    route: { naam: "Route naar de parkeergarage", adres: "Tiefgarage Schildergasse, Cäcilienstraße 32, 50667 Köln" },
  },

  plagen: [
    "Niet spieken.",
    "Nope, nog dicht.",
    "Eerst de vorige!",
    "Nieuwsgierig??",
    "Goed geprobeerd.",
    "Die is voor straks.",
  ],

  // Sneeuwbol bij de piek: eerst schudden, dan zie je waar we eten
  sneeuwbol: {
    kicker: "De piek",
    titel: "Schudden maar.",
    tekst: "Schud je telefoon en laat het sneeuwen.",
    tik: "",
    meer: "Nog harder!",
    klaar: "Hier gaan we eten.",
    verder: "Heerlijk!",
  },

  // Meldingen die over het hele scherm verschijnen. Ze komen bij een moment in de app (bij)
  // of vanaf een tijdstip (tijd, uu:mm): dan ziet ze hem de eerstvolgende keer dat ze de app opent.
  meldingen: [
    { id: "aankomst", kop: "Het is zover!", tekst: "Tijd voor glühwein en kerstmarkten!", knop: "Yeah!", bij: "aankomst", tijd: "11:30" },
    { id: "gluhwein", kop: "Even checken...", tekst: "Is het alweer tijd voor glühwein?", knop: "Altijd", tijd: "14:00" },
    { id: "liefie", kop: "Psst.", tekst: "Ik hou van jou liefie :)", knop: "Ik ook van jou", tijd: "16:00" },
    { id: "vanavond", kop: "Op weg...", tekst: "Ik kan niet wachten op vanavond.", knop: "Ik ook niet", tijd: "18:00" },
  ],

  welterusten: {
    titel: "Welterusten liefie,",
    tekst: "Ik hoop dat je net zo hebt genoten als ik vandaag. <3",
  },

  stops: [
    {
      id: "thuis",
      soort: "start",
      titel: "Op pad!",
      tekst: "Muziek aan, riemen vast. Laten we gaan!",
      kleur: "#e8b100",
    },
    {
      id: "engel",
      titel: "Markt der Engel",
      teaser: "Eerste stop. Auto staat, laten we lopen!",
      plaag: "Iets met vleugels.",
      tekst: "De auto staat in de Tiefgarage Schildergasse, de eerste markt ligt om de hoek. Duizenden sterretjes in de bomen en engelen die rondlopen.",
      adres: "Neumarkt, 50667 Köln",
      lat: 50.9361, lng: 6.9473,
      foto: "kb-engel.jpg",
      fokus: "50% 55%",
      kleur: "#2c6be0",
      info: [
        "De oudste kerstmarkt van Keulen.",
        "Honderden sterretjes hangen in de bomen boven de kraampjes.",
        "Engelen in witte gewaden lopen rond en delen kleine cadeautjes uit.",
        "Er is een cocktailbar met bijzondere warme cocktails.",
        "Er zijn hier regelmatig bijzondere sprookjesfiguren en steltlopers te zien.",
      ],
      eten: [
        { naam: "Zimtschnecken met dulce de leche", foto: "zimtschnecke.jpg" },
        { naam: "Schneebälle met poedersuiker", foto: "schneeballen.jpg" },
      ],
      drinken: [
        { naam: "Heiße Schokolade met slagroom", foto: "kb-kakao.jpg" },
      ],
      fotoideeen: [
         "Maak samen een foto onder de honderden verlichte sterren.",
        "Een selfie met een echte engel op de achtergrond.",
        "Proosten met de allereerste mokken van de dag.",
         "Maak een foto terwijl wij tussen de verlichte kraampjes lopen.",
        "Maak een close-up van een mooi versierd kerstkraampje."
      ],
    },
    {
      id: "dom",
      titel: "Weihnachtsmarkt am Dom",
      teaser: "Lunchtijd onder de Dom.",
      plaag: "Groot. Heel groot.",
      tekst: "De beroemdste van allemaal, pal onder de Dom. Hier gaan we op zoek naar lunch. Dat moet wel lukken denk ik.",
      adres: "Roncalliplatz, 50667 Köln",
      lat: 50.9406, lng: 6.9578,
      foto: "kb-dom.jpg",
      fokus: "45% 62%",
      kleur: "#d7263d",
      info: [
        "Een enorme kerstboom van ongeveer 25 meter hoog staat midden op de markt.",
        "Boven de markt hangt een lichtdak met duizenden lampjes.",
        "Je vindt hier ongeveer 140 kraampjes met eten, drinken en handgemaakte producten.",
        "Er worden regelmatig live muziekoptredens georganiseerd.",
        "De Dom zelf in: 12 euro, studenten 6 euro.",
      ],
      eten: [
        { naam: "Broodje Schweinshaxe met zuurkool", foto: "haxe.jpg" },
        { naam: "Dampfnudel met boter en maanzaad", foto: "dampfnudel.jpg" },
        { naam: "Flammlachs van het houtvuur, op een broodje of baguette", foto: "flammlachs.jpg" },
        { naam: "Bio Kaiserschmarrn", foto: "kb-kaiserschmarrn.jpg" },
        { naam: "Currywurst met broodje", foto: "currywurst.jpg" },
        { naam: "Broodje pulled beef bij Smokey's", foto: "pulledbeef.jpg" },
        { naam: "Gebrande amandelen, vers uit de pan", foto: "amandelen.jpg" },
      ],
      drinken: [
        { naam: "De eerste glühwein, in de Dommok", foto: "kb-gluehwein.jpg" },
      ],
      fotoideeen: [
        "Maak samen een foto met de Dom op de achtergrond.",
        "Maak een foto recht onder het enorme verlichte lichtdak.",
        "Maak een foto waarbij de grote kerstboom volledig in beeld staat.",
        "Maak een romantische foto tussen de verlichte kraampjes.",
        "Maak een foto met een typisch Duits kerstmarktgerecht."
      ],
    },
    {
      id: "heinzels",
      titel: "Heinzels Wintermärchen",
      teaser: "Kaboutertijd.",
      plaag: "Kleine mannetjes en glad ijs.",
      tekst: "De grootste markt van de stad, vol Heinzelmännchen. Hier eten we ons rond.",
      adres: "Alter Markt, 50667 Köln",
      lat: 50.9384, lng: 6.9594,
      foto: "kb-heinzels.jpg",
      fokus: "50% 48%",
      kleur: "#14894b",
      info: [
        "De grootste kerstmarkt van Keulen, verspreid over de Alter Markt en de Heumarkt.",
        "Het thema zijn de Heinzelmännchen, de kabouters uit de Keulse sage.",
        "Op de Heumarkt ligt een ijsbaan van meer dan 100 meter, met Eisstockschießen.",
        "Blauwe Heinzelhutjes en een straatje vol ambachtslieden.",
        "Er staat ook een reuzenrad, een rondje kost 3,50 per persoon.",
        "Er is een jubileummok met kabouters te koop bij de Glühwijn. Bij de kraampjes hangen kleine kabouters op ski's, als hanger voor de boom thuis.",
         "Verspreid over de markt vind je allerlei kleine Heinzelmännchen-figuurtjes.",
        "De verschillende straatjes hebben elk hun eigen thema."
      ],
      eten: [
        { naam: "Caciocavallo: gesmolten kaas op brood, met truffelpesto", foto: "caciocavallo.jpg" },
        { naam: "Handbrot met ham en kaas, of met champignons", foto: "handbrot.jpg" },
        { naam: "Reibekuchen met appelmoes", foto: "reibekuchen.jpg" },
        { naam: "Vleesspies van een halve meter", foto: "spies.jpg" },
        { naam: "Truffeldumplings met parmezaan", foto: "truffeldumplings.jpg" },
        { naam: "Zillertaler Kässpatzen met gebakken uitjes", foto: "kb-kaesspatzen.jpg" },
        { naam: "Bratwurst met mosterd en ketchup", foto: "bratwurst.jpg" },
        { naam: "Mutzen met poedersuiker en vanillesaus", foto: "mutzen.jpg" },
      ],
      drinken: [
        { naam: "Glühwein met een shot rum", foto: "gluehwein-rum.jpg" },
        { naam: "Warme chocolademelk, de dikke", foto: "chocolademelk.jpg" },
        { naam: "Hazelnootschnaps met slagroom", foto: "hazelnoot.jpg" },
        { naam: "Kölsch in het kabouterglas", foto: "koelsch.jpg" },
        { naam: "Bosbessenglühwein", foto: "gnomemok.jpg" },
      ],
      fotoideeen: [
        "Voor een blauw Heinzelhutje.",
        "Close up van de kaas die van je Caciocavallo broodje afdruipt.",
        "Maak samen een foto met Glühwein tussen de houten huisjes.",
        "Maak een overzichtsfoto van de verlichte ijsbaan op de Heumarkt."
      ],
    },
    {
      id: "hafen",
      titel: "Hafen Weihnachtsmarkt",
      teaser: "Langs de Rijn, de lucht in.",
      plaag: "We gaan omhoog.",
      tekst: "Witte zeiltenten aan het water, naast het chocolademuseum, en een reuzenrad.",
      adres: "Am Schokoladenmuseum 1a, 50678 Köln",
      lat: 50.9322, lng: 6.9644,
      foto: "kb-hafen.jpg",
      fokus: "80% 55%",
      kleur: "#ff6a13",
      info: [
           "Deze kerstmarkt ligt direct aan de Rijn, naast het Schokoladenmuseum.",
           "De markt heeft een maritiem thema dat past bij de historische haven.",
           "Er staan ongeveer 70 houten kraampjes.",
           "Er is een reuzenrad van maar liefst 50 meter hoog.",
           "Probeer eens de bijzondere chocoladebraadworst.",
           "Naast Glühwein kun je hier ook Glühbier en Feuerzangenbowle drinken."
      ],
      eten: [
        { naam: "Truffelchips met parmezaan", foto: "truffelchips.jpg" },
      ],
      drinken: [
        { naam: "Feuerzangenbowle", foto: "kb-feuerzangenbowle.jpg" },
        { naam: "Glühbier", foto: "kb-gluehbier.jpg" },
      ],
      fotoideeen: [
        "Maak een foto met het verlichte reuzenrad op de achtergrond.",
        "Maak samen een foto aan de Rijn met de lichtjes van de stad.",
        "Maak een foto van de bijzondere chocoladebraadworst.",
        "Maak een overzichtsfoto van de markt met de maritieme decoraties."
      ],
    },
    {
      id: "opfrissen",
      titel: "Even naar het hotel",
      teaser: "Een kleine pauze.",
      plaag: "Schoenen uit, straks weer aan.",
      tekst: "Tassen uit de auto, inchecken en even opfrissen. Straks nog lekker op pad! :)",
      adres: "Motel One Köln-Neumarkt, Cäcilienstraße 32, 50667 Köln",
      lat: 50.936, lng: 6.951,
      foto: "kb-hotel.jpg",
      fokus: "45% 55%",
      kleur: "#0fa3a3",
      // Cadeau zodra jullie op de kamer zijn (knop "We zijn op de kamer")
      cadeau: {
        moment: "aankomst",
        titel: "Nog eent klein cadeautje dan...",
        tekst: "Voor vanavond! :)",
        fotos: ["oorbel-l.png", "oorbel-r.png"],
      },
    },
    {
      id: "diner",
      soort: "piek",
      titel: "Bar Brio",
      teaser: "Vanavond gaan we hier eten.",
      plaag: "Helemaal bovenin...",
      tekst: "Diner in het Belgisch Viertel, half zeven. Daar proosten we op jou.",
      adres: "Bar Brio, Brüsseler Straße 68, 50674 Köln",
      lat: 50.93835, lng: 6.93420,
      foto: "kb-brio.jpg",
      fokus: "50% 40%",
      kleur: "#f2b705",
      info: [
         "Gereserveerd om 18:30.",
        "Bar Brio staat bekend om moderne, creatieve gerechten met seizoensproducten.",
        "Het restaurant werkt 's avonds met kleine tapasachtige gerechtjes om samen te delen.",
        "De aardappel-kruidenkroketjes met frisse citroen-aioli zijn een echte aanrader.",
        "De Cacio e Pepe op krokant zuurdesembrood is een bijzondere variant op de Italiaanse klassieker.",
        "Ook de oesters en creatieve visgerechtjes krijgen veel lof.",
        "De keuken combineert verrassende smaken, zoals paddenstoelen met zeewier en sesam.",
      ],
      fotoideeen: [
        "Proostfoto met het eerste glas.",
          "Maak een mooie date-night foto samen aan tafel, met de sfeervolle verlichting op de achtergrond.",
        "Maak een close-up van alle kleine gerechtjes die jullie samen bestellen.",
         "Maak een foto van elkaar terwijl jullie een hapje proeven.",
         "Maak een mooie portretfoto tegenover elkaar aan het tafeltje."
      ],
      proost: { titel: "Proost op 22.", tekst: "Alle lampjes branden. De ster ook." },
      // Na het diner: toetje op Heavenue, of meteen naar de kamer
      toetje: {
        knopToetje: "Nog zin in een toetje?",
        knopKamer: "Verzadigd terug naar de kamer!",
        markt: {
          id: "heavenue",
          titel: "Heavenue",
          tekst: "De queere kerstmarkt van Keulen, roze verlicht en bomvol. Hier halen we het toetje.",
          adres: "Friesenplatz, 50672 Köln",
          lat: 50.9405, lng: 6.9393,
          foto: "kb-heavenue.jpg",
      fokus: "40% 50%",
          kleur: "#ff3d9a",
          info: [
            "Dit is dé queer kerstmarkt van Keulen: iedereen is welkom!",
              "De markt heeft opvallende pastelroze, paarse en kleurrijke kraampjes.",
           "Er staat een gigantisch XXL-Glühweinhaus waar je binnen en buiten kunt borrelen.",
           "Er is een fontein van ongeveer 10 meter lang met bijzondere waterfonteinen.",
           "Midden op de markt staat een draaiende kerstboom.",
          ],
          eten: [
            { naam: "Croffle met pistache", foto: "kb-croffle.jpg" },
          ],
          drinken: [
            { naam: "Hot Pornstar Martini", foto: "kb-pornstar.jpg" },
          ],
          fotoideeen: [
             "Maak samen een kleurrijke foto tussen de roze en paarse kerstkraampjes.",
           "Maak een selfie bij de fontein met de waterstralen op de achtergrond.",
           "Maak een foto onder de draaiende kerstboom.",
            "Maak een spontane foto met alle kleurrijke lichtjes op de achtergrond.",
          ],
        },
      },
      kamer: {
        titel: "Op naar de kamer.",
        tekst: "Nog even lopen.",
        adres: "Motel One Köln-Neumarkt, Cäcilienstraße 32, 50667 Köln",
        lat: 50.936, lng: 6.951,
        straal: 120,
      },
    },
  ],

  credits: [
    ["web", "Markt der Engel, Weihnachtsmarkt am Dom, Heimat der Heinzel", "KölnTourismus GmbH / Dieter Jacobi"],
    ["commons", "Cologne Christmas Market at the Chocolate Museum (53442390916).jpg", "Wikimedia Commons"],
    ["commons", "Kölner Dom und Hohenzollernbrücke Abenddämmerung (9706 7 8).jpg", "Raimond Spekking"],
    ["commons", "Kaiserschmarrn groß.jpg", "Kobako"],
    ["commons", "Glühwein Weinnachtsmarkt OS.JPG", "Basotxerri"],
    ["commons", "Göttingen Weihnachtsmarkt 2015 - Feuerzangenbowle (1).jpg", "Wikimedia Commons"],
    ["commons", "Glühbier (25117436738).jpg", "Wikimedia Commons"],
    ["commons", "Croffle.jpg", "Pkccccj"],
    ["commons", "Motel One Köln-Neumarkt-5520.jpg", "Raimond Spekking"],
    ["commons", "Weihnachtsmarkt Rudolfplatz 2014.jpg", "Wikimedia Commons"],
    ["commons", "Belgisches Viertel Kreuzung Bruesseler- und Luetticher Strasse.jpg", "Wikimedia Commons"],
    ["commons", "Tasse heiße Schokolade mit Sahne, Kaan-Marienborn Café, Siegen.jpg", "Wikimedia Commons"],
    ["commons", "Porn star martini cocktail.jpg", "Ben Sutherland"],
    ["web", "Bratwurst, Mutzen, Kölsch en kaboutermok: stills uit een video van HungryPursuit", ""],
    ["web", "Pulled beef, amandelen en Kässpatzen: stills uit een video van leonie", ""],
    ["web", "Overige foto's: eigen stills", ""],
  ],
};
