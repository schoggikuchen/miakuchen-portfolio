// ============================================================
//  HIER BEFÜLLST DU DEIN PORTFOLIO
//  Jeder Eintrag = ein Tortenstück. Einträge hinzufügen oder
//  löschen: die Torte teilt sich automatisch neu auf.
//  Bilder: Datei in den Ordner "bilder" legen, Namen eintragen.
// ============================================================

const PORTFOLIO = {
  name: "Mia Kuchen",
  untertitel: "Ein Stück Portfolio gefällig?",
};

const ARBEITEN = [
  {
    titel: "IPA Mediamatiker",
    jahr: "2025",
    medien: [
      { typ: "bild", src: "bilder/ipa_teaser2.png" },
      { typ: "video", src: "bilder/ipa_video.mp4", fit: "contain" },
    ],
    text: "Im Rahmen meiner individuellen praktischen Arbeit (IPA) entwickelte ich verschiedene Gestaltungselemente für eine Sommersale-Kampagne. Dazu gehörten unter anderem Teaser, Social-Media-Ads und Animationen. Dabei setzte ich meine Ideen gestalterisch um und arbeitete mit verschiedenen Adobe-Programmen, um die unterschiedlichen Werbemittel zu erstellen.",
  },
  {
    titel: "Mia Font",
    jahr: "2024",
    bild: "bilder/mia_font.png",
    text: "Für dieses Projekt entwickelte ich meine eigene Schriftart. Von den ersten Ideen und Skizzen bis zur fertigen Schrift gestaltete ich die einzelnen Buchstaben selbst. Die Umsetzung erfolgte mit Adobe Illustrator. Dabei setzte ich mich intensiv mit Typografie, Formen und dem Zusammenspiel einzelner Buchstaben auseinander.",
  },
  {
    titel: "Podcast",
    jahr: "2024",
    bild: "bilder/podcast.png",
    text: "In diesem Projekt konzipierte und produzierte ich einen Podcast rund um die Themen introvertiert vs. extrovertiert. Dabei beschäftigte ich mich mit den unterschiedlichen Persönlichkeitsmerkmalen und bereitete die Inhalte verständlich und spannend auf. Neben der inhaltlichen Planung gehörten auch die Aufnahme und Bearbeitung der Audiodateien zur Umsetzung. Hier gehts zum Podcast: https://open.spotify.com/episode/1Wy20euxyVeSyUx8nVx7RQ?si=0cf225f5ea6d4d65",
  },
  {
    titel: "Lemonaide +",
    jahr: "2024",
    video: "bilder/lemonaide.mp4",
    text: "Für das Getränk Lemonaide+ entwickelte ich ein Werbevideo. Dabei setzte ich mich mit der visuellen Präsentation des Produkts auseinander und erarbeitete eine passende Umsetzung. Von der Gestaltung bis zur Animation entstand ein kurzes Video, das die Marke und das Produkt auf kreative Weise in Szene setzt.",
  },
  {
    titel: "DIG OOH Banner",
    jahr: "2026",
    video: "bilder/banner.mov",
    videoFit: "contain",
    text: "Im Rahmen einer Werbekampagne für Digitec gestaltete und programmierte ich ein HTML5-Banner. Dabei war es meine Aufgabe, die gestalterischen Vorgaben in ein digitales Werbeformat zu übertragen. Neben der visuellen Gestaltung beschäftigte ich mich auch mit der technischen Umsetzung und Animation des Banners.",
  },
  {
    titel: "Logo Animation",
    jahr: "2023",
    video: "bilder/logoanimation.mp4",
    text: "In diesem Projekt entwickelte ich eine persönliche Logo-Animation auf Basis meiner Initialen MK. Dafür gestaltete ich zunächst ein eigenes Logo und erarbeitete anschliessend eine passende Animation. Mit Adobe After Effects setzte ich die einzelnen Elemente in Bewegung und experimentierte mit verschiedenen Animationstechniken und Übergängen. Ziel war es, ein schlichtes, aber einprägsames animiertes Logo zu gestalten, das meine persönliche visuelle Identität widerspiegelt.",
  },
];
