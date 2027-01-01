export const BRIGADE_MEMBERS = [
  { name: "Cmoi", role: "premium" },
  { name: "Detective", role: "premium" },
  { name: "Estellebou", role: "premium" },
  { name: "Sabou", role: "premium" },
  { name: "Youss", role: "simple" }
];

export const CATEGORIES = [
  {
    id: "geographie",
    name: "Géographie",
    icon: "earth"
  },
  {
    id: "histoire",
    name: "Histoire",
    icon: "landmark"
  },
  {
    id: "sciences",
    name: "Sciences",
    icon: "flask"
  },
  {
    id: "gastronomie",
    name: "Gastronomie & Cuisine",
    icon: "utensils"
  },
  {
    id: "culture",
    name: "Cinéma & Culture",
    icon: "film"
  },
  {
    id: "sport",
    name: "Sport & Exploits",
    icon: "trophy"
  }
];

export const QUIZZES = [
  // ===================== GÉOGRAPHIE =====================
  {
    id: "capitales-fleuves-monde",
    categoryId: "geographie",
    title: "Capitales et Fleuves du Monde",
    description: "Saurez-vous situer ces grandes métropoles et cours d'eau ?",
    difficulty: "Facile",
    questions: [
      {
        question: "Quelle est la capitale de l'Australie ?",
        options: ["Sydney", "Melbourne", "Canberra", "Brisbane"],
        correctIndex: 2,
        explanation: "Canberra a été choisie comme capitale fédérale en 1908 afin de départager Sydney et Melbourne."
      },
      {
        question: "Quel fleuve traverse la ville du Caire en Égypte ?",
        options: ["Le Tigre", "Le Nil", "Le Zambèze", "Le Congo"],
        correctIndex: 1,
        explanation: "Le Nil traverse Le Caire avant de former un vaste delta se jetant dans la mer Méditerranée."
      },
      {
        question: "Quelle est la capitale du Canada ?",
        options: ["Toronto", "Montréal", "Vancouver", "Ottawa"],
        correctIndex: 3,
        explanation: "Ottawa, située en Ontario au bord de la rivière des Outaouais, est la capitale fédérale du Canada."
      },
      {
        question: "Quel grand fleuve européen traverse Vienne, Bratislava, Budapest et Belgrade ?",
        options: ["Le Rhin", "Le Danube", "La Loire", "L'Elbe"],
        correctIndex: 1,
        explanation: "Le Danube est le deuxième plus long fleuve d'Europe et traverse quatre capitales nationales."
      },
      {
        question: "Dans quel pays se trouve l'embouchure du fleuve Amazone ?",
        options: ["Le Pérou", "La Colombie", "Le Brésil", "L'Argentine"],
        correctIndex: 2,
        explanation: "L'Amazone prend sa source dans les Andes péruviennes et se jette dans l'océan Atlantique au nord du Brésil."
      }
    ]
  },
  {
    id: "merveilles-pays-europe",
    categoryId: "geographie",
    title: "Merveilles & Pays d'Europe",
    description: "Montagnes, îles, détroits et frontières du Vieux Continent.",
    difficulty: "Moyen",
    questions: [
      {
        question: "Quel est le point culminant de l'Union européenne ?",
        options: ["Le mont Blanc", "Le mont Elbrouz", "Le Cervin", "Le mont Olympe"],
        correctIndex: 0,
        explanation: "Avec environ 4 805 m d'altitude, le mont Blanc est le sommet le plus élevé d'Europe occidentale et de l'Union européenne."
      },
      {
        question: "Quel détroit sépare l'Espagne du Maroc ?",
        options: ["Le détroit du Bosphore", "Le détroit de Messine", "Le détroit de Gibraltar", "Le pas de Calais"],
        correctIndex: 2,
        explanation: "Le détroit de Gibraltar relie la mer Méditerranée à l'océan Atlantique sur une largeur minimale d'environ 14 km."
      },
      {
        question: "Quelle est la plus grande île de la mer Méditerranée ?",
        options: ["La Sardaigne", "La Corse", "La Crète", "La Sicile"],
        correctIndex: 3,
        explanation: "La Sicile couvre environ 25 711 km², devançant la Sardaigne et Chypre."
      },
      {
        question: "Quelle capitale européenne est traversée par la rivière Vltava ?",
        options: ["Prague", "Varsovie", "Ljubljana", "Bucarest"],
        correctIndex: 0,
        explanation: "La Vltava serpente au cœur de Prague, notamment sous le célèbre pont Charles."
      },
      {
        question: "Quel pays européen est surnommé le « pays des mille lacs » ?",
        options: ["La Norvège", "La Finlande", "L'Estonie", "La Suisse"],
        correctIndex: 1,
        explanation: "La Finlande compte en réalité plus de 180 000 lacs répartis sur l'ensemble de son territoire."
      }
    ]
  },

  // ===================== HISTOIRE =====================
  {
    id: "grandes-dates-france",
    categoryId: "histoire",
    title: "Les Grandes Dates de France",
    description: "Testez vos connaissances sur les événements majeurs de l'Histoire de France.",
    difficulty: "Facile",
    questions: [
      {
        question: "En quelle année a eu lieu la prise de la Bastille ?",
        options: ["1776", "1789", "1799", "1804"],
        correctIndex: 1,
        explanation: "Le 14 juillet 1789, la prise de la Bastille marque le début symbolique de la Révolution française."
      },
      {
        question: "Quel roi de France est surnommé le « Roi-Soleil » ?",
        options: ["François Ier", "Henri IV", "Louis XIV", "Louis XVI"],
        correctIndex: 2,
        explanation: "Louis XIV a régné 72 ans (1643-1715) et a fait construire le château de Versailles."
      },
      {
        question: "En quelle année Charlemagne a-t-il été couronné empereur à Rome ?",
        options: ["496", "732", "800", "987"],
        correctIndex: 2,
        explanation: "Charlemagne a été couronné empereur d'Occident par le pape Léon III le 25 décembre 800."
      },
      {
        question: "Quel événement historique s'est déroulé le 11 novembre 1918 ?",
        options: [
          "La libération de Paris",
          "L'armistice de la Première Guerre mondiale",
          "La création de la Ve République",
          "La signature du traité de Rome"
        ],
        correctIndex: 1,
        explanation: "L'armistice signé à Rethondes met fin aux combats de la Première Guerre mondiale le 11 novembre 1918."
      },
      {
        question: "Qui a promulgué l'édit de Nantes en 1598 pour mettre fin aux guerres de Religion ?",
        options: ["Henri IV", "Louis XIII", "Charles IX", "Philippe le Bel"],
        correctIndex: 0,
        explanation: "Henri IV signe l'édit de Nantes en avril 1598, accordant la liberté de culte aux protestants."
      }
    ]
  },
  {
    id: "civilisations-antiques",
    categoryId: "histoire",
    title: "Civilisations Antiques",
    description: "De l'Égypte pharaonique à l'Empire romain, revivez l'Antiquité.",
    difficulty: "Moyen",
    questions: [
      {
        question: "Dans quelle ville antique se dressait le célèbre phare considéré comme l'une des Sept Merveilles du monde ?",
        options: ["Athènes", "Carthage", "Alexandrie", "Babylone"],
        correctIndex: 2,
        explanation: "Le phare d'Alexandrie fut bâti au IIIe siècle av. J.-C. sur l'île de Pharos, en Égypte."
      },
      {
        question: "Quel chef militaire carthaginois a traversé les Alpes avec des éléphants en 218 av. J.-C. ?",
        options: ["Scipion l'Africain", "Hannibal Barca", "Jules César", "Alexandre le Grand"],
        correctIndex: 1,
        explanation: "Lors de la deuxième guerre punique, Hannibal Barca mène son armée d'Hispanie jusqu'en Italie par les Alpes."
      },
      {
        question: "Quelle écriture ancienne a été déchiffrée par Jean-François Champollion en 1822 ?",
        options: ["Le cunéiforme", "Les hiéroglyphes égyptiens", "Le linéaire B", "L'alphabet phénicien"],
        correctIndex: 1,
        explanation: "Grâce à la pierre de Rosette, Champollion perce le système phonétique et idéographique des hiéroglyphes."
      },
      {
        question: "Quel empereur romain a fait construire le célèbre mur traversant le nord de l'actuelle Angleterre ?",
        options: ["Auguste", "Néron", "Hadrien", "Constantin"],
        correctIndex: 2,
        explanation: "Édifié à partir de 122 apr. J.-C., le mur d'Hadrien marquait la frontière nord de la Bretagne romaine."
      },
      {
        question: "Dans quelle cité grecque la démocratie directe s'est-elle développée au Ve siècle av. J.-C. ?",
        options: ["Sparte", "Athènes", "Corinthe", "Thèbes"],
        correctIndex: 1,
        explanation: "Sous l'impulsion de Clisthène puis de Périclès, les citoyens athéniens votaient directement les lois à l'Ecclésia."
      }
    ]
  },

  // ===================== SCIENCES =====================
  {
    id: "exploration-spatiale-physique",
    categoryId: "sciences",
    title: "Exploration Spatiale & Physique",
    description: "Des planètes aux lois fondamentales de l'univers.",
    difficulty: "Moyen",
    questions: [
      {
        question: "Quelle est la planète la plus proche du Soleil ?",
        options: ["Vénus", "Mercure", "Mars", "Terre"],
        correctIndex: 1,
        explanation: "Mercure orbite à environ 58 millions de kilomètres du Soleil, ce qui en fait la planète la plus interne."
      },
      {
        question: "Quelle est la vitesse approximative de la lumière dans le vide ?",
        options: ["30 000 km/s", "150 000 km/s", "300 000 km/s", "1 000 000 km/s"],
        correctIndex: 2,
        explanation: "La vitesse de la lumière dans le vide est exactement de 299 792 458 m/s, soit près de 300 000 km/s."
      },
      {
        question: "En quelle année la mission Apollo 11 a-t-elle permis les premiers pas humains sur la Lune ?",
        options: ["1961", "1965", "1969", "1972"],
        correctIndex: 2,
        explanation: "Neil Armstrong et Buzz Aldrin ont marché sur la Lune le 21 juillet 1969 (heure française)."
      },
      {
        question: "Quel élément chimique a pour symbole « Au » dans le tableau périodique ?",
        options: ["L'argent", "L'aluminium", "L'argon", "L'or"],
        correctIndex: 3,
        explanation: "Le symbole Au provient du latin « aurum », qui désigne l'or."
      },
      {
        question: "Quelle force maintient les planètes en orbite autour du Soleil ?",
        options: [
          "La force électromagnétique",
          "La gravitation",
          "L'interaction nucléaire forte",
          "La poussée d'Archimède"
        ],
        correctIndex: 1,
        explanation: "Décrite par Isaac Newton puis par la relativité générale d'Einstein, la gravitation régit le mouvement des astres."
      }
    ]
  },
  {
    id: "corps-humain-biologie",
    categoryId: "sciences",
    title: "Le Corps Humain & Biologie",
    description: "Organes, cellules et mécanismes fascinants du vivant.",
    difficulty: "Facile",
    questions: [
      {
        question: "Combien d'os compte environ le squelette d'un être humain adulte ?",
        options: ["106", "206", "306", "406"],
        correctIndex: 1,
        explanation: "Le squelette humain adulte compte 206 os, contre environ 270 à la naissance avant certaines fusions osseuses."
      },
      {
        question: "Quel organe est responsable du pompage du sang dans tout le corps ?",
        options: ["Le foie", "Les poumons", "Le cœur", "Les reins"],
        correctIndex: 2,
        explanation: "Le cœur est un muscle creux qui bat environ 100 000 fois par jour pour assurer la circulation sanguine."
      },
      {
        question: "Quel pigment donne sa couleur verte aux feuilles des plantes ?",
        options: ["La mélanine", "L'hémoglobine", "La chlorophylle", "La kératine"],
        correctIndex: 2,
        explanation: "La chlorophylle absorbe l'énergie lumineuse indispensable à la photosynthèse."
      },
      {
        question: "Quelle molécule porte l'information génétique dans nos cellules ?",
        options: ["L'ADN", "L'insuline", "Le glucose", "Le collagène"],
        correctIndex: 0,
        explanation: "L'acide désoxyribonucléique (ADN) forme une double hélice contenant le patrimoine génétique."
      },
      {
        question: "Quel est le plus grand organe du corps humain ?",
        options: ["Le cerveau", "Le foie", "La peau", "L'intestin grêle"],
        correctIndex: 2,
        explanation: "La peau représente environ 1,5 à 2 m² de surface chez l'adulte et assure une barrière protectrice essentielle."
      }
    ]
  },

  // ===================== GASTRONOMIE & CUISINE =====================
  {
    id: "specialites-regionales-france",
    categoryId: "gastronomie",
    title: "Spécialités Régionales de France",
    description: "Un tour de France gourmand des plats emblématiques et terroirs.",
    difficulty: "Facile",
    questions: [
      {
        question: "De quelle ville française la bouillabaisse est-elle originaire ?",
        options: ["Nice", "Marseille", "Bordeaux", "La Rochelle"],
        correctIndex: 1,
        explanation: "La bouillabaisse est une soupe de poissons de roche emblématique de Marseille et de la Provence."
      },
      {
        question: "Quel fromage est traditionnellement utilisé pour préparer un aligot de l'Aubrac ?",
        options: ["Le comté", "La tome fraîche de Laguiole", "Le roquefort", "Le munster"],
        correctIndex: 1,
        explanation: "L'aligot associe purée de pommes de terre, ail et tome fraîche d'Aubrac pour obtenir sa texture filante."
      },
      {
        question: "Quelle région est le berceau du kouign-amann ?",
        options: ["La Normandie", "La Bretagne", "L'Alsace", "La Savoie"],
        correctIndex: 1,
        explanation: "Le kouign-amann (« gâteau au beurre » en breton) a été inventé à Douarnenez dans le Finistère."
      },
      {
        question: "Quels sont les trois ingrédients de base d'une quiche lorraine traditionnelle ?",
        options: [
          "Lardons, œufs, crème fraîche",
          "Saumon, poireaux, béchamel",
          "Tomates, mozzarella, basilic",
          "Champignons, poulet, moutarde"
        ],
        correctIndex: 0,
        explanation: "La recette traditionnelle lorraine garnit une pâte brisée d'une migaine (œufs + crème) et de lardons fumés."
      },
      {
        question: "Dans quelle région déguste-t-on le cassoulet de Castelnaudary ?",
        options: ["L'Occitanie", "Les Hauts-de-France", "La Bourgogne", "La Corse"],
        correctIndex: 0,
        explanation: "Castelnaudary, dans l'Aude (Occitanie), revendique le titre de capitale mondiale du cassoulet."
      }
    ]
  },
  {
    id: "techniques-secrets-chef",
    categoryId: "gastronomie",
    title: "Techniques & Secrets de Chef",
    description: "Vocabulaire de brigade, cuissons et sauces mères de la haute cuisine.",
    difficulty: "Difficile",
    questions: [
      {
        question: "En cuisine, que signifie « ciseler » un oignon ou une échalote ?",
        options: [
          "Le cuire à la vapeur douce",
          "Le couper en très petits dés réguliers",
          "Le faire caraméliser au sucre",
          "Le plonger dans l'eau glacée"
        ],
        correctIndex: 1,
        explanation: "Ciseler un oignon consiste à l'inciser finement puis à le trancher pour obtenir de minuscules dés."
      },
      {
        question: "Qu'est-ce qu'un « roux » en gastronomie française ?",
        options: [
          "Un mélange à parts égales de beurre et de farine cuit ensemble",
          "Une réduction de vin rouge et d'échalotes",
          "Un caramel déglacé à la crème",
          "Un bouillon de légumes clarifié"
        ],
        correctIndex: 0,
        explanation: "Le roux (blanc, blond ou brun selon le temps de cuisson) sert à lier des sauces comme la béchamel ou le velouté."
      },
      {
        question: "Que veut dire « déglacer » une poêle après avoir saisi une viande ?",
        options: [
          "Refroidir la poêle avec des glaçons",
          "Dissoudre les sucs caramélisés au fond avec un liquide",
          "Retirer l'excédent de graisse au papier absorbant",
          "Saupoudrer de sucre glace avant d'enfourner"
        ],
        correctIndex: 1,
        explanation: "Déglacer avec du vin, du bouillon ou du vinaigre récupère tous les arômes des sucs de cuisson pour créer un jus."
      },
      {
        question: "Quelle taille de coupe désigne la « brunoise » ?",
        options: [
          "De longs bâtonnets fins de 4 cm",
          "De minuscules dés d'environ 2 mm de côté",
          "Des rondelles épaisses en biseau",
          "Des quartiers grossiers pour un pot-au-feu"
        ],
        correctIndex: 1,
        explanation: "La brunoise s'obtient en taillant d'abord les légumes en julienne puis en petits cubes réguliers de 2 mm."
      },
      {
        question: "Dans une brigade de cuisine classique, qui dirige le poste des sauces et viandes ?",
        options: ["Le garde-manger", "Le saucier", "L'entremettier", "Le pâtissier"],
        correctIndex: 1,
        explanation: "Le saucier est l'un des chefs de partie les plus prestigieux, chargé des fonds, sauces et cuissons de viandes."
      }
    ]
  },

  // ===================== CINÉMA & CULTURE =====================
  {
    id: "classiques-septieme-art",
    categoryId: "culture",
    title: "Classiques du 7e Art",
    description: "Réalisateurs cultes, palmes d'or et films inoubliables.",
    difficulty: "Moyen",
    questions: [
      {
        question: "Qui a réalisé le film « Le Fabuleux Destin d'Amélie Poulain » (2001) ?",
        options: ["Luc Besson", "Jean-Pierre Jeunet", "Cédric Klapisch", "Michel Gondry"],
        correctIndex: 1,
        explanation: "Jean-Pierre Jeunet a réalisé ce succès mondial porté par Audrey Tautou et la musique de Yann Tiersen."
      },
      {
        question: "Quel studio japonais d'animation a créé « Le Voyage de Chihiro » ?",
        options: ["Toei Animation", "Studio Ghibli", "Madhouse", "Kyoto Animation"],
        correctIndex: 1,
        explanation: "Réalisé par Hayao Miyazaki au sein du Studio Ghibli, le film a remporté l'Oscar du meilleur film d'animation."
      },
      {
        question: "Quelle distinction majeure est remise chaque année au Festival de Cannes ?",
        options: ["Le Lion d'or", "L'Ours d'or", "La Palme d'or", "Le César d'honneur"],
        correctIndex: 2,
        explanation: "La Palme d'or récompense le meilleur film de la compétition officielle du Festival de Cannes depuis 1955."
      },
      {
        question: "Dans le film « Retour vers le futur », quelle voiture est transformée en machine à voyager dans le temps ?",
        options: ["Une Ford Mustang", "Une DeLorean DMC-12", "Une Chevrolet Corvette", "Une Porsche 911"],
        correctIndex: 1,
        explanation: "Le professeur Emmett Brown équipe une DeLorean DMC-12 d'un convecteur temporel."
      },
      {
        question: "Quel duo d'acteurs français partage l'affiche d'« Intouchables » (2011) ?",
        options: [
          "Jean Dujardin et Gilles Lellouche",
          "François Cluzet et Omar Sy",
          "Vincent Cassel et Romain Duris",
          "Dany Boon et Kad Merad"
        ],
        correctIndex: 1,
        explanation: "François Cluzet et Omar Sy ont conquis près de 20 millions de spectateurs en France dans ce film d'Olivier Nakache et Éric Toledano."
      }
    ]
  },
  {
    id: "musique-chefs-oeuvre",
    categoryId: "culture",
    title: "Musique & Chefs-d'Œuvre",
    description: "Compositeurs classiques, instruments et tubes internationaux.",
    difficulty: "Moyen",
    questions: [
      {
        question: "Quel compositeur a écrit les célèbres « Quatre Saisons » ?",
        options: ["Jean-Sébastien Bach", "Antonio Vivaldi", "Wolfgang Amadeus Mozart", "Frédéric Chopin"],
        correctIndex: 1,
        explanation: "Les Quatre Saisons sont un ensemble de quatre concertos pour violon publiés par Vivaldi en 1725."
      },
      {
        question: "Combien de cordes possède une guitare classique standard ?",
        options: ["4", "5", "6", "8"],
        correctIndex: 2,
        explanation: "Une guitare classique standard possède 6 cordes accordées en Mi, La, Ré, Sol, Si, Mi."
      },
      {
        question: "Quel groupe britannique a sorti l'album mythique « Abbey Road » en 1969 ?",
        options: ["The Rolling Stones", "Pink Floyd", "The Beatles", "Queen"],
        correctIndex: 2,
        explanation: "Abbey Road est le onzième album studio des Beatles, célèbre aussi pour sa pochette sur un passage piéton londonien."
      },
      {
        question: "Quel artiste français a composé « La Vie en rose » (paroles d'Édith Piaf) ?",
        options: ["Louiguy", "Serge Gainsbourg", "Charles Aznavour", "Jacques Brel"],
        correctIndex: 0,
        explanation: "Édith Piaf a écrit les paroles de « La Vie en rose » sur une musique composée par Louiguy en 1945."
      },
      {
        question: "Dans un orchestre symphonique, à quelle famille appartient le hautbois ?",
        options: ["Les cuivres", "Les cordes frottées", "Les bois", "Les percussions"],
        correctIndex: 2,
        explanation: "Le hautbois est un instrument à vent de la famille des bois, doté d'une anche double."
      }
    ]
  },

  // ===================== SPORT & EXPLOITS =====================
  {
    id: "legendes-olympiques",
    categoryId: "sport",
    title: "Légendes Olympiques",
    description: "Records historiques, villes hôtes et grands champions des Jeux.",
    difficulty: "Moyen",
    questions: [
      {
        question: "Dans quelle ville se sont déroulés les premiers Jeux olympiques modernes en 1896 ?",
        options: ["Paris", "Londres", "Athènes", "Rome"],
        correctIndex: 2,
        explanation: "Impulsés par Pierre de Coubertin, les premiers Jeux modernes ont eu lieu à Athènes en avril 1896."
      },
      {
        question: "Combien d'anneaux entrelacés composent le drapeau olympique ?",
        options: ["4", "5", "6", "7"],
        correctIndex: 1,
        explanation: "Les cinq anneaux (bleu, jaune, noir, vert et rouge) symbolisent l'union des cinq continents."
      },
      {
        question: "Quel nageur américain détient le record absolu du nombre de médailles olympiques (28) ?",
        options: ["Mark Spitz", "Ian Thorpe", "Michael Phelps", "Caeleb Dressel"],
        correctIndex: 2,
        explanation: "Michael Phelps a remporté 28 médailles olympiques, dont 23 en or, entre 2004 et 2016."
      },
      {
        question: "Quel judoka français a remporté cinq médailles d'or olympiques (individuelles et par équipes) ?",
        options: ["David Douillet", "Teddy Riner", "Lucie Décosse", "Clarisse Agbegnenou"],
        correctIndex: 1,
        explanation: "Teddy Riner a complété son palmarès exceptionnel lors des Jeux de Paris 2024."
      },
      {
        question: "Quelle est la distance officielle d'un marathon olympique ?",
        options: ["40,000 km", "42,195 km", "45,500 km", "50,000 km"],
        correctIndex: 1,
        explanation: "Fixée à 42,195 km depuis les Jeux de Londres 1908, la distance relie symboliquement Marathon à Athènes."
      }
    ]
  },
  {
    id: "football-coupes-du-monde",
    categoryId: "sport",
    title: "Football & Coupes du Monde",
    description: "Buts de légende, finales mémorables et palmarès mondial.",
    difficulty: "Facile",
    questions: [
      {
        question: "En quelles années l'équipe de France masculine de football a-t-elle remporté la Coupe du monde ?",
        options: ["1994 et 2014", "1998 et 2018", "2000 et 2016", "1998 et 2022"],
        correctIndex: 1,
        explanation: "Les Bleus ont décroché leurs deux étoiles en 1998 (face au Brésil) puis en 2018 (face à la Croatie)."
      },
      {
        question: "Quel pays détient le record du plus grand nombre de Coupes du monde remportées (5) ?",
        options: ["L'Allemagne", "L'Italie", "L'Argentine", "Le Brésil"],
        correctIndex: 3,
        explanation: "Le Brésil s'est imposé en 1958, 1962, 1970, 1994 et 2002."
      },
      {
        question: "Quel pays a organisé et remporté la toute première Coupe du monde en 1930 ?",
        options: ["L'Uruguay", "Le Brésil", "L'Italie", "La France"],
        correctIndex: 0,
        explanation: "L'Uruguay a battu l'Argentine 4-2 en finale à Montevideo en juillet 1930."
      },
      {
        question: "Combien de joueurs d'une même équipe sont présents sur le terrain au coup d'envoi d'un match officiel ?",
        options: ["9", "10", "11", "12"],
        correctIndex: 2,
        explanation: "Chaque équipe aligne 11 joueurs au coup d'envoi, dont un gardien de but."
      },
      {
        question: "Quel joueur a inscrit un triplé lors de la finale de la Coupe du monde 2022 ?",
        options: ["Lionel Messi", "Kylian Mbappé", "Antoine Griezmann", "Julián Álvarez"],
        correctIndex: 1,
        explanation: "Kylian Mbappé a marqué trois buts lors de la finale Argentine-France de décembre 2022, rejoignant Geoff Hurst (1966)."
      }
    ]
  }
];
