// Options des onglets Ma vidéo, Publier et Idées (PRD §7 à §9).

export const VFORMS = ["Classique", "Tuto / démo", "Avant / après", "Avis produit"];
export const VFORM_PHRASE = [
  "",
  "C'est un tuto : montre bien chaque étape dans l'ordre, numérote-les à l'écran (Étape 1, 2, 3…) et garde les gestes bien visibles.",
  "C'est un avant / après : montre l'avant, puis une transition marquée vers l'après. Écris « Avant » et « Après » à l'écran.",
  "C'est un avis produit : montre bien le produit au début, mets son nom à l'écran et garde les moments où je le teste.",
];
export const VTYPES = ["Face cam", "Faceless", "Lifestyle"];
export const DUREES = ["15 secondes", "30 secondes", "60 secondes", "90 secondes"];
export const FORMATS = ["Vertical 9:16 (Reels, TikTok, Shorts)", "Horizontal 16:9 (YouTube)", "Carré 1:1"];
export const SLIDES = [5, 7, 10];
export const CSTYLES = ["Texte seul", "Photo + texte", "Liste – étapes"];
export const CTAS = ["Commente un mot-clé", "Enregistre pour plus tard", "Partage à une amie", "Abonne-toi", "Lien en bio", "Autre"];

export const PROBLEMES = [
  "Un mot est coupé",
  "Un sous-titre est faux",
  "Ce passage est trop long",
  "Un effet est en trop",
  "La couleur ou la police n'est pas la bonne",
  "Il manque un effet",
  "Autre",
];

export const AJUSTEMENTS: [string, string][] = [
  ["Plus rapide", "accélère le rythme : coupe davantage les blancs et raccourcis les plans"],
  ["Plus doux, plus lent", "ralentis le rythme : garde plus de respirations, plans plus longs"],
  ["Plus court", "raccourcis la vidéo en gardant seulement les moments les plus forts"],
  ["Sous-titres plus gros", "agrandis les sous-titres"],
  ["Sous-titres plus petits", "réduis la taille des sous-titres"],
  ["Moins d'effets", "enlève la moitié des effets, garde seulement les plus utiles"],
  ["Plus d'effets", "ajoute 1 ou 2 effets de ma DA là où la vidéo manque de rythme"],
  ["Une autre accroche", "propose 3 autres accroches pour le début et utilise la meilleure"],
  ["Plus de B-roll", "ajoute 2 ou 3 B-rolls par-dessus ma voix"],
  ["Changer la fin", "termine sur une image plus forte et mon action"],
  ["Couleurs plus chaudes", "réchauffe légèrement les couleurs"],
  ["Image plus lumineuse", "éclaircis légèrement l'image, sans changer la couleur de ma peau"],
];

export const CHECKLIST = [
  "Ça me ressemble.",
  "L'accroche arrive tout de suite.",
  "Les sous-titres sont sans faute.",
  "Aucun mot coupé.",
  "Mes couleurs et ma police.",
  "Une seule action demandée à la fin.",
  "Musique ajoutée dans Instagram ou TikTok (ou libre de droits).",
];

// Publier
export const COVER_BG = ["Une image de ma vidéo", "Un aplat de ma couleur", "Mon fond clair + ma couleur"];
export const CTA_T = ["Commente un mot-clé", "Enregistre pour plus tard", "Partage à une amie", "Abonne-toi", "Lien en bio"];
export const DEC: [string, string][] = [
  ["Reel Instagram", "la vidéo montée telle quelle"],
  ["TikTok", "la même vidéo, accroche encore plus rapide (dès la 1re seconde)"],
  ["Short YouTube", "la même vidéo, moins de 60 secondes, un titre clair avec un mot-clé"],
  ["Story Instagram", "3 stories (un extrait de 10 secondes, un sondage, le lien vers la vidéo)"],
  ["Carrousel Instagram", "5 à 7 slides à ma DA qui reprennent les idées de la vidéo, la dernière avec mon action"],
  ["Épingle Pinterest", "une image verticale avec un titre qui donne envie, et une description avec des mots-clés"],
];

// Idées et scripts
export const ANGLES = ["Mes erreurs", "Mes conseils", "Les coulisses", "Mon histoire", "Les idées reçues", "Avant / après", "Réponse à une question"];
export const SCRIPT_DUREES = ["15 secondes", "30 secondes", "45 à 60 secondes"];
