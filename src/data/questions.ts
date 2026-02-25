/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Question {
  id: number;
  theme: string;
  text: string;
  options: string[];
  answer: string;
  rationale: string;
  isRebus?: boolean;
}

export const QUESTIONS: Question[] = [
  // THEME: FILMS (15)
  {
    id: 1,
    theme: "Films",
    text: "Dans 'Inception', quel objet Cobb utilise-t-il comme totem pour savoir s'il rêve ?",
    options: ["Une toupie en argent", "Une toupie en laiton", "Un dé à jouer pipé", "Un pion d'échecs"],
    answer: "Une toupie en laiton",
    rationale: "Cobb utilise une petite toupie en laiton qui appartenait à sa femme Mal."
  },
  {
    id: 2,
    theme: "Films",
    text: "Quel est le nom exact du vaisseau de Han Solo dans 'Star Wars' ?",
    options: ["Faucon Millénaire", "Millennium Condor", "Faucon Millenium", "Eagle 5"],
    answer: "Faucon Millenium",
    rationale: "Le Millennium Falcon est traduit par Faucon Millenium (ou Millénaire selon les versions, mais Millenium est le nom propre original)."
  },
  {
    id: 3,
    theme: "Films",
    text: "🪓 + 💡 + 🏨 . Quel film d'horreur culte est-ce ?",
    options: ["The Shining", "Psychose", "Vendredi 13", "Misery"],
    answer: "The Shining",
    rationale: "La hache de Jack Torrance, l'éclair de génie (shining) et l'hôtel Overlook.",
    isRebus: true
  },
  {
    id: 4,
    theme: "Films",
    text: "Dans 'Pulp Fiction', que contient la mallette que Jules et Vincent récupèrent ?",
    options: ["L'âme de Marsellus Wallace", "Des lingots d'or", "Le contenu n'est jamais révélé", "Les diamants de Reservoir Dogs"],
    answer: "Le contenu n'est jamais révélé",
    rationale: "C'est l'un des plus grands MacGuffins du cinéma : on ne voit jamais ce qu'il y a dedans, seulement une lueur dorée."
  },
  {
    id: 5,
    theme: "Films",
    text: "Qui a réalisé le film 'Interstellar' ?",
    options: ["Jonathan Nolan", "Denis Villeneuve", "Christopher Nolan", "Ridley Scott"],
    answer: "Christopher Nolan",
    rationale: "Christopher Nolan a réalisé ce chef-d'œuvre de science-fiction, co-écrit avec son frère Jonathan."
  },
  {
    id: 6,
    theme: "Films",
    text: "Dans 'Le Parrain', quelle fleur Don Corleone porte-t-il à la boutonnière lors du mariage ?",
    options: ["Un œillet rouge", "Une pivoine rouge", "Un coquelicot", "Une rose rouge"],
    answer: "Une rose rouge",
    rationale: "Vito Corleone porte une rose rouge classique sur son smoking lors du mariage de sa fille Connie."
  },
  {
    id: 7,
    theme: "Films",
    text: "🚢 + 🧊 + 🎻 + 💎 . Quel film est-ce ?",
    options: ["Titanic", "L'Aventure du Poséidon", "La Croisière suit son cours", "Ocean's Eleven"],
    answer: "Titanic",
    rationale: "Le paquebot, l'iceberg, l'orchestre qui joue jusqu'au bout et le Cœur de l'Océan.",
    isRebus: true
  },
  {
    id: 8,
    theme: "Films",
    text: "Dans 'Fight Club', quelle est la règle numéro 2 du Fight Club ?",
    options: ["Il est interdit de parler du Fight Club", "Si quelqu'un dit stop ou s'évanouit, le combat s'arrête", "Il est strictement interdit de parler du Fight Club", "Un seul combat à la fois"],
    answer: "Il est strictement interdit de parler du Fight Club",
    rationale: "La règle 1 et la règle 2 sont identiques pour souligner l'importance du secret."
  },
  {
    id: 9,
    theme: "Films",
    text: "Lequel de ces acteurs n'a JAMAIS incarné le Joker au cinéma (hors animation) ?",
    options: ["Barry Keoghan", "Ryan Gosling", "Jared Leto", "Cameron Monaghan"],
    answer: "Ryan Gosling",
    rationale: "Ryan Gosling n'a jamais joué le Joker. Barry Keoghan apparaît dans The Batman, Jared Leto dans Suicide Squad, et Cameron Monaghan dans la série Gotham (proche du cinéma)."
  },
  {
    id: 10,
    theme: "Films",
    text: "Dans 'Seven', quel est le péché capital représenté par la première victime ?",
    options: ["L'Envie", "La Paresse", "La Gourmandise", "L'Avarice"],
    answer: "La Gourmandise",
    rationale: "La première victime est un homme obèse forcé de manger jusqu'à ce que son estomac explose."
  },
  {
    id: 11,
    theme: "Films",
    text: "🍫 + 🏃‍♂️ + 🪶 + 🦐 . Quel film est-ce ?",
    options: ["Forrest Gump", "Charlie et la Chocolaterie", "Seul au Monde", "Big"],
    answer: "Forrest Gump",
    rationale: "La boîte de chocolats, la course à pied, la plume du début/fin et la pêche aux crevettes.",
    isRebus: true
  },
  {
    id: 12,
    theme: "Films",
    text: "Quel film détient le record du plus grand nombre d'Oscars (11), à égalité avec Titanic et Ben-Hur ?",
    options: ["Le Seigneur des Anneaux : La Communauté de l'Anneau", "Avatar", "Le Seigneur des Anneaux : Le Retour du Roi", "La Liste de Schindler"],
    answer: "Le Seigneur des Anneaux : Le Retour du Roi",
    rationale: "En 2004, le film a remporté les 11 Oscars pour lesquels il était nommé."
  },
  {
    id: 13,
    theme: "Films",
    text: "Dans 'Shutter Island', quelle est la fonction réelle de Teddy Daniels ?",
    options: ["Un Marshall des États-Unis", "Un ancien nazi infiltré", "Un patient de l'asile", "Le directeur de l'asile"],
    answer: "Un patient de l'asile",
    rationale: "Teddy Daniels est en réalité Andrew Laeddis, le 67ème patient de l'asile, vivant dans une psychose."
  },
  {
    id: 14,
    theme: "Films",
    text: "🃏 + 🔋 + 🕶️ + 💊 . Quel film est-ce ?",
    options: ["Matrix", "John Wick", "Inception", "The Dark Knight"],
    answer: "Matrix",
    rationale: "Le code (carte), l'énergie humaine (pile), les lunettes noires et les pilules rouge/bleue.",
    isRebus: true
  },
  {
    id: 15,
    theme: "Films",
    text: "Dans 'Psychose' d'Alfred Hitchcock, quel produit a été utilisé pour simuler le sang ?",
    options: ["Du coulis de fraise", "De la peinture à l'huile", "Du sirop de chocolat", "Du sang de porc"],
    answer: "Du sirop de chocolat",
    rationale: "Le film étant en noir et blanc, le sirop de chocolat (Bosco) avait la viscosité et le contraste parfaits."
  },

  // THEME: SERIES (28)
  {
    id: 16,
    theme: "Séries",
    text: "Dans la série 'Grimm', quel est le nom exact de la catégorie de Wesen à laquelle appartient Monroe, l'ami de Nick ?",
    options: ["Wieder Blutbad", "Bauerschwein", "Blutbad", "Fuchsbau"],
    answer: "Blutbad",
    rationale: "Monroe est un Blutbad, une créature semblable à un loup-garou."
  },
  {
    id: 17,
    theme: "Séries",
    text: "Dans 'Hawaii 5-0' (remake), quel est le grade exact de Steve McGarrett dans la Navy avant de diriger l'unité spéciale ?",
    options: ["Commander", "Lieutenant-Commander", "Captain", "Lieutenant"],
    answer: "Lieutenant-Commander",
    rationale: "Steve McGarrett est un Lieutenant-Commander des Navy SEALs."
  },
  {
    id: 18,
    theme: "Séries",
    text: "🧊 + 🚚 + 🔪 + 🩸 . Quelle série de Showtime est-ce ?",
    options: ["Dexter", "Six Feet Under", "Barry", "Hannibal"],
    answer: "Dexter",
    rationale: "Le camion de glace (Ice Truck Killer), les couteaux et le sang (expert en traces de sang).",
    isRebus: true
  },
  {
    id: 19,
    theme: "Séries",
    text: "Dans la telenovela culte 'Yo soy Betty, la fea', quel est le nom de l'entreprise où travaille l'héroïne ?",
    options: ["Terramoda", "EcoModa", "V&M Fashion", "Conceptos"],
    answer: "EcoModa",
    rationale: "Betty travaille chez EcoModa, une entreprise de mode dirigée par Armando Mendoza."
  },
  {
    id: 20,
    theme: "Séries",
    text: "Dans 'Game of Thrones', comment s'appelle l'épée en acier valyrien offerte à Jon Snow par Jeor Mormont ?",
    options: ["Glace (Ice)", "Grand-Griffe (Longclaw)", "Féale (Oathkeeper)", "Aiguille (Needle)"],
    answer: "Grand-Griffe (Longclaw)",
    rationale: "Longclaw est l'épée ancestrale de la Maison Mormont, dont le pommeau a été changé en loup pour Jon."
  },
  {
    id: 21,
    theme: "Séries",
    text: "Quel est le nom du personnage principal de la série 'Marimar' (telenovela avec Thalía) ?",
    options: ["Marimar Aldama", "Marimar Pérez", "Marimar Santibáñez", "Marimar Del Olmo"],
    answer: "Marimar Pérez",
    rationale: "Marimar Pérez est le nom de la jeune fille pauvre qui vit sur la plage."
  },
  {
    id: 22,
    theme: "Séries",
    text: "Dans 'Breaking Bad', quel est le premier ingrédient chimique que Walter White vole au lycée pour cuisiner ?",
    options: ["Masques à gaz", "Méthylamine", "Ballons de fond rond", "Acide fluorhydrique"],
    answer: "Ballons de fond rond",
    rationale: "Il commence par voler du matériel de laboratoire, notamment des ballons de fond rond en verre borosilicaté."
  },
  {
    id: 23,
    theme: "Séries",
    text: "🧪 + 🕶️ + 🎩 + 🏜️ . Quelle série est-ce ?",
    options: ["Breaking Bad", "Better Call Saul", "Narcos", "Ozark"],
    answer: "Breaking Bad",
    rationale: "La chimie, les lunettes de Heisenberg, son chapeau et le désert du Nouveau-Mexique.",
    isRebus: true
  },
  {
    id: 24,
    theme: "Séries",
    text: "Dans 'Hawaii 5-0', que signifie le '5-0' dans le nom de l'unité ?",
    options: ["Le code radio pour 'Urgence'", "Les 5 membres originaux", "Le 50ème État des USA", "La vitesse maximale sur l'île"],
    answer: "Le 50ème État des USA",
    rationale: "Hawaii est devenu le 50ème État des États-Unis en 1959."
  },
  {
    id: 25,
    theme: "Séries",
    text: "Dans 'Grimm', quel objet ancestral Nick et ses alliés cherchent-ils à reconstituer grâce aux 7 clés des croisés ?",
    options: ["Une épée capable de tuer tous les Wesen", "Un bâton de bois aux pouvoirs curatifs", "Un livre contenant l'origine des Grimm", "Un coffre rempli d'or templier"],
    answer: "Un bâton de bois aux pouvoirs curatifs",
    rationale: "Les clés mènent à un trésor caché par les ancêtres Grimm : un bâton de bois miraculeux."
  },
  {
    id: 26,
    theme: "Séries",
    text: "Quelle telenovela brésilienne a connu un succès mondial avec l'histoire de Jade et Lucas ?",
    options: ["Avenida Brasil", "Le Clone (O Clone)", "India, A Love Story", "Terra Nostra"],
    answer: "Le Clone (O Clone)",
    rationale: "O Clone mélange culture marocaine, clonage humain et addiction."
  },
  {
    id: 27,
    theme: "Séries",
    text: "Dans 'Sherlock' (BBC), quel est le instrument de musique dont joue Sherlock Holmes pour réfléchir ?",
    options: ["Le violoncelle", "Le piano", "Le violon", "La flûte traversière"],
    answer: "Le violon",
    rationale: "Sherlock joue du violon pour s'aider à résoudre des énigmes complexes."
  },
  {
    id: 28,
    theme: "Séries",
    text: "♟️ + 💊 + 🇷🇺 + 👑 . Quelle mini-série Netflix est-ce ?",
    options: ["Le Jeu de la Dame", "The Crown", "Chernobyl", "Peaky Blinders"],
    answer: "Le Jeu de la Dame",
    rationale: "Les échecs, les pilules tranquillisantes, le tournoi en Russie et le titre de championne.",
    isRebus: true
  },
  {
    id: 29,
    theme: "Séries",
    text: "Dans 'La Casa de Papel', quel est le nom de code de la négociatrice qui rejoint plus tard les braqueurs ?",
    options: ["Stockholm", "Marseille", "Lisbonne", "Bogota"],
    answer: "Lisbonne",
    rationale: "Raquel Murillo devient Lisbonne après être tombée amoureuse du Professeur."
  },
  {
    id: 30,
    theme: "Séries",
    text: "Dans 'The Walking Dead', quelle est l'arme de prédilection de Michonne ?",
    options: ["Une arbalète", "Un revolver Colt Python", "Un katana", "Une batte de baseball"],
    answer: "Un katana",
    rationale: "Michonne est célèbre pour son habileté exceptionnelle au katana."
  },
  {
    id: 31,
    theme: "Séries",
    text: "Quelle est la particularité physique de l'héroïne dans la telenovela 'La Dona' ?",
    options: ["Elle a les yeux de deux couleurs différentes", "Elle a une cicatrice dans le dos", "Elle porte un tatouage de serpent", "Elle a perdu un doigt"],
    answer: "Elle a une cicatrice dans le dos",
    rationale: "Altagracia Sandoval porte une cicatrice, symbole de son passé traumatique."
  },
  {
    id: 32,
    theme: "Séries",
    text: "Dans 'Friends', combien de fois Ross Geller a-t-il été marié au total ?",
    options: ["4 fois", "2 fois", "3 fois", "5 fois"],
    answer: "3 fois",
    rationale: "Carol, Emily et Rachel (à Las Vegas)."
  },
  {
    id: 33,
    theme: "Séries",
    text: "🏰 + 🐉 + ❄️ + 🍷 . Quelle série épique est-ce ?",
    options: ["Game of Thrones", "House of the Dragon", "The Witcher", "Vikings"],
    answer: "Game of Thrones",
    rationale: "Le château de Westeros, les dragons de Daenerys, l'hiver qui vient et le vin de Tyrion.",
    isRebus: true
  },
  {
    id: 34,
    theme: "Séries",
    text: "Dans 'Stranger Things', quel jeu de plateau les enfants utilisent-ils pour expliquer le Monde à l'envers ?",
    options: ["Les Échecs", "Donjons et Dragons", "Le Monopoly", "Cluedo"],
    answer: "Donjons et Dragons",
    rationale: "Ils utilisent le plateau de D&D pour illustrer le concept de dimension parallèle (The Upside Down)."
  },
  {
    id: 35,
    theme: "Séries",
    text: "Dans 'The Boys', de quel produit les 'Supers' tirent-ils leurs pouvoirs ?",
    options: ["Le Sérum X", "La Substance 9", "Le Composé V", "L'Élixir Bleu"],
    answer: "Le Composé V",
    rationale: "Le Compound V est une substance chimique créée par Vought International."
  },
  {
    id: 36,
    theme: "Séries",
    text: "Quel acteur incarne le rôle principal de Danny Williams dans 'Hawaii 5-0' ?",
    options: ["Alex O'Loughlin", "Daniel Dae Kim", "Scott Caan", "Jorge Garcia"],
    answer: "Scott Caan",
    rationale: "Scott Caan joue le rôle de 'Danno' Williams."
  },
  {
    id: 37,
    theme: "Séries",
    text: "🪑 + 🎤 + 👑 + 💀 . Quelle série sur la monarchie britannique est-ce ?",
    options: ["The Crown", "Victoria", "Reign", "Les Tudors"],
    answer: "The Crown",
    rationale: "Le trône, les discours, la couronne et la mort des souverains.",
    isRebus: true
  },
  {
    id: 38,
    theme: "Séries",
    text: "Dans 'Grimm', comment appelle-t-on les humains qui peuvent voir les Wesen sans être eux-mêmes des Grimm ?",
    options: ["Les Grimmlings", "Les Wesen-Blick", "Les Kehrseite-Schlich-Kennen", "Les Zauberbiests"],
    answer: "Les Kehrseite-Schlich-Kennen",
    rationale: "C'est le terme exact pour les humains normaux 'au courant'."
  },
  {
    id: 39,
    theme: "Séries",
    text: "Quelle célèbre actrice de telenovela joue le rôle de Rogelio de la Vega dans la parodie 'Jane the Virgin' ?",
    options: ["William Levy", "Sebastian Rulli", "Jaime Camil", "David Zepeda"],
    answer: "Jaime Camil",
    rationale: "Jaime Camil est une star de telenovela dans la vraie vie également."
  },
  {
    id: 40,
    theme: "Séries",
    text: "Dans 'Peaky Blinders', quelle est la ville d'origine du clan Shelby ?",
    options: ["Liverpool", "Manchester", "Birmingham", "Londres"],
    answer: "Birmingham",
    rationale: "L'action se déroule principalement dans le quartier de Small Heath à Birmingham."
  },
  {
    id: 41,
    theme: "Séries",
    text: "Dans 'Tierra de Reyes', quel est le surnom que donne Flavio a Irina ( en vo )",
    options: ["Mi vida", "Amor", "Corazon", "Muneca"],
    answer: "Muneca",
    rationale: "Flavio appelle souvent Irina 'Muñeca' (poupée)."
  },
  {
    id: 42,
    theme: "Séries",
    text: "Dans la série 'Teresa', quel est l'objet symbolique qu'elle garde pour se rappeler son passé de pauvreté et sa haine de la misère ?",
    options: ["Un ours en peluche usé", "Une médaille en argent", "Une bague en plastique", "Un vieux carnet de notes"],
    answer: "Une bague en plastique",
    rationale: "Elle garde une bague bon marché pour ne jamais oublier d'où elle vient."
  },
  {
    id: 43,
    theme: "Séries",
    text: "Dans 'Más sabe el Diablo', quelles sont vos meilleurs ref sur Martín Acero (El Hierro) ?",
    options: ["Vous devez mimer"],
    answer: "Vous devez mimer",
    rationale: "C'est a moi de juger"
  },

  // THEME: DESSINS ANIMES (15)
  {
    id: 44,
    theme: "Dessins Animés",
    text: "Dans 'Les Simpson', quel est le numéro de série gravé sur le bras de l'imposteur qui se fait passer pour Seymour Skinner (Armando Barone) ?",
    options: ["74217", "90210", "24601", "12345"],
    answer: "24601",
    rationale: "C'est une référence au numéro de prisonnier de Jean Valjean dans Les Misérables."
  },
  {
    id: 45,
    theme: "Dessins Animés",
    text: "Dans 'Bob l'Éponge', quel est le nom exact de l'épisode où l'on voit pour la première fois le visage de la mère de Patrick Étoile ?",
    options: ["\"On a tous été des bébés\"", "\"Le nouveau Patrick\"", "\"Les parents de Patrick\"", "\"La boîte à secrets\""],
    answer: "\"Les parents de Patrick\"",
    rationale: "Dans cet épisode, Patrick croit que deux inconnus sont ses parents."
  },
  {
    id: 46,
    theme: "Dessins Animés",
    text: "👨‍👩‍👧‍👦 + 🕶️ + 🧥 + 🔎 . Quel dessin animé de Disney Channel est-ce ?",
    options: ["Phinéas et Ferb", "Kim Possible", "Souvenirs de Gravity Falls", "American Dragon"],
    answer: "Phinéas et Ferb",
    rationale: "La famille, Perry l'ornithorynque (agent secret) et les enquêtes.",
    isRebus: true
  },
  {
    id: 47,
    theme: "Dessins Animés",
    text: "Dans 'Avatar, le dernier maître de l'air', quel est le nom du premier maître du feu qui a enseigné l'art aux humains ?",
    options: ["Sozin", "Les Dragons (Ran et Shaw)", "Les Taupes-Blaireaux", "Le Soleil"],
    answer: "Les Dragons (Ran et Shaw)",
    rationale: "Les dragons sont les maîtres originels du feu."
  },
  {
    id: 48,
    theme: "Dessins Animés",
    text: "Dans 'Tom et Jerry', quel était le nom original de Tom dans le tout premier court-métrage de 1940 ?",
    options: ["Thomas", "Butch", "Jasper", "Lucky"],
    answer: "Jasper",
    rationale: "Dans 'Puss Gets the Boot', la maîtresse l'appelle Jasper."
  },
  {
    id: 49,
    theme: "Dessins Animés",
    text: "Quel est l'ingrédient secret exact de la 'Potion X' du Professeur Utonium dans les Supers Nanas ?",
    options: ["Du sucre, des épices et des tas de bonnes choses", "Du colorant bleu", "L'Agent Chimique X", "De l'acide sulfurique"],
    answer: "L'Agent Chimique X",
    rationale: "C'est l'ajout accidentel de l'Agent Chimique X qui donne leurs pouvoirs aux filles."
  },
  {
    id: 50,
    theme: "Dessins Animés",
    text: "Dans 'Scooby-Doo', quel est le vrai nom complet de Sammy ?",
    options: ["Samuel Rogers", "Norville Rogers", "Shaggy Rogers", "Silas Rogers"],
    answer: "Norville Rogers",
    rationale: "Sammy s'appelle en réalité Norville Rogers."
  },
  {
    id: 51,
    theme: "Dessins Animés",
    text: "🐕 + 🧪 + 🕶️ + 🧠 . Quel dessin animé de Cartoon Network est-ce ?",
    options: ["Le Laboratoire de Dexter", "Johnny Bravo", "Courage, le chien froussard", "Les Griffin"],
    answer: "Le Laboratoire de Dexter",
    rationale: "Le chien (parfois présent), les expériences, les lunettes de Dexter et son intelligence.",
    isRebus: true
  },
  {
    id: 52,
    theme: "Dessins Animés",
    text: "Dans 'South Park', combien de fois Kenny meurt-il réellement dans les 5 premières saisons ?",
    options: ["78 fois", "84 fois", "80 fois", "92 fois"],
    answer: "84 fois",
    rationale: "Kenny meurt dans presque chaque épisode des premières saisons."
  },
  {
    id: 53,
    theme: "Dessins Animés",
    text: "Dans 'Les Tortues Ninja' (1987), de quelle couleur est le bandeau de Slash, la fifth tortue (méchante) ?",
    options: ["Jaune", "Gris", "Noir", "Rose"],
    answer: "Noir",
    rationale: "Slash porte un bandeau noir dans la version originale."
  },
  {
    id: 54,
    theme: "Dessins Animés",
    text: "Dans 'Looney Tunes', quelle est la devise exacte inscrite sur le panneau que porte souvent Vil Coyote ?",
    options: ["ACME User", "Hungry (Affamé)", "Genius (Génie)", "Help (Aide)"],
    answer: "Genius (Génie)",
    rationale: "Il se présente souvent comme 'Wile E. Coyote, Super Genius'."
  },
  {
    id: 55,
    theme: "Dessins Animés",
    text: "🐱 + 🏎️ + 🔧 + 🏁 . Quel dessin animé rétro est-ce ?",
    options: ["Les Fous du Volant", "SWAT Kats", "Turbo", "Pole Position"],
    answer: "Les Fous du Volant",
    rationale: "Le chat (Satanas et Diabolo), les voitures, la mécanique et la course.",
    isRebus: true
  },
  {
    id: 56,
    theme: "Dessins Animés",
    text: "Dans 'Futurama', quelle est l'espèce exacte de Nibbler, l'animal de compagnie de Leela ?",
    options: ["Un Ver de l'espace", "Un Nibblonien", "Un Cyclope nain", "Un Oméga 3"],
    answer: "Un Nibblonien",
    rationale: "Nibbler appartient à la race des Nibbloniens, protecteurs de l'univers."
  },
  {
    id: 57,
    theme: "Dessins Animés",
    text: "Quel est le nom de la ville où se déroule l'action de 'Hé Arnold !' ?",
    options: ["Quahog", "Springfield", "Hillwood", "Oakhaven"],
    answer: "Hillwood",
    rationale: "Arnold vit à Hillwood, une ville inspirée de Seattle et New York."
  },
  {
    id: 58,
    theme: "Dessins Animés",
    text: "Dans 'Danny Fantôme', quel est le nom du portail qui sépare le monde des vivants du Royaume des Fantômes ?",
    options: ["La Zone Spectre", "La Faille d'Amity Park", "Le Portail Fenton", "Le Nexus"],
    answer: "Le Portail Fenton",
    rationale: "Ses parents, les Fenton, ont construit le Portail Fenton."
  },

  // THEME: ANIMES (15)
  {
    id: 59,
    theme: "Animes",
    text: "Dans 'One Piece', quel est le nom exact du fruit du démon mangé par Brook ?",
    options: ["Hito Hito no Mi", "Gomu Gomu no Mi", "Yomi Yomi no Mi", "Suke Suke no Mi"],
    answer: "Yomi Yomi no Mi",
    rationale: "Le fruit de la résurrection permet à son âme de revenir dans son corps."
  },
  {
    id: 60,
    theme: "Animes",
    text: "Dans 'Naruto Shippuden', quel est le nom du premier membre de l'Akatsuki à mourir officiellement au combat ?",
    options: ["Kakuzu", "Sasori", "Deidara", "Hidan"],
    answer: "Sasori",
    rationale: "Sasori est vaincu par Sakura et Chiyo au début de Shippuden."
  },
  {
    id: 61,
    theme: "Animes",
    text: "📔 + 🍎 + 🖊️ + 📓 . Quel anime est-ce ?",
    options: ["Death Note", "Code Geass", "Black Butler", "Monster"],
    answer: "Death Note",
    rationale: "Le carnet, les pommes de Ryuk et l'écriture des noms.",
    isRebus: true
  },
  {
    id: 62,
    theme: "Animes",
    text: "Dans 'L'Attaque des Titans', comment s'appelle le liquide que les membres du Bataillon d'exploration utilisent pour leurs lames ?",
    options: ["Gaz sous pression", "Acier ultra-durci", "Huile de fer", "La question est un piège : les lames n'utilisent pas de liquide"],
    answer: "La question est un piège : les lames n'utilisent pas de liquide",
    rationale: "C'est le dispositif de manoeuvre tridimensionnelle qui utilise du gaz, pas les lames."
  },
  {
    id: 63,
    theme: "Animes",
    text: "Dans 'Dragon Ball Z', quelle est la puissance de combat de Goku à son arrivée sur Namek (avant de combattre Commando Ginyu) ?",
    options: ["180 000", "5 000", "90 000", "1 000 000"],
    answer: "90 000",
    rationale: "Goku a atteint 90 000 grâce à son entraînement sous 100G."
  },
  {
    id: 64,
    theme: "Animes",
    text: "Quel est le nom du \"Vrai Nom\" d'Arale Norimaki dans 'Dr. Slump' ?",
    options: ["Prototype 01", "Robot-chan", "Arale Norimaki", "Elle n'en a pas"],
    answer: "Arale Norimaki",
    rationale: "C'est son nom officiel donné par Senbei Norimaki."
  },
  {
    id: 65,
    theme: "Animes",
    text: "Dans 'Hunter x Hunter', quel est le type de Nen de Kurapika lorsqu'il a les yeux écarlates ?",
    options: ["La Matérialisation", "Le Renforcement", "La Spécialisation (Emperor Time)", "La Transformation"],
    answer: "La Spécialisation (Emperor Time)",
    rationale: "Ses yeux écarlates lui permettent d'utiliser toutes les catégories de Nen à 100%."
  },
  {
    id: 66,
    theme: "Animes",
    text: "🎸 + 🤖 + 🛵 + 👓 . Quel anime expérimental est-ce ?",
    options: ["FLCL (Fooly Cooly)", "Cowboy Bebop", "Evangelion", "Akira"],
    answer: "FLCL (Fooly Cooly)",
    rationale: "La basse électrique, le robot Kanti, la Vespa de Haruko et les lunettes.",
    isRebus: true
  },
  {
    id: 67,
    theme: "Animes",
    text: "Dans 'Fullmetal Alchemist: Brotherhood', quel est le \"prix\" payé par Alphonse Elric lors de la transmutation humaine ratée ?",
    options: ["Sa jambe gauche", "Son bras droit", "Son corps tout entier", "Sa mémoire"],
    answer: "Son corps tout entier",
    rationale: "Alphonse a perdu son corps physique, son âme étant scellée dans une armure."
  },
  {
    id: 68,
    theme: "Animes",
    text: "Dans 'Demon Slayer', quelle est la couleur de la lame de Nichirin de Tanjiro Kamado ?",
    options: ["Rouge vif", "Bleue", "Noire", "Violette"],
    answer: "Noire",
    rationale: "Une lame noire est considérée comme rare et de mauvais augure."
  },
  {
    id: 70,
    theme: "Animes",
    text: "Quel est le numéro d'identification de Ray dans 'The Promised Neverland' ?",
    options: ["63194", "22194", "81194", "71194"],
    answer: "81194",
    rationale: "Ray porte le numéro 81194 sur son cou."
  },
  {
    id: 71,
    theme: "Animes",
    text: "🧚 + 👆 + 🗝️ + ❄️ . Quel anime est-ce ?",
    options: ["Fairy Tail", "Black Clover", "Seven Deadly Sins", "Magi"],
    answer: "Fairy Tail",
    rationale: "La fée, le signe de la guilde, les clés de Lucy et la magie de glace de Grey.",
    isRebus: true
  },
  {
    id: 72,
    theme: "Animes",
    text: "Dans 'Bleach', comment s'appelle le sabre (Zanpakuto) de Sosuke Aizen ?",
    options: ["Senbonzakura", "Zangetsu", "Kyoka Suigetsu", "Benihime"],
    answer: "Kyoka Suigetsu",
    rationale: "Son sabre possède le pouvoir de l'hypnose totale."
  },
  {
    id: 73,
    theme: "Animes",
    text: "Dans 'Neon Genesis Evangelion', quel est le nom de l'ordinateur central de la NERV composé de trois parties ?",
    options: ["ADAM", "LILITH", "MAGI", "GEHIRN"],
    answer: "MAGI",
    rationale: "Melchior, Balthazar et Casper forment le système MAGI."
  },
  {
    id: 74,
    theme: "Animes",
    text: "Dans 'Jojo's Bizarre Adventure : Stardust Crusaders', quel est le nom du Stand de Dio ?",
    options: ["Star Platinum", "Killer Queen", "The World", "Gold Experience"],
    answer: "The World",
    rationale: "The World (Za Warudo) peut arrêter le temps."
  },

  // BONUS: MCU (5)
  {
    id: 75,
    theme: "Bonus: MCU",
    text: "Dans Avengers: Infinity War, quel est le premier mot prononcé par Thanos à l'écran ?",
    options: ["Destiny", "Dread", "No", "I"],
    answer: "I",
    rationale: "Sa première réplique est : 'I know what it's like to lose...'"
  },
  {
    id: 76,
    theme: "Bonus: MCU",
    text: "Dans Guardians of the Galaxy, quel est le nom du courtier (The Broker) à qui Star-Lord tente de vendre l'Orbe sur Xandar ?",
    options: ["Bereet", "Rhomann Dey", "Il n'est jamais nommé", "Denarian Saal"],
    answer: "Il n'est jamais nommé",
    rationale: "Il est simplement crédité comme 'The Broker'."
  },
  {
    id: 77,
    theme: "Bonus: MCU",
    text: "Quelle est la désignation numérique exacte de l'univers principal du MCU selon la Terre-838 dans Doctor Strange in the Multiverse of Madness ?",
    options: ["Terre-199999", "Terre-161", "Terre-616", "Terre-818"],
    answer: "Terre-616",
    rationale: "Christine Palmer de l'univers 838 désigne l'univers principal comme le 616."
  },
  {
    id: 78,
    theme: "Bonus: MCU",
    text: "Dans Iron Man 2, quel est l'élément chimique que Tony Stark \"redécouvre\" pour remplacer le palladium ?",
    options: ["Le Vibranium", "Le Badassium", "Le Tesseractium", "Le nom n'est jamais cité"],
    answer: "Le nom n'est jamais cité",
    rationale: "Bien que Tony suggère 'Badassium' en plaisantant, l'élément n'est jamais nommé officiellement dans le film."
  },
  {
    id: 79,
    theme: "Bonus: MCU",
    text: "Qui est le seul personnage à avoir tué une version de lui-même à deux époques différentes dans Avengers: Endgame ?",
    options: ["Iron Man", "Nebula", "Captain America", "Thanos"],
    answer: "Nebula",
    rationale: "La Nebula de 2023 tue la Nebula de 2014."
  },

  // BONUS: DCEU (5)
  {
    id: 80,
    theme: "Bonus: DCEU",
    text: "Dans Zack Snyder's Justice League, quel est le nom de l'invasion ratée de Darkseid sur Terre il y a des millénaires ?",
    options: ["The First Age", "The Great War", "The Lesson", "The Unity"],
    answer: "The Lesson",
    rationale: "C'est ainsi que Darkseid se souvient de sa défaite face aux anciens héros de la Terre."
  },
  {
    id: 81,
    theme: "Bonus: DCEU",
    text: "Dans Man of Steel, quel est le nom du vaisseau scout kryptonien que Clark trouve dans l'Arctique ?",
    options: ["Black Zero", "Genesis Chamber", "Il n'a pas de nom spécifique", "H'Raka"],
    answer: "Il n'a pas de nom spécifique",
    rationale: "C'est simplement une nef de colonisation kryptonienne vieille de 20 000 ans."
  },
  {
    id: 82,
    theme: "Bonus: DCEU",
    text: "Dans Batman v Superman, combien de personnes Batman marque-t-il au fer rouge (Bat-brand) durant tout le film ?",
    options: ["1 personne", "3 personnes", "2 personnes", "5 personnes"],
    answer: "2 personnes",
    rationale: "Il marque le trafiquant au début et un autre criminel plus tard."
  },
  {
    id: 83,
    theme: "Bonus: DCEU",
    text: "Dans Suicide Squad (2016), quel est le nom du bar où les membres de la Task Force X s'arrêtent pour prendre un verre ?",
    options: ["The Iceberg Lounge", "Korlemann's", "The Alibi", "Oblivion Bar"],
    answer: "Korlemann's",
    rationale: "Ils s'arrêtent dans un bar abandonné nommé Korlemann's."
  },
  {
    id: 84,
    theme: "Bonus: DCEU",
    text: "Quel est l'ancien métier de Silas Stone (le père de Cyborg) au sein de S.T.A.R. Labs avant de devenir directeur ?",
    options: ["Expert en balistique", "Spécialiste en propulsion", "Neurochirurgien", "Linguiste et expert en artefacts"],
    answer: "Linguiste et expert en artefacts",
    rationale: "Il a été engagé pour étudier les Mother Boxes en raison de son expertise."
  }
];
