window.RAIDA_RAW = (window.RAIDA_RAW || []);
window.RAIDA_RAW.push({
 "name": "اللغة الفرنسية",
 "icon": "🇫🇷",
 "accent": "#1f7a8c",
 "soft": "#e2f2f4",
 "lang": "fr",
 "note": "évaluations périodiques · contrôle 2026",
 "id": "french",
 "models": [
  {
   "id": "fr-core-1",
   "num": 1,
   "title": "Modèle 1",
   "subtitle": "Évaluation périodique · Période 1",
   "group": "Évaluations périodiques",
   "sections": [
    {
     "code": "LC1",
     "title": "Lire et comprendre des mots et des phrases simples.",
     "points": 6.0,
     "blocks": [
      {
       "t": "note",
       "text": "Item 1. Relie chaque mot à l’image qui correspond (tape l’image, puis le mot) :",
       "dir": "ltr",
       "id": "fr-core-1-b1"
      },
      {
       "t": "link",
       "prompt": "Relie.",
       "left": [
        "🧥",
        "🚲",
        "🧸",
        "🐟"
       ],
       "right": [
        "Un ours",
        "Un manteau",
        "Un poisson",
        "Un vélo"
       ],
       "answer": [
        1,
        3,
        0,
        2
       ],
       "points": 4,
       "dir": "ltr",
       "id": "fr-core-1-b2"
      },
      {
       "t": "note",
       "text": "Item 2. Lis les phrases et choisis le numéro sous l’image correspondante :",
       "dir": "ltr",
       "id": "fr-core-1-b3"
      },
      {
       "t": "fill",
       "prompt": "___",
       "answers": [
        "4"
       ],
       "points": 1,
       "numeric": false,
       "dir": "ltr",
       "id": "fr-core-1-b4",
       "art": "🍎",
       "sents": [
        "C’est un panda.",
        "C’est une boîte.",
        "C’est une clé.",
        "C’est une pomme.",
        "C’est un éléphant."
       ],
       "noIdx": true,
       "bank": [
        "1",
        "2",
        "3",
        "4",
        "5"
       ]
      },
      {
       "t": "fill",
       "prompt": "___",
       "answers": [
        "5"
       ],
       "points": 1,
       "numeric": false,
       "dir": "ltr",
       "id": "fr-core-1-b5",
       "art": "🐘",
       "sents": [
        "C’est un panda.",
        "C’est une boîte.",
        "C’est une clé.",
        "C’est une pomme.",
        "C’est un éléphant."
       ],
       "noIdx": true,
       "bank": [
        "1",
        "2",
        "3",
        "4",
        "5"
       ]
      },
      {
       "t": "fill",
       "prompt": "___",
       "answers": [
        "2"
       ],
       "points": 1,
       "numeric": false,
       "dir": "ltr",
       "id": "fr-core-1-b6",
       "art": "📦",
       "sents": [
        "C’est un panda.",
        "C’est une boîte.",
        "C’est une clé.",
        "C’est une pomme.",
        "C’est un éléphant."
       ],
       "noIdx": true,
       "bank": [
        "1",
        "2",
        "3",
        "4",
        "5"
       ]
      },
      {
       "t": "fill",
       "prompt": "___",
       "answers": [
        "1"
       ],
       "points": 1,
       "numeric": false,
       "dir": "ltr",
       "id": "fr-core-1-b7",
       "art": "🐼",
       "sents": [
        "C’est un panda.",
        "C’est une boîte.",
        "C’est une clé.",
        "C’est une pomme.",
        "C’est un éléphant."
       ],
       "noIdx": true,
       "bank": [
        "1",
        "2",
        "3",
        "4",
        "5"
       ]
      },
      {
       "t": "fill",
       "prompt": "___",
       "answers": [
        "3"
       ],
       "points": 1,
       "numeric": false,
       "dir": "ltr",
       "id": "fr-core-1-b8",
       "art": "🔑",
       "sents": [
        "C’est un panda.",
        "C’est une boîte.",
        "C’est une clé.",
        "C’est une pomme.",
        "C’est un éléphant."
       ],
       "noIdx": true,
       "bank": [
        "1",
        "2",
        "3",
        "4",
        "5"
       ]
      },
      {
       "t": "note",
       "text": "Item 3. Observe l’image et choisis la phrase correspondante :",
       "dir": "ltr",
       "id": "fr-core-1-b9"
      },
      {
       "t": "choice",
       "id": "fr-core-1-b10",
       "dir": "ltr",
       "prompt": "Choisis la phrase qui correspond à l’image :",
       "pic": "👧🐈",
       "options": [
        "La fille a un chat.",
        "La fille a un chien.",
        "La fille a un ours."
       ],
       "answer": "La fille a un chat.",
       "points": 3
      }
     ],
     "round": "half"
    },
    {
     "code": "OL1",
     "title": "Utiliser les outils de langue pour produire des énoncés oraux ou écrits.",
     "points": 8.0,
     "blocks": [
      {
       "t": "note",
       "text": "Item 1. Complète les phrases avec le mot qui convient : au – à – en",
       "dir": "ltr",
       "id": "fr-core-1-b13"
      },
      {
       "t": "select",
       "prompt": "Léa va ___ l’école.",
       "options": [
        "au",
        "à",
        "en"
       ],
       "answer": "à",
       "points": 1,
       "dir": "ltr",
       "id": "fr-core-1-b14",
       "art": "🏫"
      },
      {
       "t": "select",
       "prompt": "Mon père va ___ travail.",
       "options": [
        "au",
        "à",
        "en"
       ],
       "answer": "au",
       "points": 1,
       "dir": "ltr",
       "id": "fr-core-1-b15"
      },
      {
       "t": "select",
       "prompt": "Il habite ___ Maroc.",
       "options": [
        "au",
        "à",
        "en"
       ],
       "answer": "au",
       "points": 1,
       "dir": "ltr",
       "id": "fr-core-1-b16"
      },
      {
       "t": "note",
       "text": "Item 2. Relie :",
       "dir": "ltr",
       "id": "fr-core-1-b17"
      },
      {
       "t": "link",
       "prompt": "Relie.",
       "left": [
        "Vous",
        "Nous",
        "Je",
        "Il"
       ],
       "right": [
        "allons",
        "allez",
        "vais",
        "va"
       ],
       "answer": [
        1,
        0,
        2,
        3
       ],
       "points": 4,
       "dir": "ltr",
       "id": "fr-core-1-b18"
      },
      {
       "t": "note",
       "text": "Item 3. Relie :",
       "dir": "ltr",
       "id": "fr-core-1-b19"
      },
      {
       "t": "link",
       "prompt": "Relie.",
       "left": [
        "Il",
        "Vous",
        "Je"
       ],
       "right": [
        "a",
        "ai",
        "avez"
       ],
       "answer": [
        0,
        2,
        1
       ],
       "points": 3,
       "dir": "ltr",
       "id": "fr-core-1-b20"
      },
      {
       "t": "note",
       "text": "Item 4. Relie :",
       "dir": "ltr",
       "id": "fr-core-1-b21"
      },
      {
       "t": "link",
       "prompt": "Relie.",
       "left": [
        "Je",
        "Vous",
        "Tu",
        "Il"
       ],
       "right": [
        "est",
        "es",
        "êtes",
        "suis"
       ],
       "answer": [
        3,
        2,
        1,
        0
       ],
       "points": 4,
       "dir": "ltr",
       "id": "fr-core-1-b22"
      }
     ],
     "round": "half"
    },
    {
     "code": "PE1",
     "title": "Écrire des mots contenant les graphèmes étudiés",
     "points": 4.0,
     "blocks": [
      {
       "t": "note",
       "text": "Item 1. Complète chaque mot par le bon graphème : au – eau – oi – an",
       "dir": "ltr",
       "id": "fr-core-1-b23"
      },
      {
       "t": "fill",
       "prompt": "Une b ___ ane",
       "answers": [
        "an"
       ],
       "points": 1,
       "numeric": false,
       "dir": "ltr",
       "id": "fr-core-1-b24",
       "bank": [
        "an",
        "eau"
       ]
      },
      {
       "t": "fill",
       "prompt": "Une or ___ ge",
       "answers": [
        "an"
       ],
       "points": 1,
       "numeric": false,
       "dir": "ltr",
       "id": "fr-core-1-b25",
       "bank": [
        "an",
        "eau"
       ]
      },
      {
       "t": "fill",
       "prompt": "Un chap ___",
       "answers": [
        "eau"
       ],
       "points": 1,
       "numeric": false,
       "dir": "ltr",
       "id": "fr-core-1-b26",
       "bank": [
        "eau",
        "an"
       ]
      },
      {
       "t": "note",
       "text": "Item 2. Écris les mots dictés (appuie sur 🔊 pour écouter) :",
       "dir": "ltr",
       "id": "fr-core-1-b27"
      },
      {
       "t": "dictation",
       "id": "fr-core-1-b28",
       "dir": "ltr",
       "lang": "fr",
       "prompt": "Écris les mots dictés :",
       "words": [
        "un chapeau",
        "une orange",
        "une lune",
        "un serpent"
       ],
       "points": 4
      }
     ],
     "round": "half"
    },
    {
     "code": "PE2",
     "title": "Écrire des phrases",
     "points": 2.0,
     "blocks": [
      {
       "t": "note",
       "text": "Forme des phrases avec les mots donnés :",
       "dir": "ltr",
       "id": "fr-core-1-b32"
      },
      {
       "t": "order",
       "mode": "slots",
       "prompt": "Remets les mots dans l’ordre pour former une phrase.",
       "items": [
        "Léa",
        "va",
        "au",
        "parc",
        "à",
        "vélo."
       ],
       "alts": [
        [
         "Léa",
         "va",
         "au",
         "parc",
         "à",
         "vélo."
        ]
       ],
       "points": 1,
       "id": "fr-core-1-b33",
       "dir": "ltr"
      },
      {
       "t": "order",
       "mode": "slots",
       "prompt": "Remets les mots dans l’ordre pour former une phrase.",
       "items": [
        "Tu",
        "vas",
        "à",
        "la",
        "plage",
        "en",
        "voiture."
       ],
       "alts": [
        [
         "Tu",
         "vas",
         "à",
         "la",
         "plage",
         "en",
         "voiture."
        ]
       ],
       "points": 1,
       "id": "fr-core-1-b34",
       "dir": "ltr"
      }
     ],
     "round": "half"
    }
   ]
  },
  {
   "id": "fr-core-2",
   "num": 2,
   "title": "Modèle 2",
   "subtitle": "Évaluation périodique · Période 1",
   "group": "Évaluations périodiques",
   "sections": [
    {
     "code": "LC1",
     "title": "Lire et comprendre des mots et des phrases simples.",
     "points": 6.0,
     "blocks": [
      {
       "t": "note",
       "text": "Item 1. Relie chaque mot à l’image qui correspond (tape l’image, puis le mot) :",
       "dir": "ltr",
       "id": "fr-core-2-b1"
      },
      {
       "t": "link",
       "prompt": "Relie.",
       "left": [
        "🚲",
        "🐍",
        "🐘",
        "🍌"
       ],
       "right": [
        "Un serpent",
        "Une banane",
        "Un vélo",
        "Un éléphant"
       ],
       "answer": [
        2,
        0,
        3,
        1
       ],
       "points": 4,
       "dir": "ltr",
       "id": "fr-core-2-b2"
      },
      {
       "t": "note",
       "text": "Item 2. Lis les phrases et choisis le numéro sous l’image correspondante :",
       "dir": "ltr",
       "id": "fr-core-2-b3"
      },
      {
       "t": "fill",
       "prompt": "___",
       "answers": [
        "4"
       ],
       "points": 1,
       "numeric": false,
       "dir": "ltr",
       "id": "fr-core-2-b4",
       "art": "📦",
       "sents": [
        "C’est une maison.",
        "C’est un oiseau.",
        "C’est une lune.",
        "C’est une boîte.",
        "C’est une étoile."
       ],
       "noIdx": true,
       "bank": [
        "1",
        "2",
        "3",
        "4",
        "5"
       ]
      },
      {
       "t": "fill",
       "prompt": "___",
       "answers": [
        "2"
       ],
       "points": 1,
       "numeric": false,
       "dir": "ltr",
       "id": "fr-core-2-b5",
       "art": "🐦",
       "sents": [
        "C’est une maison.",
        "C’est un oiseau.",
        "C’est une lune.",
        "C’est une boîte.",
        "C’est une étoile."
       ],
       "noIdx": true,
       "bank": [
        "1",
        "2",
        "3",
        "4",
        "5"
       ]
      },
      {
       "t": "fill",
       "prompt": "___",
       "answers": [
        "1"
       ],
       "points": 1,
       "numeric": false,
       "dir": "ltr",
       "id": "fr-core-2-b6",
       "art": "🏠",
       "sents": [
        "C’est une maison.",
        "C’est un oiseau.",
        "C’est une lune.",
        "C’est une boîte.",
        "C’est une étoile."
       ],
       "noIdx": true,
       "bank": [
        "1",
        "2",
        "3",
        "4",
        "5"
       ]
      },
      {
       "t": "fill",
       "prompt": "___",
       "answers": [
        "5"
       ],
       "points": 1,
       "numeric": false,
       "dir": "ltr",
       "id": "fr-core-2-b7",
       "art": "⭐",
       "sents": [
        "C’est une maison.",
        "C’est un oiseau.",
        "C’est une lune.",
        "C’est une boîte.",
        "C’est une étoile."
       ],
       "noIdx": true,
       "bank": [
        "1",
        "2",
        "3",
        "4",
        "5"
       ]
      },
      {
       "t": "fill",
       "prompt": "___",
       "answers": [
        "3"
       ],
       "points": 1,
       "numeric": false,
       "dir": "ltr",
       "id": "fr-core-2-b8",
       "art": "🌙",
       "sents": [
        "C’est une maison.",
        "C’est un oiseau.",
        "C’est une lune.",
        "C’est une boîte.",
        "C’est une étoile."
       ],
       "noIdx": true,
       "bank": [
        "1",
        "2",
        "3",
        "4",
        "5"
       ]
      },
      {
       "t": "note",
       "text": "Item 3. Observe l’image et choisis la phrase correspondante :",
       "dir": "ltr",
       "id": "fr-core-2-b9"
      },
      {
       "t": "choice",
       "id": "fr-core-2-b10",
       "dir": "ltr",
       "prompt": "Choisis la phrase qui correspond à l’image :",
       "pic": "👩🚗",
       "options": [
        "La dame a une voiture.",
        "La dame a un bus.",
        "La dame a une valise."
       ],
       "answer": "La dame a une voiture.",
       "points": 3
      }
     ],
     "round": "half"
    },
    {
     "code": "OL1",
     "title": "Utiliser les outils de langue pour produire des énoncés oraux ou écrits.",
     "points": 8.0,
     "blocks": [
      {
       "t": "note",
       "text": "Item 1. Complète les phrases avec le mot qui convient : au – à – en",
       "dir": "ltr",
       "id": "fr-core-2-b13"
      },
      {
       "t": "select",
       "prompt": "Hana est ___ marché.",
       "options": [
        "au",
        "à",
        "en"
       ],
       "answer": "au",
       "points": 1,
       "dir": "ltr",
       "id": "fr-core-2-b14"
      },
      {
       "t": "select",
       "prompt": "Tu es ___ la maison.",
       "options": [
        "au",
        "à",
        "en"
       ],
       "answer": "à",
       "points": 1,
       "dir": "ltr",
       "id": "fr-core-2-b15",
       "art": "🏠"
      },
      {
       "t": "select",
       "prompt": "Léa va ___ l’école.",
       "options": [
        "au",
        "à",
        "en"
       ],
       "answer": "à",
       "points": 1,
       "dir": "ltr",
       "id": "fr-core-2-b16",
       "art": "🏫"
      },
      {
       "t": "note",
       "text": "Item 2. Relie :",
       "dir": "ltr",
       "id": "fr-core-2-b17"
      },
      {
       "t": "link",
       "prompt": "Relie.",
       "left": [
        "Tu",
        "Il",
        "Nous",
        "Je"
       ],
       "right": [
        "ai",
        "as",
        "a",
        "avons"
       ],
       "answer": [
        1,
        2,
        3,
        0
       ],
       "points": 4,
       "dir": "ltr",
       "id": "fr-core-2-b18"
      },
      {
       "t": "note",
       "text": "Item 3. Relie :",
       "dir": "ltr",
       "id": "fr-core-2-b19"
      },
      {
       "t": "link",
       "prompt": "Relie.",
       "left": [
        "Je",
        "Vous",
        "Nous"
       ],
       "right": [
        "allons",
        "allez",
        "vais"
       ],
       "answer": [
        2,
        1,
        0
       ],
       "points": 3,
       "dir": "ltr",
       "id": "fr-core-2-b20"
      },
      {
       "t": "note",
       "text": "Item 4. Relie :",
       "dir": "ltr",
       "id": "fr-core-2-b21"
      },
      {
       "t": "link",
       "prompt": "Relie.",
       "left": [
        "Je",
        "Vous",
        "Nous",
        "Il"
       ],
       "right": [
        "êtes",
        "est",
        "suis",
        "sommes"
       ],
       "answer": [
        2,
        0,
        3,
        1
       ],
       "points": 4,
       "dir": "ltr",
       "id": "fr-core-2-b22"
      }
     ],
     "round": "half"
    },
    {
     "code": "PE1",
     "title": "Écrire des mots contenant les graphèmes étudiés",
     "points": 4.0,
     "blocks": [
      {
       "t": "note",
       "text": "Item 1. Complète chaque mot par le bon graphème : au – eau – oi – an",
       "dir": "ltr",
       "id": "fr-core-2-b23"
      },
      {
       "t": "fill",
       "prompt": "Un dinos ___ re",
       "answers": [
        "au"
       ],
       "points": 1,
       "numeric": false,
       "dir": "ltr",
       "id": "fr-core-2-b24",
       "bank": [
        "au",
        "an"
       ]
      },
      {
       "t": "fill",
       "prompt": "Un p ___ da",
       "answers": [
        "an"
       ],
       "points": 1,
       "numeric": false,
       "dir": "ltr",
       "id": "fr-core-2-b25",
       "bank": [
        "an",
        "au"
       ]
      },
      {
       "t": "fill",
       "prompt": "Une or ___ ge",
       "answers": [
        "an"
       ],
       "points": 1,
       "numeric": false,
       "dir": "ltr",
       "id": "fr-core-2-b26",
       "bank": [
        "an",
        "au"
       ]
      },
      {
       "t": "note",
       "text": "Item 2. Écris les mots dictés (appuie sur 🔊 pour écouter) :",
       "dir": "ltr",
       "id": "fr-core-2-b27"
      },
      {
       "t": "dictation",
       "id": "fr-core-2-b28",
       "dir": "ltr",
       "lang": "fr",
       "prompt": "Écris les mots dictés :",
       "words": [
        "un autobus",
        "une clé",
        "une olive",
        "une pomme"
       ],
       "points": 4
      }
     ],
     "round": "half"
    },
    {
     "code": "PE2",
     "title": "Écrire des phrases",
     "points": 2.0,
     "blocks": [
      {
       "t": "note",
       "text": "Forme des phrases avec les mots donnés :",
       "dir": "ltr",
       "id": "fr-core-2-b32"
      },
      {
       "t": "order",
       "mode": "slots",
       "prompt": "Remets les mots dans l’ordre pour former une phrase.",
       "items": [
        "Yassin",
        "est",
        "au",
        "jardin."
       ],
       "alts": [
        [
         "Yassin",
         "est",
         "au",
         "jardin."
        ]
       ],
       "points": 1,
       "id": "fr-core-2-b33",
       "dir": "ltr"
      },
      {
       "t": "order",
       "mode": "slots",
       "prompt": "Remets les mots dans l’ordre pour former une phrase.",
       "items": [
        "Nous",
        "allons",
        "au",
        "marché",
        "en",
        "bus."
       ],
       "alts": [
        [
         "Nous",
         "allons",
         "au",
         "marché",
         "en",
         "bus."
        ]
       ],
       "points": 1,
       "id": "fr-core-2-b34",
       "dir": "ltr"
      }
     ],
     "round": "half"
    }
   ]
  },
  {
   "id": "fr-core-3",
   "num": 3,
   "title": "Modèle 3",
   "subtitle": "Évaluation périodique · Période 1",
   "group": "Évaluations périodiques",
   "sections": [
    {
     "code": "LC1",
     "title": "Lire et comprendre des mots et des phrases simples.",
     "points": 6.0,
     "blocks": [
      {
       "t": "note",
       "text": "Item 1. Relie chaque mot à l’image qui correspond (tape l’image, puis le mot) :",
       "dir": "ltr",
       "id": "fr-core-3-b1"
      },
      {
       "t": "link",
       "prompt": "Relie.",
       "left": [
        "🔑",
        "🐦",
        "🫒",
        "🐼"
       ],
       "right": [
        "Une olive",
        "Un oiseau",
        "Une clé",
        "Un panda"
       ],
       "answer": [
        2,
        1,
        0,
        3
       ],
       "points": 4,
       "dir": "ltr",
       "id": "fr-core-3-b2"
      },
      {
       "t": "note",
       "text": "Item 2. Lis les phrases et choisis le numéro sous l’image correspondante :",
       "dir": "ltr",
       "id": "fr-core-3-b3"
      },
      {
       "t": "fill",
       "prompt": "___",
       "answers": [
        "4"
       ],
       "points": 1,
       "numeric": false,
       "dir": "ltr",
       "id": "fr-core-3-b4",
       "art": "🐢",
       "sents": [
        "C’est une lune.",
        "C’est une pomme.",
        "C’est une étoile.",
        "C’est une tortue.",
        "C’est une orange."
       ],
       "noIdx": true,
       "bank": [
        "1",
        "2",
        "3",
        "4",
        "5"
       ]
      },
      {
       "t": "fill",
       "prompt": "___",
       "answers": [
        "5"
       ],
       "points": 1,
       "numeric": false,
       "dir": "ltr",
       "id": "fr-core-3-b5",
       "art": "🍊",
       "sents": [
        "C’est une lune.",
        "C’est une pomme.",
        "C’est une étoile.",
        "C’est une tortue.",
        "C’est une orange."
       ],
       "noIdx": true,
       "bank": [
        "1",
        "2",
        "3",
        "4",
        "5"
       ]
      },
      {
       "t": "fill",
       "prompt": "___",
       "answers": [
        "2"
       ],
       "points": 1,
       "numeric": false,
       "dir": "ltr",
       "id": "fr-core-3-b6",
       "art": "🍎",
       "sents": [
        "C’est une lune.",
        "C’est une pomme.",
        "C’est une étoile.",
        "C’est une tortue.",
        "C’est une orange."
       ],
       "noIdx": true,
       "bank": [
        "1",
        "2",
        "3",
        "4",
        "5"
       ]
      },
      {
       "t": "fill",
       "prompt": "___",
       "answers": [
        "3"
       ],
       "points": 1,
       "numeric": false,
       "dir": "ltr",
       "id": "fr-core-3-b7",
       "art": "⭐",
       "sents": [
        "C’est une lune.",
        "C’est une pomme.",
        "C’est une étoile.",
        "C’est une tortue.",
        "C’est une orange."
       ],
       "noIdx": true,
       "bank": [
        "1",
        "2",
        "3",
        "4",
        "5"
       ]
      },
      {
       "t": "fill",
       "prompt": "___",
       "answers": [
        "1"
       ],
       "points": 1,
       "numeric": false,
       "dir": "ltr",
       "id": "fr-core-3-b8",
       "art": "🌙",
       "sents": [
        "C’est une lune.",
        "C’est une pomme.",
        "C’est une étoile.",
        "C’est une tortue.",
        "C’est une orange."
       ],
       "noIdx": true,
       "bank": [
        "1",
        "2",
        "3",
        "4",
        "5"
       ]
      },
      {
       "t": "note",
       "text": "Item 3. Observe l’image et choisis la phrase correspondante :",
       "dir": "ltr",
       "id": "fr-core-3-b9"
      },
      {
       "t": "choice",
       "id": "fr-core-3-b10",
       "dir": "ltr",
       "prompt": "Choisis la phrase qui correspond à l’image :",
       "pic": "👦🍎",
       "options": [
        "Il a une pomme.",
        "Il a une orange.",
        "Il a une banane."
       ],
       "answer": "Il a une pomme.",
       "points": 3
      }
     ],
     "round": "half"
    },
    {
     "code": "OL1",
     "title": "Utiliser les outils de langue pour produire des énoncés oraux ou écrits.",
     "points": 8.0,
     "blocks": [
      {
       "t": "note",
       "text": "Item 1. Complète les phrases avec le mot qui convient : au – à – en",
       "dir": "ltr",
       "id": "fr-core-3-b13"
      },
      {
       "t": "select",
       "prompt": "Je pars ___ vacances.",
       "options": [
        "au",
        "à",
        "en"
       ],
       "answer": "en",
       "points": 1,
       "dir": "ltr",
       "id": "fr-core-3-b14"
      },
      {
       "t": "select",
       "prompt": "Tu es ___ la maison.",
       "options": [
        "au",
        "à",
        "en"
       ],
       "answer": "à",
       "points": 1,
       "dir": "ltr",
       "id": "fr-core-3-b15",
       "art": "🏠"
      },
      {
       "t": "select",
       "prompt": "Léa va ___ l’école.",
       "options": [
        "au",
        "à",
        "en"
       ],
       "answer": "à",
       "points": 1,
       "dir": "ltr",
       "id": "fr-core-3-b16",
       "art": "🏫"
      },
      {
       "t": "note",
       "text": "Item 2. Relie :",
       "dir": "ltr",
       "id": "fr-core-3-b17"
      },
      {
       "t": "link",
       "prompt": "Relie.",
       "left": [
        "Nous",
        "Tu",
        "Je",
        "Il"
       ],
       "right": [
        "ai",
        "as",
        "avons",
        "a"
       ],
       "answer": [
        2,
        1,
        0,
        3
       ],
       "points": 4,
       "dir": "ltr",
       "id": "fr-core-3-b18"
      },
      {
       "t": "note",
       "text": "Item 3. Relie :",
       "dir": "ltr",
       "id": "fr-core-3-b19"
      },
      {
       "t": "link",
       "prompt": "Relie.",
       "left": [
        "Nous",
        "Tu",
        "Vous"
       ],
       "right": [
        "sommes",
        "êtes",
        "es"
       ],
       "answer": [
        0,
        2,
        1
       ],
       "points": 3,
       "dir": "ltr",
       "id": "fr-core-3-b20"
      },
      {
       "t": "note",
       "text": "Item 4. Relie :",
       "dir": "ltr",
       "id": "fr-core-3-b21"
      },
      {
       "t": "link",
       "prompt": "Relie.",
       "left": [
        "Il",
        "Vous",
        "Tu",
        "Nous"
       ],
       "right": [
        "allons",
        "vas",
        "va",
        "allez"
       ],
       "answer": [
        2,
        3,
        1,
        0
       ],
       "points": 4,
       "dir": "ltr",
       "id": "fr-core-3-b22"
      }
     ],
     "round": "half"
    },
    {
     "code": "PE1",
     "title": "Écrire des mots contenant les graphèmes étudiés",
     "points": 4.0,
     "blocks": [
      {
       "t": "note",
       "text": "Item 1. Complète chaque mot par le bon graphème : au – eau – oi – an",
       "dir": "ltr",
       "id": "fr-core-3-b23"
      },
      {
       "t": "fill",
       "prompt": "Un p ___ da",
       "answers": [
        "an"
       ],
       "points": 1,
       "numeric": false,
       "dir": "ltr",
       "id": "fr-core-3-b24",
       "bank": [
        "an",
        "oi"
       ]
      },
      {
       "t": "fill",
       "prompt": "Une b ___ ane",
       "answers": [
        "an"
       ],
       "points": 1,
       "numeric": false,
       "dir": "ltr",
       "id": "fr-core-3-b25",
       "bank": [
        "an",
        "oi"
       ]
      },
      {
       "t": "fill",
       "prompt": "Une ét ___ le",
       "answers": [
        "oi"
       ],
       "points": 1,
       "numeric": false,
       "dir": "ltr",
       "id": "fr-core-3-b26",
       "bank": [
        "oi",
        "an"
       ]
      },
      {
       "t": "note",
       "text": "Item 2. Écris les mots dictés (appuie sur 🔊 pour écouter) :",
       "dir": "ltr",
       "id": "fr-core-3-b27"
      },
      {
       "t": "dictation",
       "id": "fr-core-3-b28",
       "dir": "ltr",
       "lang": "fr",
       "prompt": "Écris les mots dictés :",
       "words": [
        "une voiture",
        "un livre",
        "un manteau",
        "un lion"
       ],
       "points": 4
      }
     ],
     "round": "half"
    },
    {
     "code": "PE2",
     "title": "Écrire des phrases",
     "points": 2.0,
     "blocks": [
      {
       "t": "note",
       "text": "Forme des phrases avec les mots donnés :",
       "dir": "ltr",
       "id": "fr-core-3-b32"
      },
      {
       "t": "order",
       "mode": "slots",
       "prompt": "Remets les mots dans l’ordre pour former une phrase.",
       "items": [
        "Tu",
        "vas",
        "à",
        "la",
        "plage",
        "en",
        "voiture."
       ],
       "alts": [
        [
         "Tu",
         "vas",
         "à",
         "la",
         "plage",
         "en",
         "voiture."
        ]
       ],
       "points": 1,
       "id": "fr-core-3-b33",
       "dir": "ltr"
      },
      {
       "t": "order",
       "mode": "slots",
       "prompt": "Remets les mots dans l’ordre pour former une phrase.",
       "items": [
        "Karim",
        "habite",
        "à",
        "la",
        "campagne."
       ],
       "alts": [
        [
         "Karim",
         "habite",
         "à",
         "la",
         "campagne."
        ]
       ],
       "points": 1,
       "id": "fr-core-3-b34",
       "dir": "ltr"
      }
     ],
     "round": "half"
    }
   ]
  },
  {
   "id": "fr-core-4",
   "num": 4,
   "title": "Modèle 4",
   "subtitle": "Évaluation périodique · Période 1",
   "group": "Évaluations périodiques",
   "sections": [
    {
     "code": "LC1",
     "title": "Lire et comprendre des mots et des phrases simples.",
     "points": 6.0,
     "blocks": [
      {
       "t": "note",
       "text": "Item 1. Relie chaque mot à l’image qui correspond (tape l’image, puis le mot) :",
       "dir": "ltr",
       "id": "fr-core-4-b1"
      },
      {
       "t": "link",
       "prompt": "Relie.",
       "left": [
        "🚕",
        "🐼",
        "🫒",
        "🐍"
       ],
       "right": [
        "Un panda",
        "Une olive",
        "Un taxi",
        "Un serpent"
       ],
       "answer": [
        2,
        0,
        1,
        3
       ],
       "points": 4,
       "dir": "ltr",
       "id": "fr-core-4-b2"
      },
      {
       "t": "note",
       "text": "Item 2. Lis les phrases et choisis le numéro sous l’image correspondante :",
       "dir": "ltr",
       "id": "fr-core-4-b3"
      },
      {
       "t": "fill",
       "prompt": "___",
       "answers": [
        "4"
       ],
       "points": 1,
       "numeric": false,
       "dir": "ltr",
       "id": "fr-core-4-b4",
       "art": "⭐",
       "sents": [
        "C’est une voiture.",
        "C’est une boîte.",
        "C’est un manteau.",
        "C’est une étoile.",
        "C’est un autobus."
       ],
       "noIdx": true,
       "bank": [
        "1",
        "2",
        "3",
        "4",
        "5"
       ]
      },
      {
       "t": "fill",
       "prompt": "___",
       "answers": [
        "1"
       ],
       "points": 1,
       "numeric": false,
       "dir": "ltr",
       "id": "fr-core-4-b5",
       "art": "🚗",
       "sents": [
        "C’est une voiture.",
        "C’est une boîte.",
        "C’est un manteau.",
        "C’est une étoile.",
        "C’est un autobus."
       ],
       "noIdx": true,
       "bank": [
        "1",
        "2",
        "3",
        "4",
        "5"
       ]
      },
      {
       "t": "fill",
       "prompt": "___",
       "answers": [
        "5"
       ],
       "points": 1,
       "numeric": false,
       "dir": "ltr",
       "id": "fr-core-4-b6",
       "art": "🚌",
       "sents": [
        "C’est une voiture.",
        "C’est une boîte.",
        "C’est un manteau.",
        "C’est une étoile.",
        "C’est un autobus."
       ],
       "noIdx": true,
       "bank": [
        "1",
        "2",
        "3",
        "4",
        "5"
       ]
      },
      {
       "t": "fill",
       "prompt": "___",
       "answers": [
        "3"
       ],
       "points": 1,
       "numeric": false,
       "dir": "ltr",
       "id": "fr-core-4-b7",
       "art": "🧥",
       "sents": [
        "C’est une voiture.",
        "C’est une boîte.",
        "C’est un manteau.",
        "C’est une étoile.",
        "C’est un autobus."
       ],
       "noIdx": true,
       "bank": [
        "1",
        "2",
        "3",
        "4",
        "5"
       ]
      },
      {
       "t": "fill",
       "prompt": "___",
       "answers": [
        "2"
       ],
       "points": 1,
       "numeric": false,
       "dir": "ltr",
       "id": "fr-core-4-b8",
       "art": "📦",
       "sents": [
        "C’est une voiture.",
        "C’est une boîte.",
        "C’est un manteau.",
        "C’est une étoile.",
        "C’est un autobus."
       ],
       "noIdx": true,
       "bank": [
        "1",
        "2",
        "3",
        "4",
        "5"
       ]
      },
      {
       "t": "note",
       "text": "Item 3. Observe l’image et choisis la phrase correspondante :",
       "dir": "ltr",
       "id": "fr-core-4-b9"
      },
      {
       "t": "choice",
       "id": "fr-core-4-b10",
       "dir": "ltr",
       "prompt": "Choisis la phrase qui correspond à l’image :",
       "pic": "👦🚲",
       "options": [
        "Le garçon a un vélo.",
        "Le garçon a une moto.",
        "Le garçon a un sac."
       ],
       "answer": "Le garçon a un vélo.",
       "points": 3
      }
     ],
     "round": "half"
    },
    {
     "code": "OL1",
     "title": "Utiliser les outils de langue pour produire des énoncés oraux ou écrits.",
     "points": 8.0,
     "blocks": [
      {
       "t": "note",
       "text": "Item 1. Complète les phrases avec le mot qui convient : au – à – en",
       "dir": "ltr",
       "id": "fr-core-4-b13"
      },
      {
       "t": "select",
       "prompt": "Sara habite ___ ville.",
       "options": [
        "au",
        "à",
        "en"
       ],
       "answer": "en",
       "points": 1,
       "dir": "ltr",
       "id": "fr-core-4-b14"
      },
      {
       "t": "select",
       "prompt": "Omar est ___ la campagne.",
       "options": [
        "au",
        "à",
        "en"
       ],
       "answer": "à",
       "points": 1,
       "dir": "ltr",
       "id": "fr-core-4-b15"
      },
      {
       "t": "select",
       "prompt": "Nous habitons ___ village.",
       "options": [
        "au",
        "à",
        "en"
       ],
       "answer": "au",
       "points": 1,
       "dir": "ltr",
       "id": "fr-core-4-b16"
      },
      {
       "t": "note",
       "text": "Item 2. Relie :",
       "dir": "ltr",
       "id": "fr-core-4-b17"
      },
      {
       "t": "link",
       "prompt": "Relie.",
       "left": [
        "Vous",
        "Je",
        "Il",
        "Tu"
       ],
       "right": [
        "vais",
        "vas",
        "va",
        "allez"
       ],
       "answer": [
        3,
        0,
        2,
        1
       ],
       "points": 4,
       "dir": "ltr",
       "id": "fr-core-4-b18"
      },
      {
       "t": "note",
       "text": "Item 3. Relie :",
       "dir": "ltr",
       "id": "fr-core-4-b19"
      },
      {
       "t": "link",
       "prompt": "Relie.",
       "left": [
        "Tu",
        "Elle",
        "Je"
       ],
       "right": [
        "m’appelle",
        "s’appelle",
        "t’appelles"
       ],
       "answer": [
        2,
        1,
        0
       ],
       "points": 3,
       "dir": "ltr",
       "id": "fr-core-4-b20"
      },
      {
       "t": "note",
       "text": "Item 4. Relie :",
       "dir": "ltr",
       "id": "fr-core-4-b21"
      },
      {
       "t": "link",
       "prompt": "Relie.",
       "left": [
        "Il",
        "Je",
        "Nous",
        "Vous"
       ],
       "right": [
        "êtes",
        "sommes",
        "suis",
        "est"
       ],
       "answer": [
        3,
        2,
        1,
        0
       ],
       "points": 4,
       "dir": "ltr",
       "id": "fr-core-4-b22"
      }
     ],
     "round": "half"
    },
    {
     "code": "PE1",
     "title": "Écrire des mots contenant les graphèmes étudiés",
     "points": 4.0,
     "blocks": [
      {
       "t": "note",
       "text": "Item 1. Complète chaque mot par le bon graphème : au – eau – oi – an",
       "dir": "ltr",
       "id": "fr-core-4-b23"
      },
      {
       "t": "fill",
       "prompt": "Un p ___ da",
       "answers": [
        "an"
       ],
       "points": 1,
       "numeric": false,
       "dir": "ltr",
       "id": "fr-core-4-b24",
       "bank": [
        "an",
        "oi",
        "eau"
       ]
      },
      {
       "t": "fill",
       "prompt": "Une ét ___ le",
       "answers": [
        "oi"
       ],
       "points": 1,
       "numeric": false,
       "dir": "ltr",
       "id": "fr-core-4-b25",
       "bank": [
        "oi",
        "an",
        "eau"
       ]
      },
      {
       "t": "fill",
       "prompt": "Un chap ___",
       "answers": [
        "eau"
       ],
       "points": 1,
       "numeric": false,
       "dir": "ltr",
       "id": "fr-core-4-b26",
       "bank": [
        "eau",
        "an",
        "oi"
       ]
      },
      {
       "t": "note",
       "text": "Item 2. Écris les mots dictés (appuie sur 🔊 pour écouter) :",
       "dir": "ltr",
       "id": "fr-core-4-b27"
      },
      {
       "t": "dictation",
       "id": "fr-core-4-b28",
       "dir": "ltr",
       "lang": "fr",
       "prompt": "Écris les mots dictés :",
       "words": [
        "un autobus",
        "une voiture",
        "un moineau",
        "une olive"
       ],
       "points": 4
      }
     ],
     "round": "half"
    },
    {
     "code": "PE2",
     "title": "Écrire des phrases",
     "points": 2.0,
     "blocks": [
      {
       "t": "note",
       "text": "Forme des phrases avec les mots donnés :",
       "dir": "ltr",
       "id": "fr-core-4-b32"
      },
      {
       "t": "order",
       "mode": "slots",
       "prompt": "Remets les mots dans l’ordre pour former une phrase.",
       "items": [
        "Vous",
        "allez",
        "à",
        "l’école",
        "en",
        "taxi."
       ],
       "alts": [
        [
         "Vous",
         "allez",
         "à",
         "l’école",
         "en",
         "taxi."
        ]
       ],
       "points": 1,
       "id": "fr-core-4-b33",
       "dir": "ltr"
      },
      {
       "t": "order",
       "mode": "slots",
       "prompt": "Remets les mots dans l’ordre pour former une phrase.",
       "items": [
        "Karim",
        "habite",
        "à",
        "la",
        "campagne."
       ],
       "alts": [
        [
         "Karim",
         "habite",
         "à",
         "la",
         "campagne."
        ]
       ],
       "points": 1,
       "id": "fr-core-4-b34",
       "dir": "ltr"
      }
     ],
     "round": "half"
    }
   ]
  },
  {
   "id": "fr-core-5",
   "num": 5,
   "title": "Modèle 5",
   "subtitle": "Évaluation périodique · Période 1",
   "group": "Évaluations périodiques",
   "sections": [
    {
     "code": "LC1",
     "title": "Lire et comprendre des mots et des phrases simples.",
     "points": 6.0,
     "blocks": [
      {
       "t": "note",
       "text": "Item 1. Relie chaque mot à l’image qui correspond (tape l’image, puis le mot) :",
       "dir": "ltr",
       "id": "fr-core-5-b1"
      },
      {
       "t": "link",
       "prompt": "Relie.",
       "left": [
        "🐢",
        "🚌",
        "🐘",
        "🧥"
       ],
       "right": [
        "Un autobus",
        "Un éléphant",
        "Un manteau",
        "Une tortue"
       ],
       "answer": [
        3,
        0,
        1,
        2
       ],
       "points": 4,
       "dir": "ltr",
       "id": "fr-core-5-b2"
      },
      {
       "t": "note",
       "text": "Item 2. Lis les phrases et choisis le numéro sous l’image correspondante :",
       "dir": "ltr",
       "id": "fr-core-5-b3"
      },
      {
       "t": "fill",
       "prompt": "___",
       "answers": [
        "2"
       ],
       "points": 1,
       "numeric": false,
       "dir": "ltr",
       "id": "fr-core-5-b4",
       "art": "📦",
       "sents": [
        "C’est un oiseau.",
        "C’est une boîte.",
        "C’est une banane.",
        "C’est un vélo.",
        "C’est un poisson."
       ],
       "noIdx": true,
       "bank": [
        "1",
        "2",
        "3",
        "4",
        "5"
       ]
      },
      {
       "t": "fill",
       "prompt": "___",
       "answers": [
        "1"
       ],
       "points": 1,
       "numeric": false,
       "dir": "ltr",
       "id": "fr-core-5-b5",
       "art": "🐦",
       "sents": [
        "C’est un oiseau.",
        "C’est une boîte.",
        "C’est une banane.",
        "C’est un vélo.",
        "C’est un poisson."
       ],
       "noIdx": true,
       "bank": [
        "1",
        "2",
        "3",
        "4",
        "5"
       ]
      },
      {
       "t": "fill",
       "prompt": "___",
       "answers": [
        "5"
       ],
       "points": 1,
       "numeric": false,
       "dir": "ltr",
       "id": "fr-core-5-b6",
       "art": "🐟",
       "sents": [
        "C’est un oiseau.",
        "C’est une boîte.",
        "C’est une banane.",
        "C’est un vélo.",
        "C’est un poisson."
       ],
       "noIdx": true,
       "bank": [
        "1",
        "2",
        "3",
        "4",
        "5"
       ]
      },
      {
       "t": "fill",
       "prompt": "___",
       "answers": [
        "3"
       ],
       "points": 1,
       "numeric": false,
       "dir": "ltr",
       "id": "fr-core-5-b7",
       "art": "🍌",
       "sents": [
        "C’est un oiseau.",
        "C’est une boîte.",
        "C’est une banane.",
        "C’est un vélo.",
        "C’est un poisson."
       ],
       "noIdx": true,
       "bank": [
        "1",
        "2",
        "3",
        "4",
        "5"
       ]
      },
      {
       "t": "fill",
       "prompt": "___",
       "answers": [
        "4"
       ],
       "points": 1,
       "numeric": false,
       "dir": "ltr",
       "id": "fr-core-5-b8",
       "art": "🚲",
       "sents": [
        "C’est un oiseau.",
        "C’est une boîte.",
        "C’est une banane.",
        "C’est un vélo.",
        "C’est un poisson."
       ],
       "noIdx": true,
       "bank": [
        "1",
        "2",
        "3",
        "4",
        "5"
       ]
      },
      {
       "t": "note",
       "text": "Item 3. Observe l’image et choisis la phrase correspondante :",
       "dir": "ltr",
       "id": "fr-core-5-b9"
      },
      {
       "t": "choice",
       "id": "fr-core-5-b10",
       "dir": "ltr",
       "prompt": "Choisis la phrase qui correspond à l’image :",
       "pic": "👦🚲",
       "options": [
        "Le garçon a un vélo.",
        "Le garçon a une moto.",
        "Le garçon a un sac."
       ],
       "answer": "Le garçon a un vélo.",
       "points": 3
      }
     ],
     "round": "half"
    },
    {
     "code": "OL1",
     "title": "Utiliser les outils de langue pour produire des énoncés oraux ou écrits.",
     "points": 8.0,
     "blocks": [
      {
       "t": "note",
       "text": "Item 1. Complète les phrases avec le mot qui convient : au – à – en",
       "dir": "ltr",
       "id": "fr-core-5-b13"
      },
      {
       "t": "select",
       "prompt": "Hana est ___ marché.",
       "options": [
        "au",
        "à",
        "en"
       ],
       "answer": "au",
       "points": 1,
       "dir": "ltr",
       "id": "fr-core-5-b14"
      },
      {
       "t": "select",
       "prompt": "Elle vit ___ France.",
       "options": [
        "au",
        "à",
        "en"
       ],
       "answer": "en",
       "points": 1,
       "dir": "ltr",
       "id": "fr-core-5-b15"
      },
      {
       "t": "select",
       "prompt": "Mon père va ___ travail.",
       "options": [
        "au",
        "à",
        "en"
       ],
       "answer": "au",
       "points": 1,
       "dir": "ltr",
       "id": "fr-core-5-b16"
      },
      {
       "t": "note",
       "text": "Item 2. Relie :",
       "dir": "ltr",
       "id": "fr-core-5-b17"
      },
      {
       "t": "link",
       "prompt": "Relie.",
       "left": [
        "Il",
        "Vous",
        "Nous",
        "Tu"
       ],
       "right": [
        "sommes",
        "es",
        "est",
        "êtes"
       ],
       "answer": [
        2,
        3,
        0,
        1
       ],
       "points": 4,
       "dir": "ltr",
       "id": "fr-core-5-b18"
      },
      {
       "t": "note",
       "text": "Item 3. Relie :",
       "dir": "ltr",
       "id": "fr-core-5-b19"
      },
      {
       "t": "link",
       "prompt": "Relie.",
       "left": [
        "Il",
        "Je",
        "Nous"
       ],
       "right": [
        "va",
        "vais",
        "allons"
       ],
       "answer": [
        0,
        1,
        2
       ],
       "points": 3,
       "dir": "ltr",
       "id": "fr-core-5-b20"
      },
      {
       "t": "note",
       "text": "Item 4. Relie :",
       "dir": "ltr",
       "id": "fr-core-5-b21"
      },
      {
       "t": "link",
       "prompt": "Relie.",
       "left": [
        "Tu",
        "Vous",
        "Il",
        "Nous"
       ],
       "right": [
        "avons",
        "avez",
        "a",
        "as"
       ],
       "answer": [
        3,
        1,
        2,
        0
       ],
       "points": 4,
       "dir": "ltr",
       "id": "fr-core-5-b22"
      }
     ],
     "round": "half"
    },
    {
     "code": "PE1",
     "title": "Écrire des mots contenant les graphèmes étudiés",
     "points": 4.0,
     "blocks": [
      {
       "t": "note",
       "text": "Item 1. Complète chaque mot par le bon graphème : au – eau – oi – an",
       "dir": "ltr",
       "id": "fr-core-5-b23"
      },
      {
       "t": "fill",
       "prompt": "Une b ___ ane",
       "answers": [
        "an"
       ],
       "points": 1,
       "numeric": false,
       "dir": "ltr",
       "id": "fr-core-5-b24",
       "bank": [
        "an",
        "eau"
       ]
      },
      {
       "t": "fill",
       "prompt": "Un ois ___",
       "answers": [
        "eau"
       ],
       "points": 1,
       "numeric": false,
       "dir": "ltr",
       "id": "fr-core-5-b25",
       "bank": [
        "eau",
        "an"
       ]
      },
      {
       "t": "fill",
       "prompt": "Un éléph ___ t",
       "answers": [
        "an"
       ],
       "points": 1,
       "numeric": false,
       "dir": "ltr",
       "id": "fr-core-5-b26",
       "bank": [
        "an",
        "eau"
       ]
      },
      {
       "t": "note",
       "text": "Item 2. Écris les mots dictés (appuie sur 🔊 pour écouter) :",
       "dir": "ltr",
       "id": "fr-core-5-b27"
      },
      {
       "t": "dictation",
       "id": "fr-core-5-b28",
       "dir": "ltr",
       "lang": "fr",
       "prompt": "Écris les mots dictés :",
       "words": [
        "une pomme",
        "une orange",
        "un chapeau",
        "une olive"
       ],
       "points": 4
      }
     ],
     "round": "half"
    },
    {
     "code": "PE2",
     "title": "Écrire des phrases",
     "points": 2.0,
     "blocks": [
      {
       "t": "note",
       "text": "Forme des phrases avec les mots donnés :",
       "dir": "ltr",
       "id": "fr-core-5-b32"
      },
      {
       "t": "order",
       "mode": "slots",
       "prompt": "Remets les mots dans l’ordre pour former une phrase.",
       "items": [
        "Léa",
        "va",
        "au",
        "parc",
        "à",
        "vélo."
       ],
       "alts": [
        [
         "Léa",
         "va",
         "au",
         "parc",
         "à",
         "vélo."
        ]
       ],
       "points": 1,
       "id": "fr-core-5-b33",
       "dir": "ltr"
      },
      {
       "t": "order",
       "mode": "slots",
       "prompt": "Remets les mots dans l’ordre pour former une phrase.",
       "items": [
        "Tu",
        "vas",
        "à",
        "la",
        "plage",
        "en",
        "voiture."
       ],
       "alts": [
        [
         "Tu",
         "vas",
         "à",
         "la",
         "plage",
         "en",
         "voiture."
        ]
       ],
       "points": 1,
       "id": "fr-core-5-b34",
       "dir": "ltr"
      }
     ],
     "round": "half"
    }
   ]
  },
  {
   "id": "fr-core-6",
   "num": 6,
   "title": "Modèle 6",
   "subtitle": "Évaluation périodique · Période 1",
   "group": "Évaluations périodiques",
   "sections": [
    {
     "code": "LC1",
     "title": "Lire et comprendre des mots et des phrases simples.",
     "points": 6.0,
     "blocks": [
      {
       "t": "note",
       "text": "Item 1. Relie chaque mot à l’image qui correspond (tape l’image, puis le mot) :",
       "dir": "ltr",
       "id": "fr-core-6-b1"
      },
      {
       "t": "link",
       "prompt": "Relie.",
       "left": [
        "🚕",
        "🦁",
        "🧥",
        "🍊"
       ],
       "right": [
        "Une orange",
        "Un lion",
        "Un taxi",
        "Un manteau"
       ],
       "answer": [
        2,
        1,
        3,
        0
       ],
       "points": 4,
       "dir": "ltr",
       "id": "fr-core-6-b2"
      },
      {
       "t": "note",
       "text": "Item 2. Lis les phrases et choisis le numéro sous l’image correspondante :",
       "dir": "ltr",
       "id": "fr-core-6-b3"
      },
      {
       "t": "fill",
       "prompt": "___",
       "answers": [
        "3"
       ],
       "points": 1,
       "numeric": false,
       "dir": "ltr",
       "id": "fr-core-6-b4",
       "art": "🚌",
       "sents": [
        "C’est une lune.",
        "C’est une étoile.",
        "C’est un autobus.",
        "C’est un vélo.",
        "C’est une voiture."
       ],
       "noIdx": true,
       "bank": [
        "1",
        "2",
        "3",
        "4",
        "5"
       ]
      },
      {
       "t": "fill",
       "prompt": "___",
       "answers": [
        "4"
       ],
       "points": 1,
       "numeric": false,
       "dir": "ltr",
       "id": "fr-core-6-b5",
       "art": "🚲",
       "sents": [
        "C’est une lune.",
        "C’est une étoile.",
        "C’est un autobus.",
        "C’est un vélo.",
        "C’est une voiture."
       ],
       "noIdx": true,
       "bank": [
        "1",
        "2",
        "3",
        "4",
        "5"
       ]
      },
      {
       "t": "fill",
       "prompt": "___",
       "answers": [
        "1"
       ],
       "points": 1,
       "numeric": false,
       "dir": "ltr",
       "id": "fr-core-6-b6",
       "art": "🌙",
       "sents": [
        "C’est une lune.",
        "C’est une étoile.",
        "C’est un autobus.",
        "C’est un vélo.",
        "C’est une voiture."
       ],
       "noIdx": true,
       "bank": [
        "1",
        "2",
        "3",
        "4",
        "5"
       ]
      },
      {
       "t": "fill",
       "prompt": "___",
       "answers": [
        "2"
       ],
       "points": 1,
       "numeric": false,
       "dir": "ltr",
       "id": "fr-core-6-b7",
       "art": "⭐",
       "sents": [
        "C’est une lune.",
        "C’est une étoile.",
        "C’est un autobus.",
        "C’est un vélo.",
        "C’est une voiture."
       ],
       "noIdx": true,
       "bank": [
        "1",
        "2",
        "3",
        "4",
        "5"
       ]
      },
      {
       "t": "fill",
       "prompt": "___",
       "answers": [
        "5"
       ],
       "points": 1,
       "numeric": false,
       "dir": "ltr",
       "id": "fr-core-6-b8",
       "art": "🚗",
       "sents": [
        "C’est une lune.",
        "C’est une étoile.",
        "C’est un autobus.",
        "C’est un vélo.",
        "C’est une voiture."
       ],
       "noIdx": true,
       "bank": [
        "1",
        "2",
        "3",
        "4",
        "5"
       ]
      },
      {
       "t": "note",
       "text": "Item 3. Observe l’image et choisis la phrase correspondante :",
       "dir": "ltr",
       "id": "fr-core-6-b9"
      },
      {
       "t": "choice",
       "id": "fr-core-6-b10",
       "dir": "ltr",
       "prompt": "Choisis la phrase qui correspond à l’image :",
       "pic": "👧🐈",
       "options": [
        "La fille a un chat.",
        "La fille a un chien.",
        "La fille a un ours."
       ],
       "answer": "La fille a un chat.",
       "points": 3
      }
     ],
     "round": "half"
    },
    {
     "code": "OL1",
     "title": "Utiliser les outils de langue pour produire des énoncés oraux ou écrits.",
     "points": 8.0,
     "blocks": [
      {
       "t": "note",
       "text": "Item 1. Complète les phrases avec le mot qui convient : au – à – en",
       "dir": "ltr",
       "id": "fr-core-6-b13"
      },
      {
       "t": "select",
       "prompt": "Nous voyageons ___ bus.",
       "options": [
        "au",
        "à",
        "en"
       ],
       "answer": "en",
       "points": 1,
       "dir": "ltr",
       "id": "fr-core-6-b14",
       "art": "🚌"
      },
      {
       "t": "select",
       "prompt": "Je pars ___ vacances.",
       "options": [
        "au",
        "à",
        "en"
       ],
       "answer": "en",
       "points": 1,
       "dir": "ltr",
       "id": "fr-core-6-b15"
      },
      {
       "t": "select",
       "prompt": "Léa va ___ l’école.",
       "options": [
        "au",
        "à",
        "en"
       ],
       "answer": "à",
       "points": 1,
       "dir": "ltr",
       "id": "fr-core-6-b16",
       "art": "🏫"
      },
      {
       "t": "note",
       "text": "Item 2. Relie :",
       "dir": "ltr",
       "id": "fr-core-6-b17"
      },
      {
       "t": "link",
       "prompt": "Relie.",
       "left": [
        "Il",
        "Vous",
        "Je",
        "Nous"
       ],
       "right": [
        "êtes",
        "est",
        "suis",
        "sommes"
       ],
       "answer": [
        1,
        0,
        2,
        3
       ],
       "points": 4,
       "dir": "ltr",
       "id": "fr-core-6-b18"
      },
      {
       "t": "note",
       "text": "Item 3. Relie :",
       "dir": "ltr",
       "id": "fr-core-6-b19"
      },
      {
       "t": "link",
       "prompt": "Relie.",
       "left": [
        "Il",
        "Vous",
        "Nous"
       ],
       "right": [
        "allons",
        "allez",
        "va"
       ],
       "answer": [
        2,
        1,
        0
       ],
       "points": 3,
       "dir": "ltr",
       "id": "fr-core-6-b20"
      },
      {
       "t": "note",
       "text": "Item 4. Relie :",
       "dir": "ltr",
       "id": "fr-core-6-b21"
      },
      {
       "t": "link",
       "prompt": "Relie.",
       "left": [
        "Il",
        "Vous",
        "Tu",
        "Nous"
       ],
       "right": [
        "avons",
        "a",
        "as",
        "avez"
       ],
       "answer": [
        1,
        3,
        2,
        0
       ],
       "points": 4,
       "dir": "ltr",
       "id": "fr-core-6-b22"
      }
     ],
     "round": "half"
    },
    {
     "code": "PE1",
     "title": "Écrire des mots contenant les graphèmes étudiés",
     "points": 4.0,
     "blocks": [
      {
       "t": "note",
       "text": "Item 1. Complète chaque mot par le bon graphème : au – eau – oi – an",
       "dir": "ltr",
       "id": "fr-core-6-b23"
      },
      {
       "t": "fill",
       "prompt": "Une b ___ ane",
       "answers": [
        "an"
       ],
       "points": 1,
       "numeric": false,
       "dir": "ltr",
       "id": "fr-core-6-b24",
       "bank": [
        "an",
        "eau"
       ]
      },
      {
       "t": "fill",
       "prompt": "Un chap ___",
       "answers": [
        "eau"
       ],
       "points": 1,
       "numeric": false,
       "dir": "ltr",
       "id": "fr-core-6-b25",
       "bank": [
        "eau",
        "an"
       ]
      },
      {
       "t": "fill",
       "prompt": "Un ois ___",
       "answers": [
        "eau"
       ],
       "points": 1,
       "numeric": false,
       "dir": "ltr",
       "id": "fr-core-6-b26",
       "bank": [
        "eau",
        "an"
       ]
      },
      {
       "t": "note",
       "text": "Item 2. Écris les mots dictés (appuie sur 🔊 pour écouter) :",
       "dir": "ltr",
       "id": "fr-core-6-b27"
      },
      {
       "t": "dictation",
       "id": "fr-core-6-b28",
       "dir": "ltr",
       "lang": "fr",
       "prompt": "Écris les mots dictés :",
       "words": [
        "un ours",
        "une boîte",
        "une banane",
        "une clé"
       ],
       "points": 4
      }
     ],
     "round": "half"
    },
    {
     "code": "PE2",
     "title": "Écrire des phrases",
     "points": 2.0,
     "blocks": [
      {
       "t": "note",
       "text": "Forme des phrases avec les mots donnés :",
       "dir": "ltr",
       "id": "fr-core-6-b32"
      },
      {
       "t": "order",
       "mode": "slots",
       "prompt": "Remets les mots dans l’ordre pour former une phrase.",
       "items": [
        "Karim",
        "habite",
        "à",
        "la",
        "campagne."
       ],
       "alts": [
        [
         "Karim",
         "habite",
         "à",
         "la",
         "campagne."
        ]
       ],
       "points": 1,
       "id": "fr-core-6-b33",
       "dir": "ltr"
      },
      {
       "t": "order",
       "mode": "slots",
       "prompt": "Remets les mots dans l’ordre pour former une phrase.",
       "items": [
        "Yassin",
        "est",
        "au",
        "jardin."
       ],
       "alts": [
        [
         "Yassin",
         "est",
         "au",
         "jardin."
        ]
       ],
       "points": 1,
       "id": "fr-core-6-b34",
       "dir": "ltr"
      }
     ],
     "round": "half"
    }
   ]
  },
  {
   "id": "fr-core-7",
   "num": 7,
   "title": "Modèle 7",
   "subtitle": "Évaluation périodique · Période 1",
   "group": "Évaluations périodiques",
   "sections": [
    {
     "code": "LC1",
     "title": "Lire et comprendre des mots et des phrases simples.",
     "points": 6.0,
     "blocks": [
      {
       "t": "note",
       "text": "Item 1. Relie chaque mot à l’image qui correspond (tape l’image, puis le mot) :",
       "dir": "ltr",
       "id": "fr-core-7-b1"
      },
      {
       "t": "link",
       "prompt": "Relie.",
       "left": [
        "🚗",
        "⛵",
        "🏍️",
        "🎁"
       ],
       "right": [
        "Un bateau",
        "Une voiture",
        "Une moto",
        "Un cadeau"
       ],
       "answer": [
        1,
        0,
        2,
        3
       ],
       "points": 4,
       "dir": "ltr",
       "id": "fr-core-7-b2"
      },
      {
       "t": "note",
       "text": "Item 2. Lis les phrases et choisis le numéro sous l’image correspondante :",
       "dir": "ltr",
       "id": "fr-core-7-b3"
      },
      {
       "t": "fill",
       "prompt": "___",
       "answers": [
        "4"
       ],
       "points": 1,
       "numeric": false,
       "dir": "ltr",
       "id": "fr-core-7-b4",
       "art": "⛵",
       "sents": [
        "C’est un chameau.",
        "C’est un autobus.",
        "C’est une olive.",
        "C’est un bateau.",
        "C’est un cadeau."
       ],
       "noIdx": true,
       "bank": [
        "1",
        "2",
        "3",
        "4",
        "5"
       ]
      },
      {
       "t": "fill",
       "prompt": "___",
       "answers": [
        "1"
       ],
       "points": 1,
       "numeric": false,
       "dir": "ltr",
       "id": "fr-core-7-b5",
       "art": "🐪",
       "sents": [
        "C’est un chameau.",
        "C’est un autobus.",
        "C’est une olive.",
        "C’est un bateau.",
        "C’est un cadeau."
       ],
       "noIdx": true,
       "bank": [
        "1",
        "2",
        "3",
        "4",
        "5"
       ]
      },
      {
       "t": "fill",
       "prompt": "___",
       "answers": [
        "5"
       ],
       "points": 1,
       "numeric": false,
       "dir": "ltr",
       "id": "fr-core-7-b6",
       "art": "🎁",
       "sents": [
        "C’est un chameau.",
        "C’est un autobus.",
        "C’est une olive.",
        "C’est un bateau.",
        "C’est un cadeau."
       ],
       "noIdx": true,
       "bank": [
        "1",
        "2",
        "3",
        "4",
        "5"
       ]
      },
      {
       "t": "fill",
       "prompt": "___",
       "answers": [
        "2"
       ],
       "points": 1,
       "numeric": false,
       "dir": "ltr",
       "id": "fr-core-7-b7",
       "art": "🚌",
       "sents": [
        "C’est un chameau.",
        "C’est un autobus.",
        "C’est une olive.",
        "C’est un bateau.",
        "C’est un cadeau."
       ],
       "noIdx": true,
       "bank": [
        "1",
        "2",
        "3",
        "4",
        "5"
       ]
      },
      {
       "t": "fill",
       "prompt": "___",
       "answers": [
        "3"
       ],
       "points": 1,
       "numeric": false,
       "dir": "ltr",
       "id": "fr-core-7-b8",
       "art": "🫒",
       "sents": [
        "C’est un chameau.",
        "C’est un autobus.",
        "C’est une olive.",
        "C’est un bateau.",
        "C’est un cadeau."
       ],
       "noIdx": true,
       "bank": [
        "1",
        "2",
        "3",
        "4",
        "5"
       ]
      },
      {
       "t": "note",
       "text": "Item 3. Observe l’image et choisis la phrase correspondante :",
       "dir": "ltr",
       "id": "fr-core-7-b9"
      },
      {
       "t": "choice",
       "id": "fr-core-7-b10",
       "dir": "ltr",
       "prompt": "Choisis la phrase qui correspond à l’image :",
       "pic": "👦🎁",
       "options": [
        "Amine tient un cadeau.",
        "Amine tient un bateau.",
        "Amine tient une moto."
       ],
       "answer": "Amine tient un cadeau.",
       "points": 3
      }
     ],
     "round": "half"
    },
    {
     "code": "OL1",
     "title": "Utiliser les outils de langue pour produire des énoncés oraux ou écrits.",
     "points": 8.0,
     "blocks": [
      {
       "t": "note",
       "text": "Item 1. Complète avec le pronom qui convient : Je – Tu – Il – Elle",
       "dir": "ltr",
       "id": "fr-core-7-b13"
      },
      {
       "t": "select",
       "prompt": "___ t’appelles Amine.",
       "options": [
        "Je",
        "Tu",
        "Il",
        "Elle"
       ],
       "answer": "Tu",
       "points": 1,
       "dir": "ltr",
       "id": "fr-core-7-b14"
      },
      {
       "t": "select",
       "prompt": "___ m’appelle Sarah.",
       "options": [
        "Je",
        "Tu",
        "Il",
        "Elle"
       ],
       "answer": "Je",
       "points": 1,
       "dir": "ltr",
       "id": "fr-core-7-b15"
      },
      {
       "t": "select",
       "prompt": "___ s’appelle Lina.",
       "options": [
        "Je",
        "Tu",
        "Il",
        "Elle"
       ],
       "answer": "Elle",
       "points": 1,
       "dir": "ltr",
       "id": "fr-core-7-b16"
      },
      {
       "t": "select",
       "prompt": "___ s’appelle Mehdi.",
       "options": [
        "Je",
        "Tu",
        "Il",
        "Elle"
       ],
       "answer": "Il",
       "points": 1,
       "dir": "ltr",
       "id": "fr-core-7-b17"
      },
      {
       "t": "note",
       "text": "Item 2. Relie :",
       "dir": "ltr",
       "id": "fr-core-7-b18"
      },
      {
       "t": "link",
       "prompt": "Relie.",
       "left": [
        "Je",
        "Tu",
        "Il"
       ],
       "right": [
        "s’appelle",
        "t’appelles",
        "m’appelle"
       ],
       "answer": [
        2,
        1,
        0
       ],
       "points": 3,
       "dir": "ltr",
       "id": "fr-core-7-b19"
      },
      {
       "t": "note",
       "text": "Item 3. Relie :",
       "dir": "ltr",
       "id": "fr-core-7-b20"
      },
      {
       "t": "link",
       "prompt": "Relie.",
       "left": [
        "Je",
        "Tu",
        "Il",
        "Nous"
       ],
       "right": [
        "suis",
        "est",
        "es",
        "sommes"
       ],
       "answer": [
        0,
        2,
        1,
        3
       ],
       "points": 4,
       "dir": "ltr",
       "id": "fr-core-7-b21"
      }
     ],
     "round": "half"
    },
    {
     "code": "PE1",
     "title": "Écrire des mots contenant les graphèmes étudiés",
     "points": 4.0,
     "blocks": [
      {
       "t": "note",
       "text": "Item 1. Complète chaque mot par le bon graphème : oi – o – au – eau",
       "dir": "ltr",
       "id": "fr-core-7-b22"
      },
      {
       "t": "fill",
       "prompt": "Une v ___ ture.",
       "answers": [
        "oi"
       ],
       "points": 1,
       "numeric": false,
       "dir": "ltr",
       "id": "fr-core-7-b23",
       "bank": [
        "oi",
        "eau",
        "o",
        "roi"
       ]
      },
      {
       "t": "fill",
       "prompt": "Un bat ___",
       "answers": [
        "eau"
       ],
       "points": 1,
       "numeric": false,
       "dir": "ltr",
       "id": "fr-core-7-b24",
       "bank": [
        "eau",
        "oi",
        "o",
        "roi"
       ]
      },
      {
       "t": "fill",
       "prompt": "Une m ___ to.",
       "answers": [
        "o"
       ],
       "points": 1,
       "numeric": false,
       "dir": "ltr",
       "id": "fr-core-7-b25",
       "bank": [
        "o",
        "oi",
        "eau",
        "roi"
       ]
      },
      {
       "t": "note",
       "text": "Item 2. Je remets les lettres en ordre pour former un mot.",
       "dir": "ltr",
       "id": "fr-core-7-b26"
      },
      {
       "t": "fill",
       "prompt": "a-u-e ___",
       "answers": [
        "eau"
       ],
       "points": 1,
       "numeric": false,
       "dir": "ltr",
       "id": "fr-core-7-b27",
       "bank": [
        "eau",
        "oi",
        "o",
        "roi"
       ]
      },
      {
       "t": "fill",
       "prompt": "i-o-r ___",
       "answers": [
        "roi"
       ],
       "points": 1,
       "numeric": false,
       "dir": "ltr",
       "id": "fr-core-7-b28",
       "bank": [
        "roi",
        "oi",
        "eau",
        "o"
       ]
      },
      {
       "t": "fill",
       "prompt": "o-t-m-o ___",
       "answers": [
        "moto"
       ],
       "points": 1,
       "numeric": false,
       "dir": "ltr",
       "id": "fr-core-7-b29",
       "bank": [
        "moto",
        "oi",
        "eau",
        "o"
       ]
      },
      {
       "t": "fill",
       "prompt": "a-b-t-e-a-u ___",
       "answers": [
        "bateau"
       ],
       "points": 1,
       "numeric": false,
       "dir": "ltr",
       "id": "fr-core-7-b30",
       "bank": [
        "bateau",
        "eau",
        "roi",
        "moto"
       ]
      },
      {
       "t": "note",
       "text": "Item 3. Écris les mots dictés (appuie sur 🔊 pour écouter) :",
       "dir": "ltr",
       "id": "fr-core-7-b31"
      },
      {
       "t": "dictation",
       "id": "fr-core-7-b32",
       "dir": "ltr",
       "lang": "fr",
       "prompt": "Écris les mots dictés :",
       "words": [
        "un chameau",
        "une moto",
        "un cadeau",
        "une olive"
       ],
       "points": 4
      }
     ],
     "round": "half"
    },
    {
     "code": "PE2",
     "title": "Écrire des phrases",
     "points": 2.0,
     "blocks": [
      {
       "t": "note",
       "text": "Forme des phrases avec les mots donnés :",
       "dir": "ltr",
       "id": "fr-core-7-b36"
      },
      {
       "t": "order",
       "mode": "slots",
       "prompt": "Remets les mots dans l’ordre pour former une phrase.",
       "items": [
        "Amine",
        "tient",
        "un",
        "cadeau."
       ],
       "alts": [
        [
         "Amine",
         "tient",
         "un",
         "cadeau."
        ]
       ],
       "points": 1,
       "id": "fr-core-7-b37",
       "dir": "ltr"
      },
      {
       "t": "order",
       "mode": "slots",
       "prompt": "Remets les mots dans l’ordre pour former une phrase.",
       "items": [
        "Je",
        "m’appelle",
        "Karim."
       ],
       "alts": [
        [
         "Je",
         "m’appelle",
         "Karim."
        ]
       ],
       "points": 1,
       "id": "fr-core-7-b38",
       "dir": "ltr"
      }
     ],
     "round": "half"
    }
   ]
  },
  {
   "id": "fr-core-8",
   "num": 8,
   "title": "Modèle 8",
   "subtitle": "Évaluation périodique · Période 1",
   "group": "Évaluations périodiques",
   "sections": [
    {
     "code": "LC1",
     "title": "Lire et comprendre des mots et des phrases simples.",
     "points": 6.0,
     "blocks": [
      {
       "t": "note",
       "text": "Item 1. Relie chaque mot à l’image qui correspond (tape l’image, puis le mot) :",
       "dir": "ltr",
       "id": "fr-core-8-b1"
      },
      {
       "t": "link",
       "prompt": "Relie.",
       "left": [
        "🚌",
        "🏍️",
        "🐪",
        "🫒"
       ],
       "right": [
        "Un autobus",
        "Un chameau",
        "Une olive",
        "Une moto"
       ],
       "answer": [
        0,
        3,
        1,
        2
       ],
       "points": 4,
       "dir": "ltr",
       "id": "fr-core-8-b2"
      },
      {
       "t": "note",
       "text": "Item 2. Lis les phrases et choisis le numéro sous l’image correspondante :",
       "dir": "ltr",
       "id": "fr-core-8-b3"
      },
      {
       "t": "fill",
       "prompt": "___",
       "answers": [
        "4"
       ],
       "points": 1,
       "numeric": false,
       "dir": "ltr",
       "id": "fr-core-8-b4",
       "art": "🐪",
       "sents": [
        "Le soleil est jaune.",
        "Le bateau est bleu.",
        "L’autobus roule.",
        "Le chameau marche.",
        "La moto est rouge."
       ],
       "noIdx": true,
       "bank": [
        "1",
        "2",
        "3",
        "4",
        "5"
       ]
      },
      {
       "t": "fill",
       "prompt": "___",
       "answers": [
        "1"
       ],
       "points": 1,
       "numeric": false,
       "dir": "ltr",
       "id": "fr-core-8-b5",
       "art": "☀️",
       "sents": [
        "Le soleil est jaune.",
        "Le bateau est bleu.",
        "L’autobus roule.",
        "Le chameau marche.",
        "La moto est rouge."
       ],
       "noIdx": true,
       "bank": [
        "1",
        "2",
        "3",
        "4",
        "5"
       ]
      },
      {
       "t": "fill",
       "prompt": "___",
       "answers": [
        "5"
       ],
       "points": 1,
       "numeric": false,
       "dir": "ltr",
       "id": "fr-core-8-b6",
       "art": "🏍️",
       "sents": [
        "Le soleil est jaune.",
        "Le bateau est bleu.",
        "L’autobus roule.",
        "Le chameau marche.",
        "La moto est rouge."
       ],
       "noIdx": true,
       "bank": [
        "1",
        "2",
        "3",
        "4",
        "5"
       ]
      },
      {
       "t": "fill",
       "prompt": "___",
       "answers": [
        "2"
       ],
       "points": 1,
       "numeric": false,
       "dir": "ltr",
       "id": "fr-core-8-b7",
       "art": "⛵",
       "sents": [
        "Le soleil est jaune.",
        "Le bateau est bleu.",
        "L’autobus roule.",
        "Le chameau marche.",
        "La moto est rouge."
       ],
       "noIdx": true,
       "bank": [
        "1",
        "2",
        "3",
        "4",
        "5"
       ]
      },
      {
       "t": "fill",
       "prompt": "___",
       "answers": [
        "3"
       ],
       "points": 1,
       "numeric": false,
       "dir": "ltr",
       "id": "fr-core-8-b8",
       "art": "🚌",
       "sents": [
        "Le soleil est jaune.",
        "Le bateau est bleu.",
        "L’autobus roule.",
        "Le chameau marche.",
        "La moto est rouge."
       ],
       "noIdx": true,
       "bank": [
        "1",
        "2",
        "3",
        "4",
        "5"
       ]
      },
      {
       "t": "note",
       "text": "Item 3. Observe l’image et choisis la phrase correspondante :",
       "dir": "ltr",
       "id": "fr-core-8-b9"
      },
      {
       "t": "choice",
       "id": "fr-core-8-b10",
       "dir": "ltr",
       "prompt": "Choisis la phrase qui correspond à l’image :",
       "pic": "👦🚲",
       "options": [
        "Karim fait du vélo.",
        "Karim fait de la moto.",
        "Karim fait un cadeau."
       ],
       "answer": "Karim fait du vélo.",
       "points": 3
      }
     ],
     "round": "half"
    },
    {
     "code": "OL1",
     "title": "Utiliser les outils de langue pour produire des énoncés oraux ou écrits.",
     "points": 8.0,
     "blocks": [
      {
       "t": "note",
       "text": "Item 1. Complète avec le verbe qui convient : suis – es – est – sommes",
       "dir": "ltr",
       "id": "fr-core-8-b13"
      },
      {
       "t": "select",
       "prompt": "Je ___ Karim.",
       "options": [
        "suis",
        "es",
        "est",
        "sommes"
       ],
       "answer": "suis",
       "points": 1,
       "dir": "ltr",
       "id": "fr-core-8-b14"
      },
      {
       "t": "select",
       "prompt": "Tu ___ mon ami.",
       "options": [
        "suis",
        "es",
        "est",
        "sommes"
       ],
       "answer": "es",
       "points": 1,
       "dir": "ltr",
       "id": "fr-core-8-b15"
      },
      {
       "t": "select",
       "prompt": "Il ___ grand.",
       "options": [
        "suis",
        "es",
        "est",
        "sommes"
       ],
       "answer": "est",
       "points": 1,
       "dir": "ltr",
       "id": "fr-core-8-b16"
      },
      {
       "t": "select",
       "prompt": "Nous ___ amis.",
       "options": [
        "suis",
        "es",
        "est",
        "sommes"
       ],
       "answer": "sommes",
       "points": 1,
       "dir": "ltr",
       "id": "fr-core-8-b17"
      },
      {
       "t": "note",
       "text": "Item 2. Je classe : choisis le graphème de chaque mot.",
       "dir": "ltr",
       "id": "fr-core-8-b18"
      },
      {
       "t": "select",
       "prompt": "moto ___",
       "options": [
        "oi",
        "o",
        "au",
        "eau"
       ],
       "answer": "o",
       "points": 1,
       "dir": "ltr",
       "id": "fr-core-8-b19"
      },
      {
       "t": "select",
       "prompt": "roi ___",
       "options": [
        "oi",
        "o",
        "au",
        "eau"
       ],
       "answer": "oi",
       "points": 1,
       "dir": "ltr",
       "id": "fr-core-8-b20"
      },
      {
       "t": "select",
       "prompt": "jaune ___",
       "options": [
        "oi",
        "o",
        "au",
        "eau"
       ],
       "answer": "au",
       "points": 1,
       "dir": "ltr",
       "id": "fr-core-8-b21"
      },
      {
       "t": "select",
       "prompt": "chapeau ___",
       "options": [
        "oi",
        "o",
        "au",
        "eau"
       ],
       "answer": "eau",
       "points": 1,
       "dir": "ltr",
       "id": "fr-core-8-b22"
      },
      {
       "t": "select",
       "prompt": "voiture ___",
       "options": [
        "oi",
        "o",
        "au",
        "eau"
       ],
       "answer": "oi",
       "points": 1,
       "dir": "ltr",
       "id": "fr-core-8-b23",
       "art": "🚗"
      },
      {
       "t": "select",
       "prompt": "piano ___",
       "options": [
        "oi",
        "o",
        "au",
        "eau"
       ],
       "answer": "o",
       "points": 1,
       "dir": "ltr",
       "id": "fr-core-8-b24"
      },
      {
       "t": "note",
       "text": "Item 3. Relie :",
       "dir": "ltr",
       "id": "fr-core-8-b25"
      },
      {
       "t": "link",
       "prompt": "Relie.",
       "left": [
        "Je",
        "Tu",
        "Il"
       ],
       "right": [
        "m’appelle",
        "s’appelle",
        "t’appelles"
       ],
       "answer": [
        0,
        2,
        1
       ],
       "points": 3,
       "dir": "ltr",
       "id": "fr-core-8-b26"
      },
      {
       "t": "note",
       "text": "Item 4. Relie :",
       "dir": "ltr",
       "id": "fr-core-8-b27"
      },
      {
       "t": "link",
       "prompt": "Relie.",
       "left": [
        "Le soleil",
        "L’olive",
        "La moto",
        "Le bateau"
       ],
       "right": [
        "jaune",
        "rouge",
        "bleu",
        "verte"
       ],
       "answer": [
        0,
        3,
        1,
        2
       ],
       "points": 4,
       "dir": "ltr",
       "id": "fr-core-8-b28"
      }
     ],
     "round": "half"
    },
    {
     "code": "PE1",
     "title": "Écrire des mots contenant les graphèmes étudiés",
     "points": 4.0,
     "blocks": [
      {
       "t": "note",
       "text": "Item 1. Complète chaque mot par le bon graphème : oi – o – au – eau",
       "dir": "ltr",
       "id": "fr-core-8-b29"
      },
      {
       "t": "fill",
       "prompt": "Un ois ___",
       "answers": [
        "eau"
       ],
       "points": 1,
       "numeric": false,
       "dir": "ltr",
       "id": "fr-core-8-b30",
       "bank": [
        "eau",
        "oi",
        "au",
        "le roi"
       ]
      },
      {
       "t": "fill",
       "prompt": "Le r ___",
       "answers": [
        "oi"
       ],
       "points": 1,
       "numeric": false,
       "dir": "ltr",
       "id": "fr-core-8-b31",
       "bank": [
        "oi",
        "eau",
        "au"
       ]
      },
      {
       "t": "fill",
       "prompt": "J ___ ne.",
       "answers": [
        "au"
       ],
       "points": 1,
       "numeric": false,
       "dir": "ltr",
       "id": "fr-core-8-b32",
       "bank": [
        "au",
        "eau",
        "oi"
       ]
      },
      {
       "t": "note",
       "text": "Item 2. Écris les mots dictés (appuie sur 🔊 pour écouter) :",
       "dir": "ltr",
       "id": "fr-core-8-b33"
      },
      {
       "t": "dictation",
       "id": "fr-core-8-b34",
       "dir": "ltr",
       "lang": "fr",
       "prompt": "Écris les mots dictés :",
       "words": [
        "le roi",
        "un oiseau",
        "le soleil",
        "une pomme"
       ],
       "points": 4
      }
     ],
     "round": "half"
    },
    {
     "code": "PE2",
     "title": "Écrire des phrases",
     "points": 2.0,
     "blocks": [
      {
       "t": "note",
       "text": "Forme des phrases avec les mots donnés :",
       "dir": "ltr",
       "id": "fr-core-8-b38"
      },
      {
       "t": "fill",
       "prompt": "roule L’ autobus 🚌 ___",
       "answers": [
        "L’autobus roule."
       ],
       "points": 1,
       "numeric": false,
       "dir": "ltr",
       "id": "fr-core-8-b39"
      },
      {
       "t": "order",
       "mode": "slots",
       "prompt": "Remets les mots dans l’ordre pour former une phrase.",
       "items": [
        "Le",
        "chameau",
        "marche."
       ],
       "alts": [
        [
         "Le",
         "chameau",
         "marche."
        ]
       ],
       "points": 1,
       "id": "fr-core-8-b40",
       "dir": "ltr"
      }
     ],
     "round": "half"
    }
   ]
  },
  {
   "id": "fr-core-9",
   "num": 9,
   "title": "Modèle 9",
   "subtitle": "Évaluation périodique · Période 1",
   "group": "Évaluations périodiques",
   "sections": [
    {
     "code": "LC1",
     "title": "Lire et comprendre des mots et des phrases simples.",
     "points": 6.0,
     "blocks": [
      {
       "t": "note",
       "text": "Item 1. Relie chaque mot à l’image qui correspond (tape l’image, puis le mot) :",
       "dir": "ltr",
       "id": "fr-core-9-b1"
      },
      {
       "t": "link",
       "prompt": "Relie.",
       "left": [
        "🧒",
        "🎁",
        "⛵",
        "🫒"
       ],
       "right": [
        "Un cadeau",
        "Une olive",
        "Un bateau",
        "Un ami"
       ],
       "answer": [
        3,
        0,
        2,
        1
       ],
       "points": 4,
       "dir": "ltr",
       "id": "fr-core-9-b2"
      },
      {
       "t": "note",
       "text": "Item 2. Lis les phrases et choisis le numéro sous l’image correspondante :",
       "dir": "ltr",
       "id": "fr-core-9-b3"
      },
      {
       "t": "fill",
       "prompt": "___",
       "answers": [
        "4"
       ],
       "points": 1,
       "numeric": false,
       "dir": "ltr",
       "id": "fr-core-9-b4",
       "art": "🐪",
       "sents": [
        "Le cadeau est jaune.",
        "L’olive est verte.",
        "Le bateau est sur l’eau.",
        "Le chameau est dans le désert.",
        "C’est un autobus."
       ],
       "noIdx": true,
       "bank": [
        "1",
        "2",
        "3",
        "4",
        "5"
       ]
      },
      {
       "t": "fill",
       "prompt": "___",
       "answers": [
        "1"
       ],
       "points": 1,
       "numeric": false,
       "dir": "ltr",
       "id": "fr-core-9-b5",
       "art": "🎁",
       "sents": [
        "Le cadeau est jaune.",
        "L’olive est verte.",
        "Le bateau est sur l’eau.",
        "Le chameau est dans le désert.",
        "C’est un autobus."
       ],
       "noIdx": true,
       "bank": [
        "1",
        "2",
        "3",
        "4",
        "5"
       ]
      },
      {
       "t": "fill",
       "prompt": "___",
       "answers": [
        "5"
       ],
       "points": 1,
       "numeric": false,
       "dir": "ltr",
       "id": "fr-core-9-b6",
       "art": "🚌",
       "sents": [
        "Le cadeau est jaune.",
        "L’olive est verte.",
        "Le bateau est sur l’eau.",
        "Le chameau est dans le désert.",
        "C’est un autobus."
       ],
       "noIdx": true,
       "bank": [
        "1",
        "2",
        "3",
        "4",
        "5"
       ]
      },
      {
       "t": "fill",
       "prompt": "___",
       "answers": [
        "2"
       ],
       "points": 1,
       "numeric": false,
       "dir": "ltr",
       "id": "fr-core-9-b7",
       "art": "🫒",
       "sents": [
        "Le cadeau est jaune.",
        "L’olive est verte.",
        "Le bateau est sur l’eau.",
        "Le chameau est dans le désert.",
        "C’est un autobus."
       ],
       "noIdx": true,
       "bank": [
        "1",
        "2",
        "3",
        "4",
        "5"
       ]
      },
      {
       "t": "fill",
       "prompt": "___",
       "answers": [
        "3"
       ],
       "points": 1,
       "numeric": false,
       "dir": "ltr",
       "id": "fr-core-9-b8",
       "art": "⛵",
       "sents": [
        "Le cadeau est jaune.",
        "L’olive est verte.",
        "Le bateau est sur l’eau.",
        "Le chameau est dans le désert.",
        "C’est un autobus."
       ],
       "noIdx": true,
       "bank": [
        "1",
        "2",
        "3",
        "4",
        "5"
       ]
      },
      {
       "t": "note",
       "text": "Item 3. Observe l’image et choisis la phrase correspondante :",
       "dir": "ltr",
       "id": "fr-core-9-b9"
      },
      {
       "t": "choice",
       "id": "fr-core-9-b10",
       "dir": "ltr",
       "prompt": "Choisis la phrase qui correspond à l’image :",
       "pic": "👧",
       "options": [
        "Elle s’appelle Karima.",
        "Il s’appelle Karima.",
        "Tu t’appelles Karima."
       ],
       "answer": "Elle s’appelle Karima.",
       "points": 3
      }
     ],
     "round": "half"
    },
    {
     "code": "OL1",
     "title": "Utiliser les outils de langue pour produire des énoncés oraux ou écrits.",
     "points": 8.0,
     "blocks": [
      {
       "t": "note",
       "text": "Item 1. Complète avec m’appelle, t’appelles ou s’appelle : m’appelle – t’appelles – s’appelle",
       "dir": "ltr",
       "id": "fr-core-9-b13"
      },
      {
       "t": "select",
       "prompt": "Bonjour, je ___ Youssef.",
       "options": [
        "m’appelle",
        "t’appelles",
        "s’appelle"
       ],
       "answer": "m’appelle",
       "points": 1,
       "dir": "ltr",
       "id": "fr-core-9-b14"
      },
      {
       "t": "select",
       "prompt": "Et toi, comment ___-tu ?",
       "options": [
        "m’appelle",
        "t’appelles",
        "s’appelle"
       ],
       "answer": "t’appelles",
       "points": 1,
       "dir": "ltr",
       "id": "fr-core-9-b15"
      },
      {
       "t": "select",
       "prompt": "C’est mon ami, il ___ Hamza.",
       "options": [
        "m’appelle",
        "t’appelles",
        "s’appelle"
       ],
       "answer": "s’appelle",
       "points": 1,
       "dir": "ltr",
       "id": "fr-core-9-b16"
      },
      {
       "t": "select",
       "prompt": "C’est ma camarade, elle ___ Rim.",
       "options": [
        "m’appelle",
        "t’appelles",
        "s’appelle"
       ],
       "answer": "s’appelle",
       "points": 1,
       "dir": "ltr",
       "id": "fr-core-9-b17"
      },
      {
       "t": "note",
       "text": "Item 2. Relie :",
       "dir": "ltr",
       "id": "fr-core-9-b18"
      },
      {
       "t": "link",
       "prompt": "Relie.",
       "left": [
        "Je",
        "Tu",
        "Il"
       ],
       "right": [
        "m’appelle",
        "t’appelles",
        "s’appelle"
       ],
       "answer": [
        0,
        1,
        2
       ],
       "points": 3,
       "dir": "ltr",
       "id": "fr-core-9-b19"
      },
      {
       "t": "note",
       "text": "Item 3. Relie :",
       "dir": "ltr",
       "id": "fr-core-9-b20"
      },
      {
       "t": "link",
       "prompt": "Relie.",
       "left": [
        "… chameau",
        "… moto",
        "… olive"
       ],
       "right": [
        "L’",
        "La",
        "Le"
       ],
       "answer": [
        2,
        1,
        0
       ],
       "points": 3,
       "dir": "ltr",
       "id": "fr-core-9-b21"
      }
     ],
     "round": "half"
    },
    {
     "code": "PE1",
     "title": "Écrire des mots contenant les graphèmes étudiés",
     "points": 4.0,
     "blocks": [
      {
       "t": "note",
       "text": "Item 1. Complète chaque mot par le bon graphème : on – ou – oi",
       "dir": "ltr",
       "id": "fr-core-9-b22"
      },
      {
       "t": "fill",
       "prompt": "Un ball ___",
       "answers": [
        "on"
       ],
       "points": 1,
       "numeric": false,
       "dir": "ltr",
       "id": "fr-core-9-b23",
       "bank": [
        "on",
        "ou",
        "oi"
       ]
      },
      {
       "t": "fill",
       "prompt": "Une p ___ le.",
       "answers": [
        "ou"
       ],
       "points": 1,
       "numeric": false,
       "dir": "ltr",
       "id": "fr-core-9-b24",
       "bank": [
        "ou",
        "on",
        "oi"
       ]
      },
      {
       "t": "fill",
       "prompt": "Le r ___",
       "answers": [
        "oi"
       ],
       "points": 1,
       "numeric": false,
       "dir": "ltr",
       "id": "fr-core-9-b25",
       "bank": [
        "oi",
        "on",
        "ou"
       ]
      },
      {
       "t": "note",
       "text": "Item 2. Écris les mots dictés (appuie sur 🔊 pour écouter) :",
       "dir": "ltr",
       "id": "fr-core-9-b26"
      },
      {
       "t": "dictation",
       "id": "fr-core-9-b27",
       "dir": "ltr",
       "lang": "fr",
       "prompt": "Écris les mots dictés :",
       "words": [
        "un ballon",
        "une poule",
        "mon prénom",
        "un ami"
       ],
       "points": 4
      }
     ],
     "round": "half"
    },
    {
     "code": "PE2",
     "title": "Écrire des phrases",
     "points": 2.0,
     "blocks": [
      {
       "t": "note",
       "text": "Forme des phrases avec les mots donnés :",
       "dir": "ltr",
       "id": "fr-core-9-b31"
      },
      {
       "t": "order",
       "mode": "slots",
       "prompt": "Remets les mots dans l’ordre pour former une phrase.",
       "items": [
        "Mon",
        "prénom",
        "est",
        "Karim."
       ],
       "alts": [
        [
         "Mon",
         "prénom",
         "est",
         "Karim."
        ]
       ],
       "points": 1,
       "id": "fr-core-9-b32",
       "dir": "ltr"
      },
      {
       "t": "order",
       "mode": "slots",
       "prompt": "Remets les mots dans l’ordre pour former une phrase.",
       "items": [
        "Il",
        "s’appelle",
        "Alami."
       ],
       "alts": [
        [
         "Il",
         "s’appelle",
         "Alami."
        ]
       ],
       "points": 1,
       "id": "fr-core-9-b33",
       "dir": "ltr"
      }
     ],
     "round": "half"
    }
   ]
  },
  {
   "id": "fr-core-10",
   "num": 10,
   "title": "Modèle 10",
   "subtitle": "Évaluation périodique · Période 1",
   "group": "Évaluations périodiques",
   "sections": [
    {
     "code": "LC1",
     "title": "Lire et comprendre des mots et des phrases simples.",
     "points": 6.0,
     "blocks": [
      {
       "t": "note",
       "text": "Item 1. Relie chaque mot à l’image qui correspond (tape l’image, puis le mot) :",
       "dir": "ltr",
       "id": "fr-core-10-b1"
      },
      {
       "t": "link",
       "prompt": "Relie.",
       "left": [
        "🍰",
        "👑",
        "🤖",
        "🐟"
       ],
       "right": [
        "Un poisson",
        "Un robot",
        "Un roi",
        "Un gâteau"
       ],
       "answer": [
        3,
        2,
        1,
        0
       ],
       "points": 4,
       "dir": "ltr",
       "id": "fr-core-10-b2"
      },
      {
       "t": "note",
       "text": "Item 2. Lis les phrases et choisis le numéro sous l’image correspondante :",
       "dir": "ltr",
       "id": "fr-core-10-b3"
      },
      {
       "t": "fill",
       "prompt": "___",
       "answers": [
        "4"
       ],
       "points": 1,
       "numeric": false,
       "dir": "ltr",
       "id": "fr-core-10-b4",
       "art": "🍰",
       "sents": [
        "Le poisson est dans l’eau.",
        "Le roi est au château.",
        "L’oiseau chante.",
        "Le gâteau est bon.",
        "Le robot marche."
       ],
       "noIdx": true,
       "bank": [
        "1",
        "2",
        "3",
        "4",
        "5"
       ]
      },
      {
       "t": "fill",
       "prompt": "___",
       "answers": [
        "1"
       ],
       "points": 1,
       "numeric": false,
       "dir": "ltr",
       "id": "fr-core-10-b5",
       "art": "🐟",
       "sents": [
        "Le poisson est dans l’eau.",
        "Le roi est au château.",
        "L’oiseau chante.",
        "Le gâteau est bon.",
        "Le robot marche."
       ],
       "noIdx": true,
       "bank": [
        "1",
        "2",
        "3",
        "4",
        "5"
       ]
      },
      {
       "t": "fill",
       "prompt": "___",
       "answers": [
        "5"
       ],
       "points": 1,
       "numeric": false,
       "dir": "ltr",
       "id": "fr-core-10-b6",
       "art": "🤖",
       "sents": [
        "Le poisson est dans l’eau.",
        "Le roi est au château.",
        "L’oiseau chante.",
        "Le gâteau est bon.",
        "Le robot marche."
       ],
       "noIdx": true,
       "bank": [
        "1",
        "2",
        "3",
        "4",
        "5"
       ]
      },
      {
       "t": "fill",
       "prompt": "___",
       "answers": [
        "2"
       ],
       "points": 1,
       "numeric": false,
       "dir": "ltr",
       "id": "fr-core-10-b7",
       "art": "🏰",
       "sents": [
        "Le poisson est dans l’eau.",
        "Le roi est au château.",
        "L’oiseau chante.",
        "Le gâteau est bon.",
        "Le robot marche."
       ],
       "noIdx": true,
       "bank": [
        "1",
        "2",
        "3",
        "4",
        "5"
       ]
      },
      {
       "t": "fill",
       "prompt": "___",
       "answers": [
        "3"
       ],
       "points": 1,
       "numeric": false,
       "dir": "ltr",
       "id": "fr-core-10-b8",
       "art": "🐦",
       "sents": [
        "Le poisson est dans l’eau.",
        "Le roi est au château.",
        "L’oiseau chante.",
        "Le gâteau est bon.",
        "Le robot marche."
       ],
       "noIdx": true,
       "bank": [
        "1",
        "2",
        "3",
        "4",
        "5"
       ]
      },
      {
       "t": "note",
       "text": "Item 3. Observe l’image et choisis la phrase correspondante :",
       "dir": "ltr",
       "id": "fr-core-10-b9"
      },
      {
       "t": "choice",
       "id": "fr-core-10-b10",
       "dir": "ltr",
       "prompt": "Choisis la phrase qui correspond à l’image :",
       "pic": "🤴🏰",
       "options": [
        "Le roi est dans le château.",
        "Le roi est dans l’eau.",
        "Le roi est un chameau."
       ],
       "answer": "Le roi est dans le château.",
       "points": 3
      }
     ],
     "round": "half"
    },
    {
     "code": "OL1",
     "title": "Utiliser les outils de langue pour produire des énoncés oraux ou écrits.",
     "points": 8.0,
     "blocks": [
      {
       "t": "note",
       "text": "Item 1. Complète avec l’article qui convient : Le – La – L’",
       "dir": "ltr",
       "id": "fr-core-10-b13"
      },
      {
       "t": "select",
       "prompt": "___ chameau marche.",
       "options": [
        "Le",
        "La",
        "L’"
       ],
       "answer": "Le",
       "points": 1,
       "dir": "ltr",
       "id": "fr-core-10-b14",
       "art": "🐪"
      },
      {
       "t": "select",
       "prompt": "___ olive est verte.",
       "options": [
        "Le",
        "La",
        "L’"
       ],
       "answer": "L’",
       "points": 1,
       "dir": "ltr",
       "id": "fr-core-10-b15"
      },
      {
       "t": "select",
       "prompt": "___ moto est rouge.",
       "options": [
        "Le",
        "La",
        "L’"
       ],
       "answer": "La",
       "points": 1,
       "dir": "ltr",
       "id": "fr-core-10-b16"
      },
      {
       "t": "select",
       "prompt": "___ autobus roule.",
       "options": [
        "Le",
        "La",
        "L’"
       ],
       "answer": "L’",
       "points": 1,
       "dir": "ltr",
       "id": "fr-core-10-b17",
       "art": "🚌"
      },
      {
       "t": "note",
       "text": "Item 2. Je classe : choisis le graphème de chaque mot.",
       "dir": "ltr",
       "id": "fr-core-10-b18"
      },
      {
       "t": "select",
       "prompt": "poisson ___",
       "options": [
        "oi",
        "o",
        "au",
        "eau"
       ],
       "answer": "oi",
       "points": 1,
       "dir": "ltr",
       "id": "fr-core-10-b19",
       "art": "🐟"
      },
      {
       "t": "select",
       "prompt": "stylo ___",
       "options": [
        "oi",
        "o",
        "au",
        "eau"
       ],
       "answer": "o",
       "points": 1,
       "dir": "ltr",
       "id": "fr-core-10-b20"
      },
      {
       "t": "select",
       "prompt": "auto ___",
       "options": [
        "oi",
        "o",
        "au",
        "eau"
       ],
       "answer": "au",
       "points": 1,
       "dir": "ltr",
       "id": "fr-core-10-b21"
      },
      {
       "t": "select",
       "prompt": "beau ___",
       "options": [
        "oi",
        "o",
        "au",
        "eau"
       ],
       "answer": "eau",
       "points": 1,
       "dir": "ltr",
       "id": "fr-core-10-b22"
      },
      {
       "t": "select",
       "prompt": "miroir ___",
       "options": [
        "oi",
        "o",
        "au",
        "eau"
       ],
       "answer": "oi",
       "points": 1,
       "dir": "ltr",
       "id": "fr-core-10-b23"
      },
      {
       "t": "select",
       "prompt": "marteau ___",
       "options": [
        "oi",
        "o",
        "au",
        "eau"
       ],
       "answer": "eau",
       "points": 1,
       "dir": "ltr",
       "id": "fr-core-10-b24"
      },
      {
       "t": "note",
       "text": "Item 3. Relie :",
       "dir": "ltr",
       "id": "fr-core-10-b25"
      },
      {
       "t": "link",
       "prompt": "Relie.",
       "left": [
        "Je",
        "Tu",
        "Il"
       ],
       "right": [
        "t’appelles",
        "m’appelle",
        "s’appelle"
       ],
       "answer": [
        1,
        0,
        2
       ],
       "points": 3,
       "dir": "ltr",
       "id": "fr-core-10-b26"
      }
     ],
     "round": "half"
    },
    {
     "code": "PE1",
     "title": "Écrire des mots contenant les graphèmes étudiés",
     "points": 4.0,
     "blocks": [
      {
       "t": "note",
       "text": "Item 1. Complète chaque mot par le bon graphème : oi – o – au – eau",
       "dir": "ltr",
       "id": "fr-core-10-b27"
      },
      {
       "t": "fill",
       "prompt": "Un gât ___",
       "answers": [
        "eau"
       ],
       "points": 1,
       "numeric": false,
       "dir": "ltr",
       "id": "fr-core-10-b28",
       "bank": [
        "eau",
        "o",
        "oi",
        "moi"
       ]
      },
      {
       "t": "fill",
       "prompt": "Un r ___ bot.",
       "answers": [
        "o"
       ],
       "points": 1,
       "numeric": false,
       "dir": "ltr",
       "id": "fr-core-10-b29",
       "bank": [
        "o",
        "eau",
        "oi",
        "moi"
       ]
      },
      {
       "t": "fill",
       "prompt": "Un p ___ sson.",
       "answers": [
        "oi"
       ],
       "points": 1,
       "numeric": false,
       "dir": "ltr",
       "id": "fr-core-10-b30",
       "bank": [
        "oi",
        "eau",
        "o",
        "moi"
       ]
      },
      {
       "t": "note",
       "text": "Item 2. Je remets les lettres en ordre pour former un mot.",
       "dir": "ltr",
       "id": "fr-core-10-b31"
      },
      {
       "t": "fill",
       "prompt": "u-a-e ___",
       "answers": [
        "eau"
       ],
       "points": 1,
       "numeric": false,
       "dir": "ltr",
       "id": "fr-core-10-b32",
       "bank": [
        "eau",
        "o",
        "oi",
        "moi"
       ]
      },
      {
       "t": "fill",
       "prompt": "i-o-m ___",
       "answers": [
        "moi"
       ],
       "points": 1,
       "numeric": false,
       "dir": "ltr",
       "id": "fr-core-10-b33",
       "bank": [
        "moi",
        "eau",
        "o",
        "oi"
       ]
      },
      {
       "t": "fill",
       "prompt": "o-l-y-t-s ___",
       "answers": [
        "stylo"
       ],
       "points": 1,
       "numeric": false,
       "dir": "ltr",
       "id": "fr-core-10-b34",
       "bank": [
        "stylo",
        "eau",
        "oi",
        "moi"
       ]
      },
      {
       "t": "fill",
       "prompt": "o-i-r ___",
       "answers": [
        "roi"
       ],
       "points": 1,
       "numeric": false,
       "dir": "ltr",
       "id": "fr-core-10-b35",
       "bank": [
        "roi",
        "eau",
        "o",
        "oi"
       ]
      },
      {
       "t": "note",
       "text": "Item 3. Écris les mots dictés (appuie sur 🔊 pour écouter) :",
       "dir": "ltr",
       "id": "fr-core-10-b36"
      },
      {
       "t": "dictation",
       "id": "fr-core-10-b37",
       "dir": "ltr",
       "lang": "fr",
       "prompt": "Écris les mots dictés :",
       "words": [
        "un gâteau",
        "un robot",
        "le poisson",
        "un miroir"
       ],
       "points": 4
      }
     ],
     "round": "half"
    },
    {
     "code": "PE2",
     "title": "Écrire des phrases",
     "points": 2.0,
     "blocks": [
      {
       "t": "note",
       "text": "Forme des phrases avec les mots donnés :",
       "dir": "ltr",
       "id": "fr-core-10-b41"
      },
      {
       "t": "order",
       "mode": "slots",
       "prompt": "Remets les mots dans l’ordre pour former une phrase.",
       "items": [
        "Le",
        "cadeau",
        "est",
        "jaune."
       ],
       "alts": [
        [
         "Le",
         "cadeau",
         "est",
         "jaune."
        ]
       ],
       "points": 1,
       "id": "fr-core-10-b42",
       "dir": "ltr"
      },
      {
       "t": "order",
       "mode": "slots",
       "prompt": "Remets les mots dans l’ordre pour former une phrase.",
       "items": [
        "La",
        "moto",
        "est",
        "rouge."
       ],
       "alts": [
        [
         "La",
         "moto",
         "est",
         "rouge."
        ]
       ],
       "points": 1,
       "id": "fr-core-10-b43",
       "dir": "ltr"
      }
     ],
     "round": "half"
    }
   ]
  },
  {
   "id": "fr-2026-1",
   "num": 1,
   "title": "Contrôle 2026",
   "subtitle": "Contrôle continu · Période 2 · 2026 (40 points, note /10)",
   "group": "Contrôle 2026",
   "sections": [
    {
     "code": "S1",
     "title": "LC1 · LIRE ET COMPRENDRE",
     "points": 10,
     "blocks": [
      {
       "t": "link",
       "prompt": "1. Lis chaque mot ou expression et relie-le à son image.",
       "left": [
        "Deuxième année",
        "Un panda",
        "Habiter",
        "La moto"
       ],
       "right": [
        "",
        "",
        "",
        ""
       ],
       "answer": [
        2,
        1,
        0,
        3
       ],
       "points": 4,
       "id": "fr-2026-1-b1",
       "dir": "ltr",
       "rightImg": [
        "img/fr-house.jpg",
        "img/fr-panda.jpg",
        "img/fr-book.jpg",
        "img/fr-moto.jpg"
       ]
      },
      {
       "t": "page",
       "label": "1 / 4",
       "id": "fr-2026-1-b2"
      },
      {
       "t": "link",
       "prompt": "2. Lis et associe chaque phrase à l’image correspondante.",
       "left": [
        "C’est un vélo.",
        "Ali a une boîte.",
        "C’est un autobus.",
        "Je suis en deuxième année.",
        "Je m’appelle Ali."
       ],
       "right": [
        "",
        "",
        "",
        "",
        ""
       ],
       "answer": [
        3,
        4,
        2,
        1,
        0
       ],
       "points": 5,
       "id": "fr-2026-1-b3",
       "dir": "ltr",
       "rightImg": [
        "img/fr-ali.jpg",
        "img/fr-book.jpg",
        "img/fr-bus.jpg",
        "img/fr-bike.jpg",
        "img/fr-box_boy.jpg"
       ]
      },
      {
       "t": "choice",
       "prompt": "3. Observe l’image et coche (×) la phrase correspondante.",
       "options": [
        "Mon ami a un cadeau.",
        "Mon ami a un vélo."
       ],
       "answer": "Mon ami a un cadeau.",
       "points": 1,
       "img": "img/b0c61542a2.jpg",
       "id": "fr-2026-1-b4"
      },
      {
       "t": "choice",
       "prompt": "Choisis la bonne réponse",
       "options": [
        "Mon ami porte un manteau.",
        "Mon ami est dans le bus."
       ],
       "answer": "Mon ami porte un manteau.",
       "points": 1,
       "img": "img/4f91545765.jpg",
       "id": "fr-2026-1-b5"
      },
      {
       "t": "choice",
       "prompt": "Choisis la bonne réponse",
       "options": [
        "Mon ami a un vélo.",
        "Mon ami a une moto."
       ],
       "answer": "Mon ami a un vélo.",
       "points": 1,
       "img": "img/4e771c2d43.jpg",
       "id": "fr-2026-1-b6"
      },
      {
       "t": "page",
       "label": "2 / 4",
       "id": "fr-2026-1-b7"
      }
     ]
    },
    {
     "code": "S2",
     "title": "OL · OUTILS DE LANGUE",
     "points": 10,
     "blocks": [
      {
       "t": "match",
       "prompt": "1. Relie les pronoms aux formes correctes.",
       "pairs": [
        [
         "Je",
         "suis"
        ],
        [
         "Tu",
         "es"
        ],
        [
         "Il",
         "est"
        ],
        [
         "Nous",
         "sommes"
        ]
       ],
       "options": [
        "suis",
        "est",
        "sommes",
        "es"
       ],
       "extra": [],
       "mode": "slot",
       "points": 4,
       "id": "fr-2026-1-b8"
      },
      {
       "t": "note",
       "text": "2. Entoure la forme correcte pour chaque phrase.",
       "id": "fr-2026-1-b9"
      },
      {
       "t": "choice",
       "prompt": "Je … Salima.",
       "options": [
        "m’appelle",
        "t’appelles"
       ],
       "answer": "m’appelle",
       "points": 1,
       "id": "fr-2026-1-b10"
      },
      {
       "t": "choice",
       "prompt": "C’est une fille. Elle … Karima.",
       "options": [
        "s’appelle",
        "m’appelle"
       ],
       "answer": "s’appelle",
       "points": 1,
       "id": "fr-2026-1-b11"
      },
      {
       "t": "choice",
       "prompt": "Tu es en deuxième année. Tu … Nada.",
       "options": [
        "t’appelles",
        "m’appelle"
       ],
       "answer": "t’appelles",
       "points": 1,
       "id": "fr-2026-1-b12"
      },
      {
       "t": "note",
       "text": "3. Entoure la bonne préposition.",
       "id": "fr-2026-1-b13"
      },
      {
       "t": "choice",
       "prompt": "Nada habite … campagne.",
       "options": [
        "à la",
        "au"
       ],
       "answer": "à la",
       "points": 1,
       "id": "fr-2026-1-b14"
      },
      {
       "t": "choice",
       "prompt": "Tu habites … village.",
       "options": [
        "au",
        "à la"
       ],
       "answer": "au",
       "points": 1,
       "id": "fr-2026-1-b15"
      },
      {
       "t": "choice",
       "prompt": "Elle va à l’école … bus.",
       "options": [
        "en",
        "à"
       ],
       "answer": "en",
       "points": 1,
       "id": "fr-2026-1-b16",
       "art": "🏫"
      },
      {
       "t": "page",
       "label": "3 / 4",
       "id": "fr-2026-1-b17"
      }
     ]
    },
    {
     "code": "S3",
     "title": "PE1 · PRODUIRE À L’ÉCRIT DES MOTS",
     "points": 10,
     "blocks": [
      {
       "t": "choice",
       "prompt": "1. Complète les mots avec le bon graphème. Un mant…",
       "options": [
        "eau",
        "on",
        "au"
       ],
       "answer": "eau",
       "points": 1,
       "img": "img/a483c932b1.jpg",
       "id": "fr-2026-1-b18"
      },
      {
       "t": "choice",
       "prompt": "Une v…ture",
       "options": [
        "oi",
        "an",
        "o"
       ],
       "answer": "oi",
       "points": 1,
       "img": "img/e6006bd9cf.jpg",
       "id": "fr-2026-1-b19"
      },
      {
       "t": "choice",
       "prompt": "Un mout…",
       "options": [
        "on",
        "an",
        "em"
       ],
       "answer": "on",
       "points": 1,
       "img": "img/40e2322de5.jpg",
       "id": "fr-2026-1-b20"
      },
      {
       "t": "dictation",
       "prompt": "2. Écris les 4 mots dictés par l’enseignant(e). (Appuie sur 🔊 pour écouter.)",
       "words": [
        "vélo",
        "moineau",
        "poisson",
        "autobus"
       ],
       "points": 4,
       "id": "fr-2026-1-b21"
      }
     ]
    },
    {
     "code": "S4",
     "title": "PE2 · PRODUIRE À L’ÉCRIT DES PHRASES",
     "points": 10,
     "blocks": [
      {
       "t": "order",
       "mode": "slot",
       "prompt": "1. Remets les mots dans l’ordre pour former des phrases.",
       "items": [
        "s’appelle",
        "Il",
        "Majd"
       ],
       "alts": [
        [
         "Il",
         "s’appelle",
         "Majd"
        ]
       ],
       "points": 1,
       "id": "fr-2026-1-b22"
      },
      {
       "t": "order",
       "mode": "slot",
       "prompt": "Remets les mots dans l’ordre",
       "items": [
        "au village",
        "Nada",
        "habite"
       ],
       "alts": [
        [
         "Nada",
         "habite",
         "au village"
        ]
       ],
       "points": 1,
       "id": "fr-2026-1-b23"
      },
      {
       "t": "order",
       "mode": "slot",
       "prompt": "Remets les mots dans l’ordre",
       "items": [
        "en deuxième année",
        "Je suis"
       ],
       "alts": [
        [
         "Je suis",
         "en deuxième année"
        ]
       ],
       "points": 1,
       "id": "fr-2026-1-b24"
      },
      {
       "t": "order",
       "mode": "slot",
       "prompt": "Remets les mots dans l’ordre",
       "items": [
        "à l’école",
        "Il va",
        "en bus"
       ],
       "alts": [
        [
         "Il va",
         "à l’école",
         "en bus"
        ],
        [
         "Il va",
         "en bus",
         "à l’école"
        ]
       ],
       "points": 1,
       "id": "fr-2026-1-b25",
       "art": "🏫"
      },
      {
       "t": "order",
       "mode": "slot",
       "prompt": "Remets les mots dans l’ordre",
       "items": [
        "est",
        "Mon nom",
        "Majidi"
       ],
       "alts": [
        [
         "Mon nom",
         "est",
         "Majidi"
        ]
       ],
       "points": 1,
       "id": "fr-2026-1-b26"
      },
      {
       "t": "page",
       "label": "4 / 4",
       "id": "fr-2026-1-b27"
      }
     ]
    }
   ]
  }
 ],
 "stage2": {
  "note": "دروس الفترة الثانية · تصحيح فوري · نقطة على 10",
  "models": [
   {
    "id": "fr2-sum",
    "num": "★",
    "title": "Résumé · Période 2 « Mon école »",
    "subtitle": "Toute la période · semaines 1 à 4 · 2e AEP",
    "group": "Résumé · Période 2",
    "nomarks": true,
    "sections": [
     {
      "code": "L1",
      "title": "Semaine 1 · Les lieux et les objets de l’école",
      "points": 0,
      "blocks": [
       {
        "t": "img",
        "src": "img/lf-words-s1.jpg",
        "alt": "",
        "wide": true,
        "dir": "ltr",
        "cls": "card",
        "id": "fr2-sum-b1"
       },
       {
        "t": "text",
        "cls": "fr",
        "title": "Les mots de la semaine 1",
        "body": "La cour, le couloir, la cantine, une classe, la clé, une cloche, une glace, une plante, une plume, la plage, une flûte, le blé. Je lis chaque mot à haute voix et je le montre sur l’image.",
        "dir": "ltr",
        "id": "fr2-sum-b2"
       },
       {
        "t": "note",
        "big": true,
        "text": "Devant chaque nom je mets le bon article. Un ou une : une cantine, une classe, une cloche, une glace, une plante, une plume, une flûte. Le ou la : le couloir, le blé, la cour, la clé, la plage.",
        "dir": "ltr",
        "id": "fr2-sum-b3"
       }
      ]
     },
     {
      "code": "L2",
      "title": "Semaine 2 · J’apprends des mots",
      "points": 0,
      "blocks": [
       {
        "t": "img",
        "src": "img/lf-words.jpg",
        "alt": "",
        "wide": true,
        "dir": "ltr",
        "id": "fr2-sum-b4",
        "cls": "card"
       },
       {
        "t": "text",
        "cls": "fr",
        "title": "Les mots de la semaine 2",
        "body": "Dessiner, lire, écrire, une histoire, colorier, un tricot, un bras, le drapeau, une prune, drôle, gris, des frites. Je lis le mot à haute voix, puis je le montre sur l’image.",
        "dir": "ltr",
        "id": "fr2-sum-b5"
       },
       {
        "t": "note",
        "big": true,
        "text": "Je retiens : dessiner, colorier, lire et écrire sont des verbes. Un tricot, un bras, une prune et une histoire sont des noms.",
        "dir": "ltr",
        "id": "fr2-sum-b6"
       }
      ]
     },
     {
      "code": "L3",
      "title": "Semaine 3 · Dans la classe",
      "points": 0,
      "blocks": [
       {
        "t": "img",
        "src": "img/lf-words-s3.jpg",
        "alt": "",
        "wide": true,
        "dir": "ltr",
        "cls": "card",
        "id": "fr2-sum-b7"
       },
       {
        "t": "text",
        "cls": "fr",
        "title": "Les mots de la semaine 3",
        "body": "La lecture, l’écriture, le dessin, le coloriage, un jouet, des lacets, le boulanger, le nez, un bonnet, violet, le dîner, le goûter.",
        "dir": "ltr",
        "id": "fr2-sum-b8"
       },
       {
        "t": "note",
        "big": true,
        "text": "Le son [ɛ] s’écrit et ou ez : un bonnet, un jouet, le nez, vous lisez. Il s’écrit ets dans des lacets. Tout nom a un article devant lui : la lecture, le dessin, un jouet, des lacets.",
        "dir": "ltr",
        "id": "fr2-sum-b9"
       }
      ]
     },
     {
      "code": "L4",
      "title": "Semaine 4 · À l’école, on écoute",
      "points": 0,
      "blocks": [
       {
        "t": "img",
        "src": "img/lf-words-s4.jpg",
        "alt": "",
        "wide": true,
        "dir": "ltr",
        "cls": "card",
        "id": "fr2-sum-b10"
       },
       {
        "t": "text",
        "cls": "fr",
        "title": "Les mots de la semaine 4",
        "body": "Lever le doigt, écouter, courir, crier, le lait, une baleine, la laine, la neige, une reine, un dromadaire, beige, la fontaine.",
        "dir": "ltr",
        "id": "fr2-sum-b11"
       },
       {
        "t": "note",
        "big": true,
        "text": "ai et ei donnent le même son : le lait, la laine, la neige, une reine, beige. À l’école je lève le doigt et j’écoute ; je ne crie pas et je ne cours pas dans le couloir.",
        "dir": "ltr",
        "id": "fr2-sum-b12"
       }
      ]
     },
     {
      "code": "L5",
      "title": "Les graphèmes de la période",
      "points": 0,
      "blocks": [
       {
        "t": "img",
        "src": "img/lf-graphemes.jpg",
        "alt": "",
        "wide": true,
        "dir": "ltr",
        "id": "fr2-sum-b13",
        "cls": "card"
       },
       {
        "t": "text",
        "cls": "fr",
        "title": "Deux lettres, un seul son",
        "body": "Je lis le graphème, puis le mot entier. Chaque image donne un mot de la période.",
        "dir": "ltr",
        "id": "fr2-sum-b14"
       },
       {
        "t": "list",
        "items": [
         "bl · cl · fl · gl · pl : le blé, la cloche, une flûte, une glace, une plante.",
         "br · tr · pr : un bras, un tricot, une prune.",
         "dr · fr · gr : le drapeau, des frites, gris.",
         "er · et · ez · ets : le boulanger, le bonnet, vous regardez, des lacets.",
         "ai · ei : le lait, la laine, la reine, la neige."
        ],
        "dir": "ltr",
        "id": "fr2-sum-b15"
       },
       {
        "t": "note",
        "big": true,
        "text": "Le graphème s’entend une seule fois : br-a-s, tr-i-cot, pr-u-ne, dr-a-peau, fr-i-tes, gr-i-s.",
        "dir": "ltr",
        "id": "fr2-sum-b16"
       }
      ]
     },
     {
      "code": "L6",
      "title": "Les articles",
      "points": 0,
      "blocks": [
       {
        "t": "text",
        "cls": "fr",
        "title": "Articles définis et indéfinis",
        "body": "Devant un nom, je mets le bon article : un ou une pour un nom qu’on ne connaît pas encore, le, la ou l’ pour un nom qu’on connaît.",
        "dir": "ltr",
        "id": "fr2-sum-b17"
       },
       {
        "t": "list",
        "items": [
         "un : un bras, un tricot, un cahier.",
         "une : une prune, une histoire, une école.",
         "le : le drapeau, le bonnet, le cartable.",
         "la : la classe, la laine, la cour.",
         "l’ : l’école, l’histoire (devant une voyelle).",
         "les / des : les lacets, des frites."
        ],
        "dir": "ltr",
        "id": "fr2-sum-b18"
       },
       {
        "t": "note",
        "big": true,
        "text": "Devant un nom qui commence par une voyelle, le et la deviennent l’ : l’école, l’histoire, l’ami.",
        "dir": "ltr",
        "id": "fr2-sum-b19"
       }
      ]
     },
     {
      "code": "L7",
      "title": "Le verbe et la phrase",
      "points": 0,
      "blocks": [
       {
        "t": "img",
        "src": "img/lf-class.jpg",
        "alt": "",
        "wide": true,
        "dir": "ltr",
        "id": "fr2-sum-b20",
        "cls": "card"
       },
       {
        "t": "text",
        "cls": "fr",
        "title": "Le verbe change avec le sujet",
        "body": "Au présent : je dessine, tu dessines, il ou elle dessine, nous dessinons, vous dessinez, ils ou elles dessinent.",
        "dir": "ltr",
        "id": "fr2-sum-b21"
       },
       {
        "t": "text",
        "cls": "fr",
        "title": "Le verbe devoir au présent",
        "body": "je dois · tu dois · il ou elle doit · nous devons · vous devez · ils ou elles doivent.",
        "dir": "ltr",
        "id": "fr2-sum-b22"
       },
       {
        "t": "list",
        "items": [
         "Je dois lever le doigt pour parler.",
         "Nous devons écouter la maîtresse.",
         "Vous devez ranger vos cahiers."
        ],
        "dir": "ltr",
        "id": "fr2-sum-b23"
       },
       {
        "t": "note",
        "big": true,
        "text": "Je regarde l’image, je lis la phrase, puis je relie la phrase à l’image : le prénom me dit qui fait l’action (Amin, Lina, Sami).",
        "dir": "ltr",
        "id": "fr2-sum-b24"
       }
      ]
     }
    ]
   },
   {
    "id": "fr2-x1",
    "num": 1,
    "title": "Modèle 1",
    "subtitle": "Examen complet · Période 2 · 21 questions",
    "group": "Période 2 · Examens complets",
    "sections": [
     {
      "code": "V",
      "title": "Activités de vocabulaire",
      "points": 3,
      "blocks": [
       {
        "t": "tapart",
        "prompt": "« la classe »",
        "pics": [
         "<img src=\"img/bank/bank-couloir.jpg\" style=\"width:100%;display:block;border-radius:10px\">",
         "<img src=\"img/bank/bank-cantine.jpg\" style=\"width:100%;display:block;border-radius:10px\">",
         "<img src=\"img/bank/bank-classe.jpg\" style=\"width:100%;display:block;border-radius:10px\">",
         "<img src=\"img/bank/bank-cour.jpg\" style=\"width:100%;display:block;border-radius:10px\">"
        ],
        "labels": [
         "le couloir",
         "la cantine",
         "la classe",
         "la cour"
        ],
        "answer": 2,
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x1-b2",
        "say": "Touche l’image du mot « la classe »."
       },
       {
        "t": "link",
        "prompt": "",
        "scene": "img/bank/raida-fr2-shelf.jpg",
        "left": [
         "1",
         "2",
         "3",
         "4"
        ],
        "right": [
         "la glace",
         "la clé",
         "la plume",
         "la fleur"
        ],
        "answer": [
         0,
         1,
         2,
         3
        ],
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x1-b4",
        "say": "Touche le numéro, puis son mot."
       },
       {
        "t": "check",
        "img": "img/bank/bank-cour.jpg",
        "items": [
         {
          "text": "Les enfants jouent dans la cour.",
          "answer": true
         },
         {
          "text": "Les enfants sont dans la classe.",
          "answer": false
         },
         {
          "text": "Un garçon court dans la cour.",
          "answer": true
         }
        ],
        "emptyIsFalse": 1,
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x1-b6",
        "label": "Coche les phrases qui correspondent à l’image."
       },
       {
        "t": "arrows",
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 200\"><defs><marker id=\"ar\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto\"><path d=\"M0 0 L10 5 L0 10 Z\" fill=\"#33404a\"/></marker></defs><rect x=\"0\" y=\"0\" width=\"360\" height=\"162\" fill=\"#eef4f7\"/><rect x=\"0\" y=\"162\" width=\"360\" height=\"38\" fill=\"#f0dcbe\"/><rect x=\"16\" y=\"14\" width=\"116\" height=\"56\" rx=\"4\" fill=\"#2e6b52\" stroke=\"#a97b4a\" stroke-width=\"4\"/><path d=\"M28 34 H96 M28 44 H80 M28 54 H88\" stroke=\"#e9f3ee\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><g transform=\"translate(150,16) scale(1)\"><path d=\"M10 4 L10 39\" stroke=\"#8a6a4a\" stroke-width=\"3\" stroke-linecap=\"round\"/><path class=\"cf\" d=\"M11 6 H36 V24 H11 Z\" fill=\"#c0392b\" stroke=\"#33404a\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><path d=\"M23.5 11 l2.2 4.6 5 .5 -3.7 3.4 1 4.9 -4.5-2.5 -4.5 2.5 1-4.9 -3.7-3.4 5-.5 Z\" fill=\"#1f7a4d\"/></g><rect x=\"230\" y=\"14\" width=\"112\" height=\"58\" rx=\"4\" fill=\"#d8eef8\" stroke=\"#a97b4a\" stroke-width=\"4\"/><path d=\"M286 16 V70 M232 43 H340\" stroke=\"#a97b4a\" stroke-width=\"3\"/><rect x=\"226\" y=\"72\" width=\"120\" height=\"6\" rx=\"2\" fill=\"#c9a878\"/><g transform=\"translate(268,40) scale(0.86)\"><path class=\"cf\" d=\"M20 28 C14 26 8 20 8 12 C15 13 20 19 20 28 Z\" fill=\"#4f9d4f\" stroke=\"#33404a\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><path class=\"cf\" d=\"M20 28 C26 26 32 20 32 12 C25 13 20 19 20 28 Z\" fill=\"#4f9d4f\" stroke=\"#33404a\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><path d=\"M20 30 C20 22 20 14 20 8\" fill=\"none\" stroke=\"#33404a\" stroke-width=\"2.2\"/><path d=\"M11 28 H29 L26.6 38 H13.4 Z\" fill=\"#d4776a\" stroke=\"#33404a\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/></g><rect x=\"39\" y=\"128\" width=\"26\" height=\"26\" rx=\"7\" fill=\"#4a90d9\" stroke=\"#33404a\" stroke-width=\"2.4\"/><circle cx=\"52\" cy=\"115\" r=\"11.5\" fill=\"#f6cba6\" stroke=\"#33404a\" stroke-width=\"2.4\"/><path d=\"M40 108 C46 100 58 100 64 108 Z\" fill=\"#3b2b22\"/><circle cx=\"48\" cy=\"114\" r=\"1.5\" fill=\"#33404a\"/><circle cx=\"56\" cy=\"114\" r=\"1.5\" fill=\"#33404a\"/><path d=\"M48 119 Q52 122 56 119\" fill=\"none\" stroke=\"#33404a\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><rect x=\"14\" y=\"150\" width=\"76\" height=\"9\" rx=\"3\" fill=\"#c8a06a\" stroke=\"#33404a\" stroke-width=\"2\"/><rect x=\"20\" y=\"159\" width=\"6\" height=\"16\" fill=\"#b08a58\"/><rect x=\"78\" y=\"159\" width=\"6\" height=\"16\" fill=\"#b08a58\"/><path d=\"M63 132 L69 106\" stroke=\"#4a90d9\" stroke-width=\"5.4\" stroke-linecap=\"round\"/><circle cx=\"70\" cy=\"104\" r=\"5\" fill=\"#f6cba6\" stroke=\"#33404a\" stroke-width=\"1.8\"/><path d=\"M70 100 L70 92\" stroke=\"#33404a\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><rect x=\"127\" y=\"128\" width=\"26\" height=\"26\" rx=\"7\" fill=\"#e2703a\" stroke=\"#33404a\" stroke-width=\"2.4\"/><circle cx=\"140\" cy=\"115\" r=\"11.5\" fill=\"#f6cba6\" stroke=\"#33404a\" stroke-width=\"2.4\"/><path d=\"M128 108 C134 100 146 100 152 108 Z\" fill=\"#3b2b22\"/><circle cx=\"136\" cy=\"114\" r=\"1.5\" fill=\"#33404a\"/><circle cx=\"144\" cy=\"114\" r=\"1.5\" fill=\"#33404a\"/><path d=\"M136 119 Q140 122 144 119\" fill=\"none\" stroke=\"#33404a\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><rect x=\"102\" y=\"150\" width=\"76\" height=\"9\" rx=\"3\" fill=\"#c8a06a\" stroke=\"#33404a\" stroke-width=\"2\"/><rect x=\"108\" y=\"159\" width=\"6\" height=\"16\" fill=\"#b08a58\"/><rect x=\"166\" y=\"159\" width=\"6\" height=\"16\" fill=\"#b08a58\"/><path d=\"M123 138 H140 V150 H123 Z\" fill=\"#ffffff\" stroke=\"#33404a\" stroke-width=\"2.2\"/><path d=\"M140 138 H157 V150 H157 Z\" fill=\"#ffffff\" stroke=\"#33404a\" stroke-width=\"2.2\"/><path d=\"M140 138 V150\" stroke=\"#33404a\" stroke-width=\"2\"/><rect x=\"215\" y=\"128\" width=\"26\" height=\"26\" rx=\"7\" fill=\"#6bbf59\" stroke=\"#33404a\" stroke-width=\"2.4\"/><circle cx=\"228\" cy=\"115\" r=\"11.5\" fill=\"#f6cba6\" stroke=\"#33404a\" stroke-width=\"2.4\"/><path d=\"M216 108 C222 100 234 100 240 108 Z\" fill=\"#3b2b22\"/><circle cx=\"224\" cy=\"114\" r=\"1.5\" fill=\"#33404a\"/><circle cx=\"232\" cy=\"114\" r=\"1.5\" fill=\"#33404a\"/><path d=\"M224 119 Q228 122 232 119\" fill=\"none\" stroke=\"#33404a\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><rect x=\"190\" y=\"150\" width=\"76\" height=\"9\" rx=\"3\" fill=\"#c8a06a\" stroke=\"#33404a\" stroke-width=\"2\"/><rect x=\"196\" y=\"159\" width=\"6\" height=\"16\" fill=\"#b08a58\"/><rect x=\"254\" y=\"159\" width=\"6\" height=\"16\" fill=\"#b08a58\"/><rect x=\"213\" y=\"139\" width=\"30\" height=\"12\" rx=\"2\" fill=\"#ffffff\" stroke=\"#33404a\" stroke-width=\"2\"/><path d=\"M232 141 L240 133\" stroke=\"#e8a33b\" stroke-width=\"4.4\" stroke-linecap=\"round\"/><path d=\"M217 147 h14\" stroke=\"#9db4c4\" stroke-width=\"1.6\"/><rect x=\"303\" y=\"128\" width=\"26\" height=\"26\" rx=\"7\" fill=\"#b06ab3\" stroke=\"#33404a\" stroke-width=\"2.4\"/><circle cx=\"316\" cy=\"115\" r=\"11.5\" fill=\"#f6cba6\" stroke=\"#33404a\" stroke-width=\"2.4\"/><path d=\"M304 108 C310 100 322 100 328 108 Z\" fill=\"#3b2b22\"/><circle cx=\"312\" cy=\"114\" r=\"1.5\" fill=\"#33404a\"/><circle cx=\"320\" cy=\"114\" r=\"1.5\" fill=\"#33404a\"/><path d=\"M312 119 Q316 122 320 119\" fill=\"none\" stroke=\"#33404a\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><rect x=\"278\" y=\"150\" width=\"76\" height=\"9\" rx=\"3\" fill=\"#c8a06a\" stroke=\"#33404a\" stroke-width=\"2\"/><rect x=\"284\" y=\"159\" width=\"6\" height=\"16\" fill=\"#b08a58\"/><rect x=\"342\" y=\"159\" width=\"6\" height=\"16\" fill=\"#b08a58\"/><rect x=\"301\" y=\"139\" width=\"30\" height=\"12\" rx=\"2\" fill=\"#ffffff\" stroke=\"#33404a\" stroke-width=\"2\"/><circle cx=\"310\" cy=\"145\" r=\"4\" fill=\"#e86f9a\"/><path d=\"M321 141 L329 133\" stroke=\"#7a4bd0\" stroke-width=\"4.4\" stroke-linecap=\"round\"/><path d=\"M52 101 L52 106\" stroke=\"#33404a\" stroke-width=\"1.8\" fill=\"none\" marker-end=\"url(#ar)\"/><circle cx=\"52\" cy=\"92\" r=\"9\" fill=\"#ffffff\" stroke=\"#33404a\" stroke-width=\"2\"/><text x=\"52\" y=\"95.8\" font-family='Segoe UI,Arial,sans-serif' font-size=\"11\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#33404a\">1</text><path d=\"M140 101 L140 106\" stroke=\"#33404a\" stroke-width=\"1.8\" fill=\"none\" marker-end=\"url(#ar)\"/><circle cx=\"140\" cy=\"92\" r=\"9\" fill=\"#ffffff\" stroke=\"#33404a\" stroke-width=\"2\"/><text x=\"140\" y=\"95.8\" font-family='Segoe UI,Arial,sans-serif' font-size=\"11\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#33404a\">2</text><path d=\"M228 101 L228 106\" stroke=\"#33404a\" stroke-width=\"1.8\" fill=\"none\" marker-end=\"url(#ar)\"/><circle cx=\"228\" cy=\"92\" r=\"9\" fill=\"#ffffff\" stroke=\"#33404a\" stroke-width=\"2\"/><text x=\"228\" y=\"95.8\" font-family='Segoe UI,Arial,sans-serif' font-size=\"11\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#33404a\">3</text><path d=\"M316 101 L316 106\" stroke=\"#33404a\" stroke-width=\"1.8\" fill=\"none\" marker-end=\"url(#ar)\"/><circle cx=\"316\" cy=\"92\" r=\"9\" fill=\"#ffffff\" stroke=\"#33404a\" stroke-width=\"2\"/><text x=\"316\" y=\"95.8\" font-family='Segoe UI,Arial,sans-serif' font-size=\"11\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#33404a\">4</text><path d=\"M332 55 L306 56\" stroke=\"#33404a\" stroke-width=\"1.8\" fill=\"none\" marker-end=\"url(#ar)\"/><circle cx=\"332\" cy=\"46\" r=\"9\" fill=\"#ffffff\" stroke=\"#33404a\" stroke-width=\"2\"/><text x=\"332\" y=\"49.8\" font-family='Segoe UI,Arial,sans-serif' font-size=\"11\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#33404a\">5</text></svg>",
        "items": [
         {
          "n": 1,
          "options": [
           "lever le doigt",
           "lire",
           "dessiner",
           "colorier"
          ],
          "answer": "lever le doigt"
         },
         {
          "n": 2,
          "options": [
           "lire",
           "écrire",
           "dessiner",
           "lever le doigt"
          ],
          "answer": "lire"
         },
         {
          "n": 3,
          "options": [
           "dessiner",
           "colorier",
           "lire",
           "lever le doigt"
          ],
          "answer": "dessiner"
         },
         {
          "n": 4,
          "options": [
           "colorier",
           "dessiner",
           "lire",
           "écrire"
          ],
          "answer": "colorier"
         },
         {
          "n": 5,
          "options": [
           "la plante",
           "la clé",
           "la cloche",
           "la plume"
          ],
          "answer": "la plante"
         }
        ],
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x1-b8",
        "say": "Choisis le mot qui correspond à chaque numéro."
       },
       {
        "t": "colorie",
        "say": "Colorie le drapeau en rouge, la plante en vert et la cloche en jaune.",
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 124\"><rect x=\"0\" y=\"0\" width=\"360\" height=\"230\" fill=\"#ffffff\"/><g class=\"cl-region\" data-region=\"drapeau\"><g transform=\"translate(14,12) scale(2.6)\"><path d=\"M10 4 L10 39\" stroke=\"#8a6a4a\" stroke-width=\"3\" stroke-linecap=\"round\"/><path class=\"cf\" d=\"M11 6 H36 V24 H11 Z\" fill=\"#ffffff\" stroke=\"#33404a\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><path d=\"M23.5 11 l2.2 4.6 5 .5 -3.7 3.4 1 4.9 -4.5-2.5 -4.5 2.5 1-4.9 -3.7-3.4 5-.5 Z\" fill=\"#1f7a4d\"/></g></g><g class=\"cl-region\" data-region=\"plante\"><g transform=\"translate(128,12) scale(2.6)\"><path class=\"cf\" d=\"M20 28 C14 26 8 20 8 12 C15 13 20 19 20 28 Z\" fill=\"#ffffff\" stroke=\"#33404a\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><path class=\"cf\" d=\"M20 28 C26 26 32 20 32 12 C25 13 20 19 20 28 Z\" fill=\"#ffffff\" stroke=\"#33404a\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><path d=\"M20 30 C20 22 20 14 20 8\" fill=\"none\" stroke=\"#33404a\" stroke-width=\"2.2\"/><path d=\"M11 28 H29 L26.6 38 H13.4 Z\" fill=\"#d4776a\" stroke=\"#33404a\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/></g></g><g class=\"cl-region\" data-region=\"cloche\"><g transform=\"translate(242,12) scale(2.6)\"><path d=\"M20 8 C20 4 26 4 26 8\" fill=\"none\" stroke=\"#33404a\" stroke-width=\"2.4\"/><path class=\"cf\" d=\"M6 30 C6 12 12 9 20 9 C28 9 34 12 34 30 Z\" fill=\"#ffffff\" stroke=\"#33404a\" stroke-width=\"2.6\" stroke-linejoin=\"round\"/><rect x=\"4\" y=\"29\" width=\"32\" height=\"4.6\" rx=\"2.3\" fill=\"#ffffff\" stroke=\"#33404a\" stroke-width=\"2.2\"/><circle cx=\"20\" cy=\"36\" r=\"3.4\" fill=\"#ffffff\" stroke=\"#33404a\" stroke-width=\"2\"/></g></g></svg>",
        "colors": [
         "rouge",
         "jaune",
         "vert",
         "bleu",
         "gris",
         "violet"
        ],
        "regions": [
         {
          "key": "drapeau",
          "label": "le drapeau",
          "answer": "rouge"
         },
         {
          "key": "plante",
          "label": "la plante",
          "answer": "vert"
         },
         {
          "key": "cloche",
          "label": "la cloche",
          "answer": "jaune"
         }
        ],
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x1-b10"
       }
      ]
     },
     {
      "code": "G",
      "title": "Les graphèmes et les syllabes",
      "points": 2,
      "blocks": [
       {
        "t": "cloze",
        "prompt": "",
        "bank": [
         "pl",
         "cl",
         "gl"
        ],
        "items": [
         {
          "before": "une ",
          "after": "ante",
          "answer": "pl",
          "img": "img/bank/bank-plante.jpg"
         },
         {
          "before": "une ",
          "after": "oche",
          "answer": "cl",
          "img": "img/bank/bank-cloche.jpg"
         }
        ],
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x1-b12",
        "say": "Choisis les lettres qui manquent."
       },
       {
        "t": "cloze",
        "prompt": "",
        "bank": [
         "gl",
         "bl",
         "cl"
        ],
        "items": [
         {
          "before": "une ",
          "after": "ace",
          "answer": "gl",
          "img": "img/bank/bank-glace.jpg"
         },
         {
          "before": "le ",
          "after": "é",
          "answer": "bl",
          "img": "img/bank/bank-ble.jpg"
         }
        ],
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x1-b14",
        "say": "Choisis les lettres qui manquent."
       },
       {
        "t": "cloze",
        "prompt": "",
        "bank": [
         "er",
         "ez",
         "et"
        ],
        "items": [
         {
          "before": "le boulang",
          "after": "",
          "answer": "er",
          "img": "img/bank/w3-07.jpg"
         },
         {
          "before": "un bonn",
          "after": "",
          "answer": "et",
          "img": "img/bank/w3-09.jpg"
         }
        ],
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x1-b16",
        "say": "Choisis les lettres qui manquent."
       },
       {
        "t": "order",
        "mode": "slots",
        "items": [
         "bon",
         "net"
        ],
        "alts": [
         [
          "bon",
          "net"
         ]
        ],
        "img": "img/bank/w3-09.jpg",
        "syll": 1,
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x1-b18"
       }
      ]
     },
     {
      "code": "P",
      "title": "La phrase et les mots",
      "points": 2,
      "blocks": [
       {
        "t": "select",
        "prompt": "C’est ___ plante.",
        "options": [
         "un",
         "une"
        ],
        "answer": "une",
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x1-b20"
       },
       {
        "t": "select",
        "prompt": "___ lève le doigt.",
        "options": [
         "Il",
         "Elle"
        ],
        "answer": "Elle",
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x1-b22",
        "img": "img/bank/w4-01.jpg"
       },
       {
        "t": "select",
        "prompt": "Samir a une ___.",
        "options": [
         "clé",
         "cloche",
         "glace"
        ],
        "answer": "clé",
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x1-b24",
        "img": "img/bank/bank-cle.jpg"
       },
       {
        "t": "select",
        "prompt": "Je ___ une fleur.",
        "options": [
         "dessine",
         "dessines",
         "dessinent"
        ],
        "answer": "dessine",
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x1-b26"
       },
       {
        "t": "order",
        "mode": "slots",
        "items": [
         "Samir",
         "a",
         "une",
         "clé."
        ],
        "alts": [
         [
          "Samir",
          "a",
          "une",
          "clé."
         ]
        ],
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x1-b28"
       },
       {
        "t": "choice",
        "img": "img/bank/bank-classe.jpg",
        "options": [
         "Les élèves sont dans la classe.",
         "Les élèves sont dans la cour.",
         "Les élèves sont dans le couloir."
        ],
        "answer": "Les élèves sont dans la classe.",
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x1-b30"
       }
      ]
     },
     {
      "code": "L",
      "title": "Outils de langue",
      "points": 3,
      "blocks": [
       {
        "t": "select",
        "prompt": "Amine est à l’école. ___ est dans la cour.",
        "options": [
         "Il",
         "Elle"
        ],
        "answer": "Il",
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x1-b32"
       },
       {
        "t": "select",
        "prompt": "Il lace ___ lacets.",
        "options": [
         "le",
         "les"
        ],
        "answer": "les",
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x1-b34"
       },
       {
        "t": "fill",
        "prompt": "Je ___ un chat.\nTu ___ un chat.\nNous ___ un chat.\nVous ___ un chat.",
        "bank": [
         "dessine",
         "dessines",
         "dessinons",
         "dessinez"
        ],
        "answers": [
         "dessine",
         "dessines",
         "dessinons",
         "dessinez"
        ],
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x1-b36",
        "say": "Conjugue le verbe « dessiner » au présent."
       },
       {
        "t": "order",
        "mode": "slots",
        "items": [
         "Ils",
         "jouent",
         "dans",
         "la",
         "cour."
        ],
        "alts": [
         [
          "Ils",
          "jouent",
          "dans",
          "la",
          "cour."
         ]
        ],
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x1-b38"
       },
       {
        "t": "fill",
        "prompt": "Il ___ une chanson.\nIls ___ une chanson.\nNous ___ une chanson.\nVous ___ une chanson.",
        "bank": [
         "chante",
         "chantent",
         "chantons",
         "chantez"
        ],
        "answers": [
         "chante",
         "chantent",
         "chantons",
         "chantez"
        ],
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x1-b44",
        "say": "Conjugue le verbe « chanter » au présent."
       },
       {
        "t": "fill",
        "prompt": "Le chat ___ dans la cour.\nLes chats ___ dans la cour.",
        "bank": [
         "joue",
         "jouent"
        ],
        "answers": [
         "joue",
         "jouent"
        ],
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x1-b46"
       }
      ]
     }
    ]
   },
   {
    "id": "fr2-x2",
    "num": 2,
    "title": "Modèle 2",
    "subtitle": "Examen complet · Période 2 · 22 questions",
    "group": "Période 2 · Examens complets",
    "sections": [
     {
      "code": "V",
      "title": "Activités de vocabulaire",
      "points": 3,
      "blocks": [
       {
        "t": "tapart",
        "prompt": "« la cloche »",
        "pics": [
         "<img src=\"img/bank/bank-cle.jpg\" style=\"width:100%;display:block;border-radius:10px\">",
         "<img src=\"img/bank/bank-plante.jpg\" style=\"width:100%;display:block;border-radius:10px\">",
         "<img src=\"img/bank/bank-glace.jpg\" style=\"width:100%;display:block;border-radius:10px\">",
         "<img src=\"img/bank/bank-cloche.jpg\" style=\"width:100%;display:block;border-radius:10px\">"
        ],
        "labels": [
         "la clé",
         "la plante",
         "la glace",
         "la cloche"
        ],
        "answer": 3,
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x2-b2",
        "say": "Touche l’image du mot « la cloche »."
       },
       {
        "t": "link",
        "prompt": "",
        "right": [
         "la glace",
         "la cloche",
         "la clé",
         "la plante"
        ],
        "answer": [
         3,
         1,
         2,
         0
        ],
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x2-b4",
        "left": [
         "",
         "",
         "",
         ""
        ],
        "leftImg": [
         "img/bank/bank-plante.jpg",
         "img/bank/bank-cloche.jpg",
         "img/bank/bank-cle.jpg",
         "img/bank/bank-glace.jpg"
        ],
        "say": "Touche l’image, puis son mot."
       },
       {
        "t": "check",
        "img": "img/bank/w2-08.jpg",
        "items": [
         {
          "text": "C’est le drapeau du Maroc.",
          "answer": true
         },
         {
          "text": "Le drapeau est rouge.",
          "answer": true
         },
         {
          "text": "Le drapeau est bleu.",
          "answer": false
         }
        ],
        "emptyIsFalse": 1,
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x2-b6",
        "label": "Coche les phrases qui correspondent à l’image."
       },
       {
        "t": "arrows",
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 200\"><defs><marker id=\"ar\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto\"><path d=\"M0 0 L10 5 L0 10 Z\" fill=\"#33404a\"/></marker></defs><rect x=\"0\" y=\"0\" width=\"360\" height=\"162\" fill=\"#eef4f7\"/><rect x=\"0\" y=\"162\" width=\"360\" height=\"38\" fill=\"#f0dcbe\"/><rect x=\"16\" y=\"14\" width=\"116\" height=\"56\" rx=\"4\" fill=\"#2e6b52\" stroke=\"#a97b4a\" stroke-width=\"4\"/><path d=\"M28 34 H96 M28 44 H80 M28 54 H88\" stroke=\"#e9f3ee\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><g transform=\"translate(150,16) scale(1)\"><path d=\"M10 4 L10 39\" stroke=\"#8a6a4a\" stroke-width=\"3\" stroke-linecap=\"round\"/><path class=\"cf\" d=\"M11 6 H36 V24 H11 Z\" fill=\"#c0392b\" stroke=\"#33404a\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><path d=\"M23.5 11 l2.2 4.6 5 .5 -3.7 3.4 1 4.9 -4.5-2.5 -4.5 2.5 1-4.9 -3.7-3.4 5-.5 Z\" fill=\"#1f7a4d\"/></g><rect x=\"230\" y=\"14\" width=\"112\" height=\"58\" rx=\"4\" fill=\"#d8eef8\" stroke=\"#a97b4a\" stroke-width=\"4\"/><path d=\"M286 16 V70 M232 43 H340\" stroke=\"#a97b4a\" stroke-width=\"3\"/><rect x=\"226\" y=\"72\" width=\"120\" height=\"6\" rx=\"2\" fill=\"#c9a878\"/><g transform=\"translate(268,40) scale(0.86)\"><path class=\"cf\" d=\"M20 28 C14 26 8 20 8 12 C15 13 20 19 20 28 Z\" fill=\"#4f9d4f\" stroke=\"#33404a\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><path class=\"cf\" d=\"M20 28 C26 26 32 20 32 12 C25 13 20 19 20 28 Z\" fill=\"#4f9d4f\" stroke=\"#33404a\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><path d=\"M20 30 C20 22 20 14 20 8\" fill=\"none\" stroke=\"#33404a\" stroke-width=\"2.2\"/><path d=\"M11 28 H29 L26.6 38 H13.4 Z\" fill=\"#d4776a\" stroke=\"#33404a\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/></g><rect x=\"39\" y=\"128\" width=\"26\" height=\"26\" rx=\"7\" fill=\"#4a90d9\" stroke=\"#33404a\" stroke-width=\"2.4\"/><circle cx=\"52\" cy=\"115\" r=\"11.5\" fill=\"#f6cba6\" stroke=\"#33404a\" stroke-width=\"2.4\"/><path d=\"M40 108 C46 100 58 100 64 108 Z\" fill=\"#3b2b22\"/><circle cx=\"48\" cy=\"114\" r=\"1.5\" fill=\"#33404a\"/><circle cx=\"56\" cy=\"114\" r=\"1.5\" fill=\"#33404a\"/><path d=\"M48 119 Q52 122 56 119\" fill=\"none\" stroke=\"#33404a\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><rect x=\"14\" y=\"150\" width=\"76\" height=\"9\" rx=\"3\" fill=\"#c8a06a\" stroke=\"#33404a\" stroke-width=\"2\"/><rect x=\"20\" y=\"159\" width=\"6\" height=\"16\" fill=\"#b08a58\"/><rect x=\"78\" y=\"159\" width=\"6\" height=\"16\" fill=\"#b08a58\"/><path d=\"M63 132 L69 106\" stroke=\"#4a90d9\" stroke-width=\"5.4\" stroke-linecap=\"round\"/><circle cx=\"70\" cy=\"104\" r=\"5\" fill=\"#f6cba6\" stroke=\"#33404a\" stroke-width=\"1.8\"/><path d=\"M70 100 L70 92\" stroke=\"#33404a\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><rect x=\"127\" y=\"128\" width=\"26\" height=\"26\" rx=\"7\" fill=\"#e2703a\" stroke=\"#33404a\" stroke-width=\"2.4\"/><circle cx=\"140\" cy=\"115\" r=\"11.5\" fill=\"#f6cba6\" stroke=\"#33404a\" stroke-width=\"2.4\"/><path d=\"M128 108 C134 100 146 100 152 108 Z\" fill=\"#3b2b22\"/><circle cx=\"136\" cy=\"114\" r=\"1.5\" fill=\"#33404a\"/><circle cx=\"144\" cy=\"114\" r=\"1.5\" fill=\"#33404a\"/><path d=\"M136 119 Q140 122 144 119\" fill=\"none\" stroke=\"#33404a\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><rect x=\"102\" y=\"150\" width=\"76\" height=\"9\" rx=\"3\" fill=\"#c8a06a\" stroke=\"#33404a\" stroke-width=\"2\"/><rect x=\"108\" y=\"159\" width=\"6\" height=\"16\" fill=\"#b08a58\"/><rect x=\"166\" y=\"159\" width=\"6\" height=\"16\" fill=\"#b08a58\"/><path d=\"M123 138 H140 V150 H123 Z\" fill=\"#ffffff\" stroke=\"#33404a\" stroke-width=\"2.2\"/><path d=\"M140 138 H157 V150 H157 Z\" fill=\"#ffffff\" stroke=\"#33404a\" stroke-width=\"2.2\"/><path d=\"M140 138 V150\" stroke=\"#33404a\" stroke-width=\"2\"/><rect x=\"215\" y=\"128\" width=\"26\" height=\"26\" rx=\"7\" fill=\"#6bbf59\" stroke=\"#33404a\" stroke-width=\"2.4\"/><circle cx=\"228\" cy=\"115\" r=\"11.5\" fill=\"#f6cba6\" stroke=\"#33404a\" stroke-width=\"2.4\"/><path d=\"M216 108 C222 100 234 100 240 108 Z\" fill=\"#3b2b22\"/><circle cx=\"224\" cy=\"114\" r=\"1.5\" fill=\"#33404a\"/><circle cx=\"232\" cy=\"114\" r=\"1.5\" fill=\"#33404a\"/><path d=\"M224 119 Q228 122 232 119\" fill=\"none\" stroke=\"#33404a\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><rect x=\"190\" y=\"150\" width=\"76\" height=\"9\" rx=\"3\" fill=\"#c8a06a\" stroke=\"#33404a\" stroke-width=\"2\"/><rect x=\"196\" y=\"159\" width=\"6\" height=\"16\" fill=\"#b08a58\"/><rect x=\"254\" y=\"159\" width=\"6\" height=\"16\" fill=\"#b08a58\"/><rect x=\"213\" y=\"139\" width=\"30\" height=\"12\" rx=\"2\" fill=\"#ffffff\" stroke=\"#33404a\" stroke-width=\"2\"/><path d=\"M232 141 L240 133\" stroke=\"#e8a33b\" stroke-width=\"4.4\" stroke-linecap=\"round\"/><path d=\"M217 147 h14\" stroke=\"#9db4c4\" stroke-width=\"1.6\"/><rect x=\"303\" y=\"128\" width=\"26\" height=\"26\" rx=\"7\" fill=\"#b06ab3\" stroke=\"#33404a\" stroke-width=\"2.4\"/><circle cx=\"316\" cy=\"115\" r=\"11.5\" fill=\"#f6cba6\" stroke=\"#33404a\" stroke-width=\"2.4\"/><path d=\"M304 108 C310 100 322 100 328 108 Z\" fill=\"#3b2b22\"/><circle cx=\"312\" cy=\"114\" r=\"1.5\" fill=\"#33404a\"/><circle cx=\"320\" cy=\"114\" r=\"1.5\" fill=\"#33404a\"/><path d=\"M312 119 Q316 122 320 119\" fill=\"none\" stroke=\"#33404a\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><rect x=\"278\" y=\"150\" width=\"76\" height=\"9\" rx=\"3\" fill=\"#c8a06a\" stroke=\"#33404a\" stroke-width=\"2\"/><rect x=\"284\" y=\"159\" width=\"6\" height=\"16\" fill=\"#b08a58\"/><rect x=\"342\" y=\"159\" width=\"6\" height=\"16\" fill=\"#b08a58\"/><rect x=\"301\" y=\"139\" width=\"30\" height=\"12\" rx=\"2\" fill=\"#ffffff\" stroke=\"#33404a\" stroke-width=\"2\"/><circle cx=\"310\" cy=\"145\" r=\"4\" fill=\"#e86f9a\"/><path d=\"M321 141 L329 133\" stroke=\"#7a4bd0\" stroke-width=\"4.4\" stroke-linecap=\"round\"/><path d=\"M52 101 L52 106\" stroke=\"#33404a\" stroke-width=\"1.8\" fill=\"none\" marker-end=\"url(#ar)\"/><circle cx=\"52\" cy=\"92\" r=\"9\" fill=\"#ffffff\" stroke=\"#33404a\" stroke-width=\"2\"/><text x=\"52\" y=\"95.8\" font-family='Segoe UI,Arial,sans-serif' font-size=\"11\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#33404a\">1</text><path d=\"M140 101 L140 106\" stroke=\"#33404a\" stroke-width=\"1.8\" fill=\"none\" marker-end=\"url(#ar)\"/><circle cx=\"140\" cy=\"92\" r=\"9\" fill=\"#ffffff\" stroke=\"#33404a\" stroke-width=\"2\"/><text x=\"140\" y=\"95.8\" font-family='Segoe UI,Arial,sans-serif' font-size=\"11\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#33404a\">2</text><path d=\"M228 101 L228 106\" stroke=\"#33404a\" stroke-width=\"1.8\" fill=\"none\" marker-end=\"url(#ar)\"/><circle cx=\"228\" cy=\"92\" r=\"9\" fill=\"#ffffff\" stroke=\"#33404a\" stroke-width=\"2\"/><text x=\"228\" y=\"95.8\" font-family='Segoe UI,Arial,sans-serif' font-size=\"11\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#33404a\">3</text><path d=\"M316 101 L316 106\" stroke=\"#33404a\" stroke-width=\"1.8\" fill=\"none\" marker-end=\"url(#ar)\"/><circle cx=\"316\" cy=\"92\" r=\"9\" fill=\"#ffffff\" stroke=\"#33404a\" stroke-width=\"2\"/><text x=\"316\" y=\"95.8\" font-family='Segoe UI,Arial,sans-serif' font-size=\"11\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#33404a\">4</text><path d=\"M332 55 L300 60\" stroke=\"#33404a\" stroke-width=\"1.8\" fill=\"none\" marker-end=\"url(#ar)\"/><circle cx=\"332\" cy=\"46\" r=\"9\" fill=\"#ffffff\" stroke=\"#33404a\" stroke-width=\"2\"/><text x=\"332\" y=\"49.8\" font-family='Segoe UI,Arial,sans-serif' font-size=\"11\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#33404a\">5</text></svg>",
        "items": [
         {
          "n": 1,
          "options": [
           "lever le doigt",
           "lire",
           "dessiner",
           "colorier"
          ],
          "answer": "lever le doigt"
         },
         {
          "n": 2,
          "options": [
           "lire",
           "écrire",
           "dessiner",
           "lever le doigt"
          ],
          "answer": "lire"
         },
         {
          "n": 3,
          "options": [
           "dessiner",
           "lire",
           "colorier",
           "lever le doigt"
          ],
          "answer": "dessiner"
         },
         {
          "n": 4,
          "options": [
           "colorier",
           "dessiner",
           "lire",
           "écrire"
          ],
          "answer": "colorier"
         },
         {
          "n": 5,
          "options": [
           "la plante",
           "la fleur",
           "la clé",
           "la glace"
          ],
          "answer": "la plante"
         }
        ],
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x2-b8",
        "say": "Choisis le mot qui correspond à chaque numéro."
       },
       {
        "t": "colorie",
        "say": "Colorie le livre en bleu, la prune en violet et la fleur en jaune.",
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 124\"><rect x=\"0\" y=\"0\" width=\"360\" height=\"230\" fill=\"#ffffff\"/><g class=\"cl-region\" data-region=\"livre\"><g transform=\"translate(14,12) scale(2.6)\"><path class=\"cf\" d=\"M4 10 H20 V34 H4 Z\" fill=\"#ffffff\" stroke=\"#33404a\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><path class=\"cf\" d=\"M20 10 H36 V34 H20 Z\" fill=\"#ffffff\" stroke=\"#33404a\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><path d=\"M20 10 V34\" stroke=\"#33404a\" stroke-width=\"2.2\"/><path class=\"cf\" d=\"M4 10 H20 V13 H4 Z\" fill=\"#ffffff\"/><path class=\"cf\" d=\"M20 10 H36 V13 H20 Z\" fill=\"#ffffff\"/><path d=\"M7 18 H17 M7 22 H17 M23 18 H33 M23 22 H33\" stroke=\"#9db4c4\" stroke-width=\"1.6\"/></g></g><g class=\"cl-region\" data-region=\"prune\"><g transform=\"translate(128,12) scale(2.6)\"><ellipse class=\"cf\" cx=\"20\" cy=\"24\" rx=\"11\" ry=\"12.5\" fill=\"#ffffff\" stroke=\"#33404a\" stroke-width=\"2.4\"/><path d=\"M20 12 C20 7 24 5 27 4\" fill=\"none\" stroke=\"#5b7a3a\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><path d=\"M24 9 C29 8 32 11 31 14 C28 14 25 12 24 9 Z\" fill=\"#5b7a3a\" stroke=\"#33404a\" stroke-width=\"1.6\"/></g></g><g class=\"cl-region\" data-region=\"fleur\"><g transform=\"translate(242,12) scale(2.6)\"><path d=\"M20 20 L20 38\" stroke=\"#4f9d4f\" stroke-width=\"2.6\"/><circle class=\"cf\" cx=\"20\" cy=\"8\" r=\"4.6\" fill=\"#ffffff\" stroke=\"#33404a\" stroke-width=\"1.8\"/><circle class=\"cf\" cx=\"26\" cy=\"14\" r=\"4.6\" fill=\"#ffffff\" stroke=\"#33404a\" stroke-width=\"1.8\"/><circle class=\"cf\" cx=\"20\" cy=\"20\" r=\"4.6\" fill=\"#ffffff\" stroke=\"#33404a\" stroke-width=\"1.8\"/><circle class=\"cf\" cx=\"14\" cy=\"14\" r=\"4.6\" fill=\"#ffffff\" stroke=\"#33404a\" stroke-width=\"1.8\"/><circle cx=\"20\" cy=\"14\" r=\"3.4\" fill=\"#f2c14e\" stroke=\"#33404a\" stroke-width=\"1.6\"/></g></g></svg>",
        "colors": [
         "bleu",
         "violet",
         "jaune",
         "rouge",
         "vert",
         "gris"
        ],
        "regions": [
         {
          "key": "livre",
          "label": "le livre",
          "answer": "bleu"
         },
         {
          "key": "prune",
          "label": "la prune",
          "answer": "violet"
         },
         {
          "key": "fleur",
          "label": "la fleur",
          "answer": "jaune"
         }
        ],
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x2-b10"
       }
      ]
     },
     {
      "code": "G",
      "title": "Les graphèmes et les syllabes",
      "points": 2,
      "blocks": [
       {
        "t": "cloze",
        "prompt": "",
        "bank": [
         "pl",
         "fl",
         "bl"
        ],
        "items": [
         {
          "before": "une ",
          "after": "ume",
          "answer": "pl",
          "img": "img/bank/bank-plume.jpg"
         },
         {
          "before": "une ",
          "after": "ûte",
          "answer": "fl",
          "img": "img/bank/bank-flute.jpg"
         }
        ],
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x2-b12",
        "say": "Choisis les lettres qui manquent."
       },
       {
        "t": "cloze",
        "prompt": "",
        "bank": [
         "pl",
         "cl",
         "gl"
        ],
        "items": [
         {
          "before": "la ",
          "after": "age",
          "answer": "pl",
          "img": "img/bank/bank-plage.jpg"
         },
         {
          "before": "la ",
          "after": "asse",
          "answer": "cl",
          "img": "img/bank/bank-classe.jpg"
         }
        ],
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x2-b14",
        "say": "Choisis les lettres qui manquent."
       },
       {
        "t": "cloze",
        "prompt": "",
        "bank": [
         "ai",
         "ei",
         "oi"
        ],
        "items": [
         {
          "before": "le l",
          "after": "t",
          "answer": "ai",
          "img": "img/bank/w4-05.jpg"
         },
         {
          "before": "la n",
          "after": "ge",
          "answer": "ei",
          "img": "img/bank/w4-08.jpg"
         }
        ],
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x2-b16",
        "say": "Choisis les lettres qui manquent."
       },
       {
        "t": "order",
        "mode": "slots",
        "items": [
         "bou",
         "lan",
         "ger"
        ],
        "alts": [
         [
          "bou",
          "lan",
          "ger"
         ]
        ],
        "img": "img/bank/w3-07.jpg",
        "syll": 1,
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x2-b18"
       }
      ]
     },
     {
      "code": "P",
      "title": "La phrase et les mots",
      "points": 2,
      "blocks": [
       {
        "t": "select",
        "prompt": "Voici ___ cour.",
        "options": [
         "le",
         "la"
        ],
        "answer": "la",
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x2-b20"
       },
       {
        "t": "select",
        "prompt": "___ écoute le maître.",
        "options": [
         "Il",
         "Elle"
        ],
        "answer": "Il",
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x2-b22",
        "img": "img/bank/w4-02.jpg"
       },
       {
        "t": "select",
        "prompt": "Manar a mal au ___.",
        "options": [
         "nez",
         "bras",
         "bonnet"
        ],
        "answer": "nez",
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x2-b24",
        "img": "img/bank/w3-08.jpg"
       },
       {
        "t": "select",
        "prompt": "Tu ___ la télévision.",
        "options": [
         "regardes",
         "regarde",
         "regardent"
        ],
        "answer": "regardes",
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x2-b26"
       },
       {
        "t": "order",
        "mode": "slots",
        "items": [
         "Manar",
         "a",
         "mal",
         "au",
         "nez."
        ],
        "alts": [
         [
          "Manar",
          "a",
          "mal",
          "au",
          "nez."
         ]
        ],
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x2-b28"
       },
       {
        "t": "choice",
        "img": "img/bank/w2-02.jpg",
        "options": [
         "L’enfant lit un livre.",
         "L’enfant écrit une histoire.",
         "L’enfant court dans la cour."
        ],
        "answer": "L’enfant lit un livre.",
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x2-b30"
       }
      ]
     },
     {
      "code": "L",
      "title": "Outils de langue",
      "points": 3,
      "blocks": [
       {
        "t": "select",
        "prompt": "Karima est à l’école. ___ est dans la classe.",
        "options": [
         "Il",
         "Elle"
        ],
        "answer": "Elle",
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x2-b32"
       },
       {
        "t": "select",
        "prompt": "C’est ___ jouet.",
        "options": [
         "un",
         "une"
        ],
        "answer": "un",
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x2-b34"
       },
       {
        "t": "fill",
        "prompt": "J’___ la maîtresse.\nTu ___ la maîtresse.\nNous ___ la maîtresse.\nVous ___ la maîtresse.",
        "bank": [
         "écoute",
         "écoutes",
         "écoutons",
         "écoutez"
        ],
        "answers": [
         "écoute",
         "écoutes",
         "écoutons",
         "écoutez"
        ],
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x2-b36",
        "say": "Conjugue le verbe « écouter » au présent."
       },
       {
        "t": "order",
        "mode": "slots",
        "items": [
         "Vous",
         "devez",
         "lever",
         "le",
         "doigt."
        ],
        "alts": [
         [
          "Vous",
          "devez",
          "lever",
          "le",
          "doigt."
         ]
        ],
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x2-b38"
       },
       {
        "t": "fill",
        "prompt": "Salim ___ la lecture.\nVous ___ l’écriture.",
        "bank": [
         "aime",
         "aimez"
        ],
        "answers": [
         "aime",
         "aimez"
        ],
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x2-b40"
       },
       {
        "t": "fill",
        "prompt": "Il ___ un chat.\nIls ___ un chat.\nNous ___ un chat.\nVous ___ un chat.",
        "bank": [
         "dessine",
         "dessinent",
         "dessinons",
         "dessinez"
        ],
        "answers": [
         "dessine",
         "dessinent",
         "dessinons",
         "dessinez"
        ],
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x2-b44",
        "say": "Conjugue le verbe « dessiner » au présent."
       },
       {
        "t": "fill",
        "prompt": "Karim ___ la télévision.\nVous ___ la télévision.",
        "bank": [
         "regarde",
         "regardez"
        ],
        "answers": [
         "regarde",
         "regardez"
        ],
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x2-b46"
       }
      ]
     }
    ]
   },
   {
    "id": "fr2-x3",
    "num": 3,
    "title": "Modèle 3",
    "subtitle": "Examen complet · Période 2 · 22 questions",
    "group": "Période 2 · Examens complets",
    "sections": [
     {
      "code": "V",
      "title": "Activités de vocabulaire",
      "points": 3,
      "blocks": [
       {
        "t": "tapart",
        "prompt": "« la plante »",
        "pics": [
         "<img src=\"img/bank/bank-ble.jpg\" style=\"width:100%;display:block;border-radius:10px\">",
         "<img src=\"img/bank/bank-glace.jpg\" style=\"width:100%;display:block;border-radius:10px\">",
         "<img src=\"img/bank/bank-plume.jpg\" style=\"width:100%;display:block;border-radius:10px\">",
         "<img src=\"img/bank/bank-plante.jpg\" style=\"width:100%;display:block;border-radius:10px\">"
        ],
        "labels": [
         "le blé",
         "la glace",
         "la plume",
         "la plante"
        ],
        "answer": 3,
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x3-b2",
        "say": "Touche l’image du mot « la plante »."
       },
       {
        "t": "link",
        "prompt": "",
        "right": [
         "la plume",
         "la flûte",
         "la classe",
         "le blé"
        ],
        "answer": [
         0,
         1,
         2,
         3
        ],
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x3-b4",
        "left": [
         "",
         "",
         "",
         ""
        ],
        "leftImg": [
         "img/bank/bank-plume.jpg",
         "img/bank/bank-flute.jpg",
         "img/bank/bank-classe.jpg",
         "img/bank/bank-ble.jpg"
        ],
        "say": "Touche l’image, puis son mot."
       },
       {
        "t": "check",
        "img": "img/bank/w3-09.jpg",
        "items": [
         {
          "text": "C’est un bonnet.",
          "answer": true
         },
         {
          "text": "Le bonnet est rouge.",
          "answer": false
         },
         {
          "text": "C’est une clé.",
          "answer": false
         }
        ],
        "emptyIsFalse": 1,
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x3-b6",
        "label": "Coche les phrases qui correspondent à l’image."
       },
       {
        "t": "arrows",
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 200\"><defs><marker id=\"ar\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto\"><path d=\"M0 0 L10 5 L0 10 Z\" fill=\"#33404a\"/></marker></defs><rect x=\"0\" y=\"0\" width=\"360\" height=\"200\" fill=\"#fbf6ec\"/><rect x=\"10\" y=\"150\" width=\"340\" height=\"16\" rx=\"5\" fill=\"#c8a06a\" stroke=\"#33404a\" stroke-width=\"2.4\"/><rect x=\"24\" y=\"166\" width=\"10\" height=\"30\" fill=\"#b08a58\"/><rect x=\"326\" y=\"166\" width=\"10\" height=\"30\" fill=\"#b08a58\"/><g transform=\"translate(32,96) scale(1.5)\"><path d=\"M12 24 H28 L20 39 Z\" fill=\"#e0b072\" stroke=\"#33404a\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><path class=\"cf\" d=\"M11 25 C8 16 14 10 20 10 C26 10 32 16 29 25 Z\" fill=\"#f6d2c0\" stroke=\"#33404a\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><path d=\"M14 14 C17 8 23 8 26 13\" fill=\"none\" stroke=\"#e88fa0\" stroke-width=\"2\"/><circle cx=\"20\" cy=\"7\" r=\"4\" fill=\"#e88fa0\" stroke=\"#33404a\" stroke-width=\"2\"/></g><path d=\"M28 71 L50 96\" stroke=\"#33404a\" stroke-width=\"1.8\" fill=\"none\" marker-end=\"url(#ar)\"/><circle cx=\"28\" cy=\"62\" r=\"9\" fill=\"#ffffff\" stroke=\"#33404a\" stroke-width=\"2\"/><text x=\"28\" y=\"65.8\" font-family='Segoe UI,Arial,sans-serif' font-size=\"11\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#33404a\">1</text><g transform=\"translate(118,96) scale(1.5)\"><path d=\"M4 10 H20 V34 H4 Z\" fill=\"#ffffff\" stroke=\"#33404a\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><path d=\"M20 10 H36 V34 H20 Z\" fill=\"#ffffff\" stroke=\"#33404a\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><path d=\"M20 10 V34\" stroke=\"#33404a\" stroke-width=\"2.2\"/><path class=\"cf\" d=\"M4 10 H20 V13 H4 Z\" fill=\"#4a90d9\"/><path class=\"cf\" d=\"M20 10 H36 V13 H20 Z\" fill=\"#4a90d9\"/><path d=\"M7 18 H17 M7 22 H17 M23 18 H33 M23 22 H33\" stroke=\"#9db4c4\" stroke-width=\"1.6\"/></g><path d=\"M114 71 L136 96\" stroke=\"#33404a\" stroke-width=\"1.8\" fill=\"none\" marker-end=\"url(#ar)\"/><circle cx=\"114\" cy=\"62\" r=\"9\" fill=\"#ffffff\" stroke=\"#33404a\" stroke-width=\"2\"/><text x=\"114\" y=\"65.8\" font-family='Segoe UI,Arial,sans-serif' font-size=\"11\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#33404a\">2</text><g transform=\"translate(204,96) scale(1.5)\"><ellipse class=\"cf\" cx=\"20\" cy=\"24\" rx=\"11\" ry=\"12.5\" fill=\"#6b4a8a\" stroke=\"#33404a\" stroke-width=\"2.4\"/><path d=\"M20 12 C20 7 24 5 27 4\" fill=\"none\" stroke=\"#5b7a3a\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><path d=\"M24 9 C29 8 32 11 31 14 C28 14 25 12 24 9 Z\" fill=\"#5b7a3a\" stroke=\"#33404a\" stroke-width=\"1.6\"/></g><path d=\"M200 71 L222 96\" stroke=\"#33404a\" stroke-width=\"1.8\" fill=\"none\" marker-end=\"url(#ar)\"/><circle cx=\"200\" cy=\"62\" r=\"9\" fill=\"#ffffff\" stroke=\"#33404a\" stroke-width=\"2\"/><text x=\"200\" y=\"65.8\" font-family='Segoe UI,Arial,sans-serif' font-size=\"11\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#33404a\">3</text><g transform=\"translate(290,96) scale(1.5)\"><path d=\"M20 20 L20 38\" stroke=\"#4f9d4f\" stroke-width=\"2.6\"/><circle class=\"cf\" cx=\"20\" cy=\"8\" r=\"4.6\" fill=\"#e86f9a\" stroke=\"#33404a\" stroke-width=\"1.8\"/><circle class=\"cf\" cx=\"26\" cy=\"14\" r=\"4.6\" fill=\"#e86f9a\" stroke=\"#33404a\" stroke-width=\"1.8\"/><circle class=\"cf\" cx=\"20\" cy=\"20\" r=\"4.6\" fill=\"#e86f9a\" stroke=\"#33404a\" stroke-width=\"1.8\"/><circle class=\"cf\" cx=\"14\" cy=\"14\" r=\"4.6\" fill=\"#e86f9a\" stroke=\"#33404a\" stroke-width=\"1.8\"/><circle cx=\"20\" cy=\"14\" r=\"3.4\" fill=\"#f2c14e\" stroke=\"#33404a\" stroke-width=\"1.6\"/></g><path d=\"M286 71 L308 96\" stroke=\"#33404a\" stroke-width=\"1.8\" fill=\"none\" marker-end=\"url(#ar)\"/><circle cx=\"286\" cy=\"62\" r=\"9\" fill=\"#ffffff\" stroke=\"#33404a\" stroke-width=\"2\"/><text x=\"286\" y=\"65.8\" font-family='Segoe UI,Arial,sans-serif' font-size=\"11\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#33404a\">4</text></svg>",
        "items": [
         {
          "n": 1,
          "options": [
           "la glace",
           "le livre",
           "la prune",
           "la fleur"
          ],
          "answer": "la glace"
         },
         {
          "n": 2,
          "options": [
           "le livre",
           "la glace",
           "la prune",
           "la fleur"
          ],
          "answer": "le livre"
         },
         {
          "n": 3,
          "options": [
           "la prune",
           "la glace",
           "le livre",
           "la fleur"
          ],
          "answer": "la prune"
         },
         {
          "n": 4,
          "options": [
           "la fleur",
           "la glace",
           "le livre",
           "la prune"
          ],
          "answer": "la fleur"
         }
        ],
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x3-b8",
        "say": "Choisis le mot qui correspond à chaque numéro."
       },
       {
        "t": "colorie",
        "say": "Colorie le drapeau en rouge, le livre en bleu et la plante en vert.",
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 124\"><rect x=\"0\" y=\"0\" width=\"360\" height=\"230\" fill=\"#ffffff\"/><g class=\"cl-region\" data-region=\"drapeau\"><g transform=\"translate(14,12) scale(2.6)\"><path d=\"M10 4 L10 39\" stroke=\"#8a6a4a\" stroke-width=\"3\" stroke-linecap=\"round\"/><path class=\"cf\" d=\"M11 6 H36 V24 H11 Z\" fill=\"#ffffff\" stroke=\"#33404a\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><path d=\"M23.5 11 l2.2 4.6 5 .5 -3.7 3.4 1 4.9 -4.5-2.5 -4.5 2.5 1-4.9 -3.7-3.4 5-.5 Z\" fill=\"#1f7a4d\"/></g></g><g class=\"cl-region\" data-region=\"livre\"><g transform=\"translate(128,12) scale(2.6)\"><path class=\"cf\" d=\"M4 10 H20 V34 H4 Z\" fill=\"#ffffff\" stroke=\"#33404a\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><path class=\"cf\" d=\"M20 10 H36 V34 H20 Z\" fill=\"#ffffff\" stroke=\"#33404a\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><path d=\"M20 10 V34\" stroke=\"#33404a\" stroke-width=\"2.2\"/><path class=\"cf\" d=\"M4 10 H20 V13 H4 Z\" fill=\"#ffffff\"/><path class=\"cf\" d=\"M20 10 H36 V13 H20 Z\" fill=\"#ffffff\"/><path d=\"M7 18 H17 M7 22 H17 M23 18 H33 M23 22 H33\" stroke=\"#9db4c4\" stroke-width=\"1.6\"/></g></g><g class=\"cl-region\" data-region=\"plante\"><g transform=\"translate(242,12) scale(2.6)\"><path class=\"cf\" d=\"M20 28 C14 26 8 20 8 12 C15 13 20 19 20 28 Z\" fill=\"#ffffff\" stroke=\"#33404a\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><path class=\"cf\" d=\"M20 28 C26 26 32 20 32 12 C25 13 20 19 20 28 Z\" fill=\"#ffffff\" stroke=\"#33404a\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><path d=\"M20 30 C20 22 20 14 20 8\" fill=\"none\" stroke=\"#33404a\" stroke-width=\"2.2\"/><path d=\"M11 28 H29 L26.6 38 H13.4 Z\" fill=\"#d4776a\" stroke=\"#33404a\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/></g></g></svg>",
        "colors": [
         "rouge",
         "bleu",
         "vert",
         "jaune",
         "noir",
         "violet"
        ],
        "regions": [
         {
          "key": "drapeau",
          "label": "le drapeau",
          "answer": "rouge"
         },
         {
          "key": "livre",
          "label": "le livre",
          "answer": "bleu"
         },
         {
          "key": "plante",
          "label": "la plante",
          "answer": "vert"
         }
        ],
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x3-b10"
       }
      ]
     },
     {
      "code": "G",
      "title": "Les graphèmes et les syllabes",
      "points": 2,
      "blocks": [
       {
        "t": "cloze",
        "prompt": "",
        "bank": [
         "bl",
         "fr",
         "tr"
        ],
        "items": [
         {
          "before": "le ",
          "after": "é",
          "answer": "bl",
          "img": "img/bank/bank-ble.jpg"
         },
         {
          "before": "des ",
          "after": "ites",
          "answer": "fr",
          "img": "img/bank/w2-12.jpg"
         }
        ],
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x3-b12",
        "say": "Choisis les lettres qui manquent."
       },
       {
        "t": "cloze",
        "prompt": "",
        "bank": [
         "cl",
         "gl",
         "pl"
        ],
        "items": [
         {
          "before": "la ",
          "after": "asse",
          "answer": "cl",
          "img": "img/bank/bank-classe.jpg"
         },
         {
          "before": "une ",
          "after": "ace",
          "answer": "gl",
          "img": "img/bank/bank-glace.jpg"
         }
        ],
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x3-b14",
        "say": "Choisis les lettres qui manquent."
       },
       {
        "t": "cloze",
        "prompt": "",
        "bank": [
         "ei",
         "ai",
         "é"
        ],
        "items": [
         {
          "before": "une bal",
          "after": "ne",
          "answer": "ei",
          "img": "img/bank/w4-06.jpg"
         },
         {
          "before": "la l",
          "after": "ne",
          "answer": "ai",
          "img": "img/bank/w4-07.jpg"
         }
        ],
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x3-b16",
        "say": "Choisis les lettres qui manquent."
       },
       {
        "t": "order",
        "mode": "slots",
        "items": [
         "dro",
         "ma",
         "dai",
         "re"
        ],
        "alts": [
         [
          "dro",
          "ma",
          "dai",
          "re"
         ]
        ],
        "img": "img/bank/w4-10.jpg",
        "syll": 1,
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x3-b18"
       }
      ]
     },
     {
      "code": "P",
      "title": "La phrase et les mots",
      "points": 2,
      "blocks": [
       {
        "t": "select",
        "prompt": "Je mange ___ glace.",
        "options": [
         "un",
         "une"
        ],
        "answer": "une",
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x3-b20"
       },
       {
        "t": "select",
        "prompt": "___ est boulanger.",
        "options": [
         "Il",
         "Elle"
        ],
        "answer": "Il",
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x3-b22",
        "img": "img/bank/w3-07.jpg"
       },
       {
        "t": "select",
        "prompt": "Jalal dessine un ___.",
        "options": [
         "dromadaire",
         "chameau",
         "mouton"
        ],
        "answer": "dromadaire",
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x3-b24",
        "img": "img/bank/w4-10.jpg"
       },
       {
        "t": "select",
        "prompt": "Nous ___ dans la cour.",
        "options": [
         "jouons",
         "jouez",
         "jouent"
        ],
        "answer": "jouons",
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x3-b26"
       },
       {
        "t": "order",
        "mode": "slots",
        "items": [
         "Jalal",
         "dessine",
         "un",
         "dromadaire."
        ],
        "alts": [
         [
          "Jalal",
          "dessine",
          "un",
          "dromadaire."
         ]
        ],
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x3-b28"
       },
       {
        "t": "choice",
        "img": "img/bank/w3-07.jpg",
        "options": [
         "Le boulanger a du pain.",
         "Le boulanger a une clé.",
         "Le boulanger est dans la classe."
        ],
        "answer": "Le boulanger a du pain.",
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x3-b30"
       }
      ]
     },
     {
      "code": "L",
      "title": "Outils de langue",
      "points": 3,
      "blocks": [
       {
        "t": "select",
        "prompt": "Le boulanger travaille. ___ est dans la boulangerie.",
        "options": [
         "Il",
         "Elle"
        ],
        "answer": "Il",
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x3-b32"
       },
       {
        "t": "select",
        "prompt": "Il a ___ bonnets.",
        "options": [
         "un",
         "des"
        ],
        "answer": "des",
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x3-b34"
       },
       {
        "t": "fill",
        "prompt": "Nous ___ lever le doigt.\nElles ___ lever le doigt.\nVous ___ lever le doigt.\nTu ___ lever le doigt.",
        "bank": [
         "devons",
         "doivent",
         "devez",
         "dois"
        ],
        "answers": [
         "devons",
         "doivent",
         "devez",
         "dois"
        ],
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x3-b36",
        "say": "Conjugue le verbe « devoir » au présent."
       },
       {
        "t": "order",
        "mode": "slots",
        "items": [
         "Je",
         "ne",
         "dois",
         "pas",
         "crier."
        ],
        "alts": [
         [
          "Je",
          "ne",
          "dois",
          "pas",
          "crier."
         ]
        ],
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x3-b38"
       },
       {
        "t": "select",
        "prompt": "Elle ___ une fleur.",
        "options": [
         "colorie",
         "colorient",
         "coloriez"
        ],
        "answer": "colorie",
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x3-b42"
       },
       {
        "t": "fill",
        "prompt": "Il ___ la maîtresse.\nIls ___ la maîtresse.\nTu ___ la maîtresse.\nVous ___ la maîtresse.",
        "bank": [
         "écoute",
         "écoutent",
         "écoutes",
         "écoutez"
        ],
        "answers": [
         "écoute",
         "écoutent",
         "écoutes",
         "écoutez"
        ],
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x3-b44",
        "say": "Conjugue le verbe « écouter » au présent."
       },
       {
        "t": "fill",
        "prompt": "Il ___ le tableau.\nNous ___ le tableau.",
        "bank": [
         "regarde",
         "regardons"
        ],
        "answers": [
         "regarde",
         "regardons"
        ],
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x3-b46"
       }
      ]
     }
    ]
   },
   {
    "id": "fr2-x4",
    "num": 4,
    "title": "Modèle 4",
    "subtitle": "Examen complet · Période 2 · 22 questions",
    "group": "Période 2 · Examens complets",
    "sections": [
     {
      "code": "V",
      "title": "Activités de vocabulaire",
      "points": 3,
      "blocks": [
       {
        "t": "tapart",
        "prompt": "« le blé »",
        "pics": [
         "<img src=\"img/bank/bank-glace.jpg\" style=\"width:100%;display:block;border-radius:10px\">",
         "<img src=\"img/bank/bank-flute.jpg\" style=\"width:100%;display:block;border-radius:10px\">",
         "<img src=\"img/bank/bank-plante.jpg\" style=\"width:100%;display:block;border-radius:10px\">",
         "<img src=\"img/bank/bank-ble.jpg\" style=\"width:100%;display:block;border-radius:10px\">"
        ],
        "labels": [
         "la glace",
         "la flûte",
         "la plante",
         "le blé"
        ],
        "answer": 3,
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x4-b2",
        "say": "Touche l’image du mot « le blé »."
       },
       {
        "t": "link",
        "prompt": "",
        "right": [
         "la clé",
         "la glace",
         "la cloche",
         "la plume"
        ],
        "answer": [
         1,
         0,
         3,
         2
        ],
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x4-b4",
        "left": [
         "",
         "",
         "",
         ""
        ],
        "leftImg": [
         "img/bank/bank-glace.jpg",
         "img/bank/bank-cle.jpg",
         "img/bank/bank-plume.jpg",
         "img/bank/bank-cloche.jpg"
        ],
        "say": "Touche l’image, puis son mot."
       },
       {
        "t": "check",
        "img": "img/bank/w4-08.jpg",
        "items": [
         {
          "text": "C’est la neige.",
          "answer": true
         },
         {
          "text": "La neige est blanche.",
          "answer": true
         },
         {
          "text": "La neige est noire.",
          "answer": false
         }
        ],
        "emptyIsFalse": 1,
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x4-b6",
        "label": "Coche les phrases qui correspondent à l’image."
       },
       {
        "t": "arrows",
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 200\"><defs><marker id=\"ar\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto\"><path d=\"M0 0 L10 5 L0 10 Z\" fill=\"#33404a\"/></marker></defs><rect x=\"0\" y=\"0\" width=\"360\" height=\"162\" fill=\"#eef4f7\"/><rect x=\"0\" y=\"162\" width=\"360\" height=\"38\" fill=\"#f0dcbe\"/><rect x=\"16\" y=\"14\" width=\"116\" height=\"56\" rx=\"4\" fill=\"#2e6b52\" stroke=\"#a97b4a\" stroke-width=\"4\"/><path d=\"M28 34 H96 M28 44 H80 M28 54 H88\" stroke=\"#e9f3ee\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><g transform=\"translate(150,16) scale(1)\"><path d=\"M10 4 L10 39\" stroke=\"#8a6a4a\" stroke-width=\"3\" stroke-linecap=\"round\"/><path class=\"cf\" d=\"M11 6 H36 V24 H11 Z\" fill=\"#c0392b\" stroke=\"#33404a\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><path d=\"M23.5 11 l2.2 4.6 5 .5 -3.7 3.4 1 4.9 -4.5-2.5 -4.5 2.5 1-4.9 -3.7-3.4 5-.5 Z\" fill=\"#1f7a4d\"/></g><rect x=\"230\" y=\"14\" width=\"112\" height=\"58\" rx=\"4\" fill=\"#d8eef8\" stroke=\"#a97b4a\" stroke-width=\"4\"/><path d=\"M286 16 V70 M232 43 H340\" stroke=\"#a97b4a\" stroke-width=\"3\"/><rect x=\"226\" y=\"72\" width=\"120\" height=\"6\" rx=\"2\" fill=\"#c9a878\"/><g transform=\"translate(268,40) scale(0.86)\"><path class=\"cf\" d=\"M20 28 C14 26 8 20 8 12 C15 13 20 19 20 28 Z\" fill=\"#4f9d4f\" stroke=\"#33404a\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><path class=\"cf\" d=\"M20 28 C26 26 32 20 32 12 C25 13 20 19 20 28 Z\" fill=\"#4f9d4f\" stroke=\"#33404a\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><path d=\"M20 30 C20 22 20 14 20 8\" fill=\"none\" stroke=\"#33404a\" stroke-width=\"2.2\"/><path d=\"M11 28 H29 L26.6 38 H13.4 Z\" fill=\"#d4776a\" stroke=\"#33404a\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/></g><rect x=\"39\" y=\"128\" width=\"26\" height=\"26\" rx=\"7\" fill=\"#4a90d9\" stroke=\"#33404a\" stroke-width=\"2.4\"/><circle cx=\"52\" cy=\"115\" r=\"11.5\" fill=\"#f6cba6\" stroke=\"#33404a\" stroke-width=\"2.4\"/><path d=\"M40 108 C46 100 58 100 64 108 Z\" fill=\"#3b2b22\"/><circle cx=\"48\" cy=\"114\" r=\"1.5\" fill=\"#33404a\"/><circle cx=\"56\" cy=\"114\" r=\"1.5\" fill=\"#33404a\"/><path d=\"M48 119 Q52 122 56 119\" fill=\"none\" stroke=\"#33404a\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><rect x=\"14\" y=\"150\" width=\"76\" height=\"9\" rx=\"3\" fill=\"#c8a06a\" stroke=\"#33404a\" stroke-width=\"2\"/><rect x=\"20\" y=\"159\" width=\"6\" height=\"16\" fill=\"#b08a58\"/><rect x=\"78\" y=\"159\" width=\"6\" height=\"16\" fill=\"#b08a58\"/><path d=\"M63 132 L69 106\" stroke=\"#4a90d9\" stroke-width=\"5.4\" stroke-linecap=\"round\"/><circle cx=\"70\" cy=\"104\" r=\"5\" fill=\"#f6cba6\" stroke=\"#33404a\" stroke-width=\"1.8\"/><path d=\"M70 100 L70 92\" stroke=\"#33404a\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><rect x=\"127\" y=\"128\" width=\"26\" height=\"26\" rx=\"7\" fill=\"#e2703a\" stroke=\"#33404a\" stroke-width=\"2.4\"/><circle cx=\"140\" cy=\"115\" r=\"11.5\" fill=\"#f6cba6\" stroke=\"#33404a\" stroke-width=\"2.4\"/><path d=\"M128 108 C134 100 146 100 152 108 Z\" fill=\"#3b2b22\"/><circle cx=\"136\" cy=\"114\" r=\"1.5\" fill=\"#33404a\"/><circle cx=\"144\" cy=\"114\" r=\"1.5\" fill=\"#33404a\"/><path d=\"M136 119 Q140 122 144 119\" fill=\"none\" stroke=\"#33404a\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><rect x=\"102\" y=\"150\" width=\"76\" height=\"9\" rx=\"3\" fill=\"#c8a06a\" stroke=\"#33404a\" stroke-width=\"2\"/><rect x=\"108\" y=\"159\" width=\"6\" height=\"16\" fill=\"#b08a58\"/><rect x=\"166\" y=\"159\" width=\"6\" height=\"16\" fill=\"#b08a58\"/><path d=\"M123 138 H140 V150 H123 Z\" fill=\"#ffffff\" stroke=\"#33404a\" stroke-width=\"2.2\"/><path d=\"M140 138 H157 V150 H157 Z\" fill=\"#ffffff\" stroke=\"#33404a\" stroke-width=\"2.2\"/><path d=\"M140 138 V150\" stroke=\"#33404a\" stroke-width=\"2\"/><rect x=\"215\" y=\"128\" width=\"26\" height=\"26\" rx=\"7\" fill=\"#6bbf59\" stroke=\"#33404a\" stroke-width=\"2.4\"/><circle cx=\"228\" cy=\"115\" r=\"11.5\" fill=\"#f6cba6\" stroke=\"#33404a\" stroke-width=\"2.4\"/><path d=\"M216 108 C222 100 234 100 240 108 Z\" fill=\"#3b2b22\"/><circle cx=\"224\" cy=\"114\" r=\"1.5\" fill=\"#33404a\"/><circle cx=\"232\" cy=\"114\" r=\"1.5\" fill=\"#33404a\"/><path d=\"M224 119 Q228 122 232 119\" fill=\"none\" stroke=\"#33404a\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><rect x=\"190\" y=\"150\" width=\"76\" height=\"9\" rx=\"3\" fill=\"#c8a06a\" stroke=\"#33404a\" stroke-width=\"2\"/><rect x=\"196\" y=\"159\" width=\"6\" height=\"16\" fill=\"#b08a58\"/><rect x=\"254\" y=\"159\" width=\"6\" height=\"16\" fill=\"#b08a58\"/><rect x=\"213\" y=\"139\" width=\"30\" height=\"12\" rx=\"2\" fill=\"#ffffff\" stroke=\"#33404a\" stroke-width=\"2\"/><path d=\"M232 141 L240 133\" stroke=\"#e8a33b\" stroke-width=\"4.4\" stroke-linecap=\"round\"/><path d=\"M217 147 h14\" stroke=\"#9db4c4\" stroke-width=\"1.6\"/><rect x=\"303\" y=\"128\" width=\"26\" height=\"26\" rx=\"7\" fill=\"#b06ab3\" stroke=\"#33404a\" stroke-width=\"2.4\"/><circle cx=\"316\" cy=\"115\" r=\"11.5\" fill=\"#f6cba6\" stroke=\"#33404a\" stroke-width=\"2.4\"/><path d=\"M304 108 C310 100 322 100 328 108 Z\" fill=\"#3b2b22\"/><circle cx=\"312\" cy=\"114\" r=\"1.5\" fill=\"#33404a\"/><circle cx=\"320\" cy=\"114\" r=\"1.5\" fill=\"#33404a\"/><path d=\"M312 119 Q316 122 320 119\" fill=\"none\" stroke=\"#33404a\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><rect x=\"278\" y=\"150\" width=\"76\" height=\"9\" rx=\"3\" fill=\"#c8a06a\" stroke=\"#33404a\" stroke-width=\"2\"/><rect x=\"284\" y=\"159\" width=\"6\" height=\"16\" fill=\"#b08a58\"/><rect x=\"342\" y=\"159\" width=\"6\" height=\"16\" fill=\"#b08a58\"/><rect x=\"301\" y=\"139\" width=\"30\" height=\"12\" rx=\"2\" fill=\"#ffffff\" stroke=\"#33404a\" stroke-width=\"2\"/><circle cx=\"310\" cy=\"145\" r=\"4\" fill=\"#e86f9a\"/><path d=\"M321 141 L329 133\" stroke=\"#7a4bd0\" stroke-width=\"4.4\" stroke-linecap=\"round\"/><path d=\"M52 101 L52 106\" stroke=\"#33404a\" stroke-width=\"1.8\" fill=\"none\" marker-end=\"url(#ar)\"/><circle cx=\"52\" cy=\"92\" r=\"9\" fill=\"#ffffff\" stroke=\"#33404a\" stroke-width=\"2\"/><text x=\"52\" y=\"95.8\" font-family='Segoe UI,Arial,sans-serif' font-size=\"11\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#33404a\">1</text><path d=\"M140 101 L140 106\" stroke=\"#33404a\" stroke-width=\"1.8\" fill=\"none\" marker-end=\"url(#ar)\"/><circle cx=\"140\" cy=\"92\" r=\"9\" fill=\"#ffffff\" stroke=\"#33404a\" stroke-width=\"2\"/><text x=\"140\" y=\"95.8\" font-family='Segoe UI,Arial,sans-serif' font-size=\"11\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#33404a\">2</text><path d=\"M228 101 L228 106\" stroke=\"#33404a\" stroke-width=\"1.8\" fill=\"none\" marker-end=\"url(#ar)\"/><circle cx=\"228\" cy=\"92\" r=\"9\" fill=\"#ffffff\" stroke=\"#33404a\" stroke-width=\"2\"/><text x=\"228\" y=\"95.8\" font-family='Segoe UI,Arial,sans-serif' font-size=\"11\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#33404a\">3</text><path d=\"M316 101 L316 106\" stroke=\"#33404a\" stroke-width=\"1.8\" fill=\"none\" marker-end=\"url(#ar)\"/><circle cx=\"316\" cy=\"92\" r=\"9\" fill=\"#ffffff\" stroke=\"#33404a\" stroke-width=\"2\"/><text x=\"316\" y=\"95.8\" font-family='Segoe UI,Arial,sans-serif' font-size=\"11\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#33404a\">4</text><path d=\"M332 55 L300 60\" stroke=\"#33404a\" stroke-width=\"1.8\" fill=\"none\" marker-end=\"url(#ar)\"/><circle cx=\"332\" cy=\"46\" r=\"9\" fill=\"#ffffff\" stroke=\"#33404a\" stroke-width=\"2\"/><text x=\"332\" y=\"49.8\" font-family='Segoe UI,Arial,sans-serif' font-size=\"11\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#33404a\">5</text></svg>",
        "items": [
         {
          "n": 1,
          "options": [
           "lever le doigt",
           "dessiner",
           "colorier",
           "lire"
          ],
          "answer": "lever le doigt"
         },
         {
          "n": 2,
          "options": [
           "lire",
           "écrire",
           "dessiner",
           "lever le doigt"
          ],
          "answer": "lire"
         },
         {
          "n": 3,
          "options": [
           "dessiner",
           "lever le doigt",
           "colorier",
           "lire"
          ],
          "answer": "dessiner"
         },
         {
          "n": 4,
          "options": [
           "colorier",
           "lire",
           "dessiner",
           "lever le doigt"
          ],
          "answer": "colorier"
         },
         {
          "n": 5,
          "options": [
           "la plante",
           "la clé",
           "la cloche",
           "la plume"
          ],
          "answer": "la plante"
         }
        ],
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x4-b8",
        "say": "Choisis le mot qui correspond à chaque numéro."
       },
       {
        "t": "colorie",
        "say": "Colorie la cloche en jaune, la prune en violet et la fleur en rouge.",
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 124\"><rect x=\"0\" y=\"0\" width=\"360\" height=\"230\" fill=\"#ffffff\"/><g class=\"cl-region\" data-region=\"cloche\"><g transform=\"translate(14,12) scale(2.6)\"><path d=\"M20 8 C20 4 26 4 26 8\" fill=\"none\" stroke=\"#33404a\" stroke-width=\"2.4\"/><path class=\"cf\" d=\"M6 30 C6 12 12 9 20 9 C28 9 34 12 34 30 Z\" fill=\"#ffffff\" stroke=\"#33404a\" stroke-width=\"2.6\" stroke-linejoin=\"round\"/><rect x=\"4\" y=\"29\" width=\"32\" height=\"4.6\" rx=\"2.3\" fill=\"#ffffff\" stroke=\"#33404a\" stroke-width=\"2.2\"/><circle cx=\"20\" cy=\"36\" r=\"3.4\" fill=\"#ffffff\" stroke=\"#33404a\" stroke-width=\"2\"/></g></g><g class=\"cl-region\" data-region=\"prune\"><g transform=\"translate(128,12) scale(2.6)\"><ellipse class=\"cf\" cx=\"20\" cy=\"24\" rx=\"11\" ry=\"12.5\" fill=\"#ffffff\" stroke=\"#33404a\" stroke-width=\"2.4\"/><path d=\"M20 12 C20 7 24 5 27 4\" fill=\"none\" stroke=\"#5b7a3a\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><path d=\"M24 9 C29 8 32 11 31 14 C28 14 25 12 24 9 Z\" fill=\"#5b7a3a\" stroke=\"#33404a\" stroke-width=\"1.6\"/></g></g><g class=\"cl-region\" data-region=\"fleur\"><g transform=\"translate(242,12) scale(2.6)\"><path d=\"M20 20 L20 38\" stroke=\"#4f9d4f\" stroke-width=\"2.6\"/><circle class=\"cf\" cx=\"20\" cy=\"8\" r=\"4.6\" fill=\"#ffffff\" stroke=\"#33404a\" stroke-width=\"1.8\"/><circle class=\"cf\" cx=\"26\" cy=\"14\" r=\"4.6\" fill=\"#ffffff\" stroke=\"#33404a\" stroke-width=\"1.8\"/><circle class=\"cf\" cx=\"20\" cy=\"20\" r=\"4.6\" fill=\"#ffffff\" stroke=\"#33404a\" stroke-width=\"1.8\"/><circle class=\"cf\" cx=\"14\" cy=\"14\" r=\"4.6\" fill=\"#ffffff\" stroke=\"#33404a\" stroke-width=\"1.8\"/><circle cx=\"20\" cy=\"14\" r=\"3.4\" fill=\"#f2c14e\" stroke=\"#33404a\" stroke-width=\"1.6\"/></g></g></svg>",
        "colors": [
         "jaune",
         "violet",
         "rouge",
         "bleu",
         "vert",
         "gris"
        ],
        "regions": [
         {
          "key": "cloche",
          "label": "la cloche",
          "answer": "jaune"
         },
         {
          "key": "prune",
          "label": "la prune",
          "answer": "violet"
         },
         {
          "key": "fleur",
          "label": "la fleur",
          "answer": "rouge"
         }
        ],
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x4-b10"
       }
      ]
     },
     {
      "code": "G",
      "title": "Les graphèmes et les syllabes",
      "points": 2,
      "blocks": [
       {
        "t": "cloze",
        "prompt": "",
        "bank": [
         "cl",
         "pr",
         "pl"
        ],
        "items": [
         {
          "before": "une ",
          "after": "oche",
          "answer": "cl",
          "img": "img/bank/bank-cloche.jpg"
         },
         {
          "before": "une ",
          "after": "une",
          "answer": "pr",
          "img": "img/bank/w2-09.jpg"
         }
        ],
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x4-b12",
        "say": "Choisis les lettres qui manquent."
       },
       {
        "t": "cloze",
        "prompt": "",
        "bank": [
         "br",
         "tr",
         "pr"
        ],
        "items": [
         {
          "before": "un ",
          "after": "as",
          "answer": "br",
          "img": "img/bank/w2-07.jpg"
         },
         {
          "before": "un ",
          "after": "icot",
          "answer": "tr",
          "img": "img/bank/w2-06.jpg"
         }
        ],
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x4-b14",
        "say": "Choisis les lettres qui manquent."
       },
       {
        "t": "cloze",
        "prompt": "",
        "bank": [
         "dr",
         "gr",
         "tr"
        ],
        "items": [
         {
          "before": "le ",
          "after": "apeau",
          "answer": "dr",
          "img": "img/bank/w2-08.jpg"
         },
         {
          "before": "",
          "after": "is",
          "answer": "gr",
          "img": "img/bank/w2-11.jpg"
         }
        ],
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x4-b16",
        "say": "Choisis les lettres qui manquent."
       },
       {
        "t": "order",
        "mode": "slots",
        "items": [
         "goû",
         "ter"
        ],
        "alts": [
         [
          "goû",
          "ter"
         ]
        ],
        "img": "img/bank/w3-12.jpg",
        "syll": 1,
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x4-b18"
       }
      ]
     },
     {
      "code": "P",
      "title": "La phrase et les mots",
      "points": 2,
      "blocks": [
       {
        "t": "select",
        "prompt": "J’entends ___ cloche.",
        "options": [
         "le",
         "la"
        ],
        "answer": "la",
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x4-b20"
       },
       {
        "t": "select",
        "prompt": "___ crie.",
        "options": [
         "Il",
         "Elle"
        ],
        "answer": "Elle",
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x4-b22",
        "img": "img/bank/w4-04.jpg"
       },
       {
        "t": "select",
        "prompt": "Sami joue de la ___.",
        "options": [
         "flûte",
         "plume",
         "plante"
        ],
        "answer": "flûte",
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x4-b24",
        "img": "img/bank/bank-flute.jpg"
       },
       {
        "t": "select",
        "prompt": "Vous ___ le maître.",
        "options": [
         "écoutez",
         "écoutons",
         "écoutent"
        ],
        "answer": "écoutez",
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x4-b26"
       },
       {
        "t": "order",
        "mode": "slots",
        "items": [
         "Sami",
         "joue",
         "de",
         "la",
         "flûte."
        ],
        "alts": [
         [
          "Sami",
          "joue",
          "de",
          "la",
          "flûte."
         ]
        ],
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x4-b28"
       },
       {
        "t": "choice",
        "img": "img/bank/bank-plante.jpg",
        "options": [
         "C’est une plante.",
         "C’est une plume.",
         "C’est une cloche."
        ],
        "answer": "C’est une plante.",
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x4-b30"
       }
      ]
     },
     {
      "code": "L",
      "title": "Outils de langue",
      "points": 3,
      "blocks": [
       {
        "t": "select",
        "prompt": "___ clé est sous la table.",
        "options": [
         "Le",
         "La"
        ],
        "answer": "La",
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x4-b34"
       },
       {
        "t": "fill",
        "prompt": "Je ___ une fleur.\nTu ___ une fleur.\nNous ___ une fleur.\nVous ___ une fleur.",
        "bank": [
         "colorie",
         "colories",
         "colorions",
         "coloriez"
        ],
        "answers": [
         "colorie",
         "colories",
         "colorions",
         "coloriez"
        ],
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x4-b36",
        "say": "Conjugue le verbe « colorier » au présent."
       },
       {
        "t": "order",
        "mode": "slots",
        "items": [
         "Elle",
         "écoute",
         "la",
         "maîtresse",
         "à",
         "l’école."
        ],
        "alts": [
         [
          "Elle",
          "écoute",
          "la",
          "maîtresse",
          "à",
          "l’école."
         ]
        ],
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x4-b38"
       },
       {
        "t": "fill",
        "prompt": "Je ___ écouter le maître.\nVous ___ écouter le maître.",
        "bank": [
         "dois",
         "devez"
        ],
        "answers": [
         "dois",
         "devez"
        ],
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x4-b40"
       },
       {
        "t": "select",
        "prompt": "Ils ___ dans la cour.",
        "options": [
         "crient",
         "crie",
         "criez"
        ],
        "answer": "crient",
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x4-b42"
       },
       {
        "t": "fill",
        "prompt": "Je ___ lever le doigt.\nNous ___ lever le doigt.\nIls ___ lever le doigt.\nVous ___ lever le doigt.",
        "bank": [
         "dois",
         "devons",
         "doivent",
         "devez"
        ],
        "answers": [
         "dois",
         "devons",
         "doivent",
         "devez"
        ],
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x4-b44",
        "say": "Conjugue le verbe « devoir » au présent."
       },
       {
        "t": "fill",
        "prompt": "___ cartable est neuf.\n___ trousse est neuve.",
        "bank": [
         "Le",
         "La"
        ],
        "answers": [
         "Le",
         "La"
        ],
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x4-b46"
       }
      ]
     }
    ]
   },
   {
    "id": "fr2-x5",
    "num": 5,
    "title": "Modèle 5",
    "subtitle": "Examen complet · Période 2 · 22 questions",
    "group": "Période 2 · Examens complets",
    "sections": [
     {
      "code": "V",
      "title": "Activités de vocabulaire",
      "points": 3,
      "blocks": [
       {
        "t": "tapart",
        "prompt": "« la plume »",
        "pics": [
         "<img src=\"img/bank/bank-cle.jpg\" style=\"width:100%;display:block;border-radius:10px\">",
         "<img src=\"img/bank/bank-flute.jpg\" style=\"width:100%;display:block;border-radius:10px\">",
         "<img src=\"img/bank/bank-plume.jpg\" style=\"width:100%;display:block;border-radius:10px\">",
         "<img src=\"img/bank/bank-plante.jpg\" style=\"width:100%;display:block;border-radius:10px\">"
        ],
        "labels": [
         "la clé",
         "la flûte",
         "la plume",
         "la plante"
        ],
        "answer": 2,
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x5-b2",
        "say": "Touche l’image du mot « la plume »."
       },
       {
        "t": "link",
        "prompt": "",
        "right": [
         "la classe",
         "le blé",
         "la flûte",
         "la plante"
        ],
        "answer": [
         1,
         0,
         3,
         2
        ],
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x5-b4",
        "left": [
         "",
         "",
         "",
         ""
        ],
        "leftImg": [
         "img/bank/bank-ble.jpg",
         "img/bank/bank-classe.jpg",
         "img/bank/bank-plante.jpg",
         "img/bank/bank-flute.jpg"
        ],
        "say": "Touche l’image, puis son mot."
       },
       {
        "t": "check",
        "img": "img/bank/w3-12.jpg",
        "items": [
         {
          "text": "C’est le goûter.",
          "answer": true
         },
         {
          "text": "Il y a un gâteau.",
          "answer": true
         },
         {
          "text": "C’est une clé.",
          "answer": false
         }
        ],
        "emptyIsFalse": 1,
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x5-b6",
        "label": "Coche les phrases qui correspondent à l’image."
       },
       {
        "t": "arrows",
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 200\"><defs><marker id=\"ar\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto\"><path d=\"M0 0 L10 5 L0 10 Z\" fill=\"#33404a\"/></marker></defs><rect x=\"0\" y=\"0\" width=\"360\" height=\"200\" fill=\"#fbf6ec\"/><rect x=\"10\" y=\"150\" width=\"340\" height=\"16\" rx=\"5\" fill=\"#c8a06a\" stroke=\"#33404a\" stroke-width=\"2.4\"/><rect x=\"24\" y=\"166\" width=\"10\" height=\"30\" fill=\"#b08a58\"/><rect x=\"326\" y=\"166\" width=\"10\" height=\"30\" fill=\"#b08a58\"/><g transform=\"translate(32,96) scale(1.5)\"><path d=\"M20 32 L20 39\" stroke=\"#33404a\" stroke-width=\"2.4\"/><ellipse class=\"cf\" cx=\"16\" cy=\"12\" rx=\"3.2\" ry=\"4.4\" fill=\"#e8b93b\" stroke=\"#33404a\" stroke-width=\"1.8\" transform=\"rotate(-22 16 12)\"/><ellipse class=\"cf\" cx=\"24\" cy=\"12\" rx=\"3.2\" ry=\"4.4\" fill=\"#e8b93b\" stroke=\"#33404a\" stroke-width=\"1.8\" transform=\"rotate(22 24 12)\"/><ellipse class=\"cf\" cx=\"16\" cy=\"20\" rx=\"3.2\" ry=\"4.4\" fill=\"#e8b93b\" stroke=\"#33404a\" stroke-width=\"1.8\" transform=\"rotate(-22 16 20)\"/><ellipse class=\"cf\" cx=\"24\" cy=\"20\" rx=\"3.2\" ry=\"4.4\" fill=\"#e8b93b\" stroke=\"#33404a\" stroke-width=\"1.8\" transform=\"rotate(22 24 20)\"/><ellipse class=\"cf\" cx=\"20\" cy=\"6\" rx=\"3.2\" ry=\"4.4\" fill=\"#e8b93b\" stroke=\"#33404a\" stroke-width=\"1.8\" transform=\"rotate(0 20 6)\"/><ellipse class=\"cf\" cx=\"20\" cy=\"28\" rx=\"3.2\" ry=\"4.4\" fill=\"#e8b93b\" stroke=\"#33404a\" stroke-width=\"1.8\" transform=\"rotate(0 20 28)\"/></g><path d=\"M28 71 L50 96\" stroke=\"#33404a\" stroke-width=\"1.8\" fill=\"none\" marker-end=\"url(#ar)\"/><circle cx=\"28\" cy=\"62\" r=\"9\" fill=\"#ffffff\" stroke=\"#33404a\" stroke-width=\"2\"/><text x=\"28\" y=\"65.8\" font-family='Segoe UI,Arial,sans-serif' font-size=\"11\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#33404a\">1</text><g transform=\"translate(118,96) scale(1.5)\"><g transform=\"rotate(-18 20 20)\"><rect class=\"cf\" x=\"5\" y=\"16.5\" width=\"30\" height=\"7.5\" rx=\"3.7\" fill=\"#d9a05b\" stroke=\"#33404a\" stroke-width=\"2.2\"/><circle cx=\"15\" cy=\"20.5\" r=\"1.7\" fill=\"#33404a\"/><circle cx=\"20\" cy=\"20.5\" r=\"1.7\" fill=\"#33404a\"/><circle cx=\"25\" cy=\"20.5\" r=\"1.7\" fill=\"#33404a\"/><circle cx=\"30\" cy=\"20.5\" r=\"1.7\" fill=\"#33404a\"/></g></g><path d=\"M114 71 L136 96\" stroke=\"#33404a\" stroke-width=\"1.8\" fill=\"none\" marker-end=\"url(#ar)\"/><circle cx=\"114\" cy=\"62\" r=\"9\" fill=\"#ffffff\" stroke=\"#33404a\" stroke-width=\"2\"/><text x=\"114\" y=\"65.8\" font-family='Segoe UI,Arial,sans-serif' font-size=\"11\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#33404a\">2</text><g transform=\"translate(204,96) scale(1.5)\"><path d=\"M10 4 L10 39\" stroke=\"#8a6a4a\" stroke-width=\"3\" stroke-linecap=\"round\"/><path class=\"cf\" d=\"M11 6 H36 V24 H11 Z\" fill=\"#c0392b\" stroke=\"#33404a\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><path d=\"M23.5 11 l2.2 4.6 5 .5 -3.7 3.4 1 4.9 -4.5-2.5 -4.5 2.5 1-4.9 -3.7-3.4 5-.5 Z\" fill=\"#1f7a4d\"/></g><path d=\"M200 71 L222 96\" stroke=\"#33404a\" stroke-width=\"1.8\" fill=\"none\" marker-end=\"url(#ar)\"/><circle cx=\"200\" cy=\"62\" r=\"9\" fill=\"#ffffff\" stroke=\"#33404a\" stroke-width=\"2\"/><text x=\"200\" y=\"65.8\" font-family='Segoe UI,Arial,sans-serif' font-size=\"11\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#33404a\">3</text><g transform=\"translate(290,96) scale(1.5)\"><path d=\"M4 10 H20 V34 H4 Z\" fill=\"#ffffff\" stroke=\"#33404a\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><path d=\"M20 10 H36 V34 H20 Z\" fill=\"#ffffff\" stroke=\"#33404a\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><path d=\"M20 10 V34\" stroke=\"#33404a\" stroke-width=\"2.2\"/><path class=\"cf\" d=\"M4 10 H20 V13 H4 Z\" fill=\"#4a90d9\"/><path class=\"cf\" d=\"M20 10 H36 V13 H20 Z\" fill=\"#4a90d9\"/><path d=\"M7 18 H17 M7 22 H17 M23 18 H33 M23 22 H33\" stroke=\"#9db4c4\" stroke-width=\"1.6\"/></g><path d=\"M286 71 L308 96\" stroke=\"#33404a\" stroke-width=\"1.8\" fill=\"none\" marker-end=\"url(#ar)\"/><circle cx=\"286\" cy=\"62\" r=\"9\" fill=\"#ffffff\" stroke=\"#33404a\" stroke-width=\"2\"/><text x=\"286\" y=\"65.8\" font-family='Segoe UI,Arial,sans-serif' font-size=\"11\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#33404a\">4</text></svg>",
        "items": [
         {
          "n": 1,
          "options": [
           "le blé",
           "la flûte",
           "le drapeau",
           "le livre"
          ],
          "answer": "le blé"
         },
         {
          "n": 2,
          "options": [
           "la flûte",
           "le blé",
           "le drapeau",
           "le livre"
          ],
          "answer": "la flûte"
         },
         {
          "n": 3,
          "options": [
           "le drapeau",
           "le blé",
           "la flûte",
           "le livre"
          ],
          "answer": "le drapeau"
         },
         {
          "n": 4,
          "options": [
           "le livre",
           "le blé",
           "la flûte",
           "le drapeau"
          ],
          "answer": "le livre"
         }
        ],
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x5-b8",
        "say": "Choisis le mot qui correspond à chaque numéro."
       },
       {
        "t": "colorie",
        "say": "Colorie la plume en bleu, le livre en gris et la clé en jaune.",
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 124\"><rect x=\"0\" y=\"0\" width=\"360\" height=\"230\" fill=\"#ffffff\"/><g class=\"cl-region\" data-region=\"plume\"><g transform=\"translate(14,12) scale(2.6)\"><path class=\"cf\" d=\"M20 4 C31 12 31 28 20 37 C9 28 9 12 20 4 Z\" fill=\"#ffffff\" stroke=\"#33404a\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><path d=\"M20 6 L20 37\" stroke=\"#33404a\" stroke-width=\"1.8\"/><path d=\"M20 14 L13 18 M20 14 L27 18 M20 22 L13 26 M20 22 L27 26\" stroke=\"#33404a\" stroke-width=\"1.5\" fill=\"none\"/></g></g><g class=\"cl-region\" data-region=\"livre\"><g transform=\"translate(128,12) scale(2.6)\"><path class=\"cf\" d=\"M4 10 H20 V34 H4 Z\" fill=\"#ffffff\" stroke=\"#33404a\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><path class=\"cf\" d=\"M20 10 H36 V34 H20 Z\" fill=\"#ffffff\" stroke=\"#33404a\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><path d=\"M20 10 V34\" stroke=\"#33404a\" stroke-width=\"2.2\"/><path class=\"cf\" d=\"M4 10 H20 V13 H4 Z\" fill=\"#ffffff\"/><path class=\"cf\" d=\"M20 10 H36 V13 H20 Z\" fill=\"#ffffff\"/><path d=\"M7 18 H17 M7 22 H17 M23 18 H33 M23 22 H33\" stroke=\"#9db4c4\" stroke-width=\"1.6\"/></g></g><g class=\"cl-region\" data-region=\"cle\"><g transform=\"translate(242,12) scale(2.6)\"><circle class=\"cf\" cx=\"11\" cy=\"14\" r=\"7\" fill=\"#ffffff\" stroke=\"#33404a\" stroke-width=\"2.6\"/><circle cx=\"11\" cy=\"14\" r=\"2.6\" fill=\"#ffffff\" stroke=\"#33404a\" stroke-width=\"1.6\"/><rect class=\"cf\" x=\"16\" y=\"12\" width=\"20\" height=\"4.4\" rx=\"1.6\" fill=\"#ffffff\" stroke=\"#33404a\" stroke-width=\"2.2\"/><rect x=\"30\" y=\"16\" width=\"4\" height=\"6\" rx=\"1\" fill=\"#ffffff\" stroke=\"#33404a\" stroke-width=\"1.8\"/><rect x=\"24\" y=\"16\" width=\"4\" height=\"5\" rx=\"1\" fill=\"#ffffff\" stroke=\"#33404a\" stroke-width=\"1.8\"/></g></g></svg>",
        "colors": [
         "bleu",
         "gris",
         "jaune",
         "rouge",
         "vert",
         "violet"
        ],
        "regions": [
         {
          "key": "plume",
          "label": "la plume",
          "answer": "bleu"
         },
         {
          "key": "livre",
          "label": "le livre",
          "answer": "gris"
         },
         {
          "key": "cle",
          "label": "la clé",
          "answer": "jaune"
         }
        ],
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x5-b10"
       }
      ]
     },
     {
      "code": "G",
      "title": "Les graphèmes et les syllabes",
      "points": 2,
      "blocks": [
       {
        "t": "cloze",
        "prompt": "",
        "bank": [
         "pl",
         "et",
         "bl"
        ],
        "items": [
         {
          "before": "une ",
          "after": "ante",
          "answer": "pl",
          "img": "img/bank/bank-plante.jpg"
         },
         {
          "before": "un bonn",
          "after": "",
          "answer": "et",
          "img": "img/bank/w3-09.jpg"
         }
        ],
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x5-b12",
        "say": "Choisis les lettres qui manquent."
       },
       {
        "t": "cloze",
        "prompt": "",
        "bank": [
         "et",
         "ez",
         "es"
        ],
        "items": [
         {
          "before": "un jou",
          "after": "",
          "answer": "et",
          "img": "img/bank/w3-05.jpg"
         },
         {
          "before": "vous regard",
          "after": "",
          "answer": "ez"
         }
        ],
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x5-b14",
        "say": "Choisis les lettres qui manquent."
       },
       {
        "t": "cloze",
        "prompt": "",
        "bank": [
         "ets",
         "ai",
         "es"
        ],
        "items": [
         {
          "before": "des lac",
          "after": "",
          "answer": "ets",
          "img": "img/bank/w3-06.jpg"
         },
         {
          "before": "la font",
          "after": "ne",
          "answer": "ai",
          "img": "img/bank/w4-12.jpg"
         }
        ],
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x5-b16",
        "say": "Choisis les lettres qui manquent."
       },
       {
        "t": "order",
        "mode": "slots",
        "items": [
         "clo",
         "che"
        ],
        "alts": [
         [
          "clo",
          "che"
         ]
        ],
        "img": "img/bank/bank-cloche.jpg",
        "syll": 1,
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x5-b18"
       }
      ]
     },
     {
      "code": "P",
      "title": "La phrase et les mots",
      "points": 2,
      "blocks": [
       {
        "t": "select",
        "prompt": "Papa porte ___ tricot.",
        "options": [
         "un",
         "une"
        ],
        "answer": "un",
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x5-b20"
       },
       {
        "t": "select",
        "prompt": "___ court.",
        "options": [
         "Il",
         "Elle"
        ],
        "answer": "Il",
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x5-b22",
        "img": "img/bank/w4-03.jpg"
       },
       {
        "t": "select",
        "prompt": "Amine porte un ___.",
        "options": [
         "tricot",
         "bonnet",
         "livre"
        ],
        "answer": "tricot",
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x5-b24",
        "img": "img/bank/w2-06.jpg"
       },
       {
        "t": "select",
        "prompt": "Tu ___ dans la cour.",
        "options": [
         "joues",
         "joue",
         "jouent"
        ],
        "answer": "joues",
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x5-b26"
       },
       {
        "t": "order",
        "mode": "slots",
        "items": [
         "Le",
         "panda",
         "porte",
         "un",
         "bonnet",
         "gris."
        ],
        "alts": [
         [
          "Le",
          "panda",
          "porte",
          "un",
          "bonnet",
          "gris."
         ]
        ],
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x5-b28"
       },
       {
        "t": "choice",
        "img": "img/bank/w3-06.jpg",
        "options": [
         "Ce sont des lacets.",
         "C’est un jouet.",
         "C’est un tricot."
        ],
        "answer": "Ce sont des lacets.",
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x5-b30"
       }
      ]
     },
     {
      "code": "L",
      "title": "Outils de langue",
      "points": 3,
      "blocks": [
       {
        "t": "select",
        "prompt": "Manar a mal au nez. ___ pleure.",
        "options": [
         "Il",
         "Elle"
        ],
        "answer": "Elle",
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x5-b32"
       },
       {
        "t": "select",
        "prompt": "___ couloir est long.",
        "options": [
         "Le",
         "La"
        ],
        "answer": "Le",
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x5-b34"
       },
       {
        "t": "fill",
        "prompt": "Je ___ lever le doigt.\nIl ___ lever le doigt.\nNous ___ lever le doigt.\nVous ___ lever le doigt.",
        "bank": [
         "dois",
         "doit",
         "devons",
         "devez"
        ],
        "answers": [
         "dois",
         "doit",
         "devons",
         "devez"
        ],
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x5-b36",
        "say": "Conjugue le verbe « devoir » au présent."
       },
       {
        "t": "order",
        "mode": "slots",
        "items": [
         "Ils",
         "lisent",
         "des",
         "histoires."
        ],
        "alts": [
         [
          "Ils",
          "lisent",
          "des",
          "histoires."
         ]
        ],
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x5-b38"
       },
       {
        "t": "fill",
        "prompt": "Tu ___ le maître.\nNous ___ le maître.",
        "bank": [
         "écoutes",
         "écoutons"
        ],
        "answers": [
         "écoutes",
         "écoutons"
        ],
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x5-b40"
       },
       {
        "t": "fill",
        "prompt": "Il ___ une fleur.\nIls ___ une fleur.\nTu ___ une fleur.\nVous ___ une fleur.",
        "bank": [
         "colorie",
         "colorient",
         "colories",
         "coloriez"
        ],
        "answers": [
         "colorie",
         "colorient",
         "colories",
         "coloriez"
        ],
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x5-b44",
        "say": "Conjugue le verbe « colorier » au présent."
       },
       {
        "t": "fill",
        "prompt": "Elle ___ une fleur.\nElles ___ une fleur.",
        "bank": [
         "colorie",
         "colorient"
        ],
        "answers": [
         "colorie",
         "colorient"
        ],
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x5-b46"
       }
      ]
     }
    ]
   },
   {
    "id": "fr2-x6",
    "num": 6,
    "title": "Modèle 6",
    "subtitle": "Examen complet · Période 2 · 22 questions",
    "group": "Période 2 · Examens complets",
    "sections": [
     {
      "code": "V",
      "title": "Activités de vocabulaire",
      "points": 3,
      "blocks": [
       {
        "t": "tapart",
        "prompt": "« la glace »",
        "pics": [
         "<img src=\"img/bank/bank-cloche.jpg\" style=\"width:100%;display:block;border-radius:10px\">",
         "<img src=\"img/bank/bank-plume.jpg\" style=\"width:100%;display:block;border-radius:10px\">",
         "<img src=\"img/bank/bank-cantine.jpg\" style=\"width:100%;display:block;border-radius:10px\">",
         "<img src=\"img/bank/bank-glace.jpg\" style=\"width:100%;display:block;border-radius:10px\">"
        ],
        "labels": [
         "la cloche",
         "la plume",
         "la cantine",
         "la glace"
        ],
        "answer": 3,
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x6-b2",
        "say": "Touche l’image du mot « la glace »."
       },
       {
        "t": "link",
        "prompt": "",
        "right": [
         "le blé",
         "la clé",
         "la glace",
         "la plume"
        ],
        "answer": [
         1,
         3,
         2,
         0
        ],
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x6-b4",
        "left": [
         "",
         "",
         "",
         ""
        ],
        "leftImg": [
         "img/bank/bank-cle.jpg",
         "img/bank/bank-plume.jpg",
         "img/bank/bank-glace.jpg",
         "img/bank/bank-ble.jpg"
        ],
        "say": "Touche l’image, puis son mot."
       },
       {
        "t": "check",
        "img": "img/bank/w2-09.jpg",
        "items": [
         {
          "text": "C’est une prune.",
          "answer": true
         },
         {
          "text": "La prune est verte.",
          "answer": false
         },
         {
          "text": "C’est un livre.",
          "answer": false
         }
        ],
        "emptyIsFalse": 1,
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x6-b6",
        "label": "Coche les phrases qui correspondent à l’image."
       },
       {
        "t": "arrows",
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 200\"><defs><marker id=\"ar\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto\"><path d=\"M0 0 L10 5 L0 10 Z\" fill=\"#33404a\"/></marker></defs><rect x=\"0\" y=\"0\" width=\"360\" height=\"162\" fill=\"#eef4f7\"/><rect x=\"0\" y=\"162\" width=\"360\" height=\"38\" fill=\"#f0dcbe\"/><rect x=\"16\" y=\"14\" width=\"116\" height=\"56\" rx=\"4\" fill=\"#2e6b52\" stroke=\"#a97b4a\" stroke-width=\"4\"/><path d=\"M28 34 H96 M28 44 H80 M28 54 H88\" stroke=\"#e9f3ee\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><g transform=\"translate(150,16) scale(1)\"><path d=\"M10 4 L10 39\" stroke=\"#8a6a4a\" stroke-width=\"3\" stroke-linecap=\"round\"/><path class=\"cf\" d=\"M11 6 H36 V24 H11 Z\" fill=\"#c0392b\" stroke=\"#33404a\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><path d=\"M23.5 11 l2.2 4.6 5 .5 -3.7 3.4 1 4.9 -4.5-2.5 -4.5 2.5 1-4.9 -3.7-3.4 5-.5 Z\" fill=\"#1f7a4d\"/></g><rect x=\"230\" y=\"14\" width=\"112\" height=\"58\" rx=\"4\" fill=\"#d8eef8\" stroke=\"#a97b4a\" stroke-width=\"4\"/><path d=\"M286 16 V70 M232 43 H340\" stroke=\"#a97b4a\" stroke-width=\"3\"/><rect x=\"226\" y=\"72\" width=\"120\" height=\"6\" rx=\"2\" fill=\"#c9a878\"/><g transform=\"translate(268,40) scale(0.86)\"><path class=\"cf\" d=\"M20 28 C14 26 8 20 8 12 C15 13 20 19 20 28 Z\" fill=\"#4f9d4f\" stroke=\"#33404a\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><path class=\"cf\" d=\"M20 28 C26 26 32 20 32 12 C25 13 20 19 20 28 Z\" fill=\"#4f9d4f\" stroke=\"#33404a\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><path d=\"M20 30 C20 22 20 14 20 8\" fill=\"none\" stroke=\"#33404a\" stroke-width=\"2.2\"/><path d=\"M11 28 H29 L26.6 38 H13.4 Z\" fill=\"#d4776a\" stroke=\"#33404a\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/></g><rect x=\"39\" y=\"128\" width=\"26\" height=\"26\" rx=\"7\" fill=\"#4a90d9\" stroke=\"#33404a\" stroke-width=\"2.4\"/><circle cx=\"52\" cy=\"115\" r=\"11.5\" fill=\"#f6cba6\" stroke=\"#33404a\" stroke-width=\"2.4\"/><path d=\"M40 108 C46 100 58 100 64 108 Z\" fill=\"#3b2b22\"/><circle cx=\"48\" cy=\"114\" r=\"1.5\" fill=\"#33404a\"/><circle cx=\"56\" cy=\"114\" r=\"1.5\" fill=\"#33404a\"/><path d=\"M48 119 Q52 122 56 119\" fill=\"none\" stroke=\"#33404a\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><rect x=\"14\" y=\"150\" width=\"76\" height=\"9\" rx=\"3\" fill=\"#c8a06a\" stroke=\"#33404a\" stroke-width=\"2\"/><rect x=\"20\" y=\"159\" width=\"6\" height=\"16\" fill=\"#b08a58\"/><rect x=\"78\" y=\"159\" width=\"6\" height=\"16\" fill=\"#b08a58\"/><path d=\"M63 132 L69 106\" stroke=\"#4a90d9\" stroke-width=\"5.4\" stroke-linecap=\"round\"/><circle cx=\"70\" cy=\"104\" r=\"5\" fill=\"#f6cba6\" stroke=\"#33404a\" stroke-width=\"1.8\"/><path d=\"M70 100 L70 92\" stroke=\"#33404a\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><rect x=\"127\" y=\"128\" width=\"26\" height=\"26\" rx=\"7\" fill=\"#e2703a\" stroke=\"#33404a\" stroke-width=\"2.4\"/><circle cx=\"140\" cy=\"115\" r=\"11.5\" fill=\"#f6cba6\" stroke=\"#33404a\" stroke-width=\"2.4\"/><path d=\"M128 108 C134 100 146 100 152 108 Z\" fill=\"#3b2b22\"/><circle cx=\"136\" cy=\"114\" r=\"1.5\" fill=\"#33404a\"/><circle cx=\"144\" cy=\"114\" r=\"1.5\" fill=\"#33404a\"/><path d=\"M136 119 Q140 122 144 119\" fill=\"none\" stroke=\"#33404a\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><rect x=\"102\" y=\"150\" width=\"76\" height=\"9\" rx=\"3\" fill=\"#c8a06a\" stroke=\"#33404a\" stroke-width=\"2\"/><rect x=\"108\" y=\"159\" width=\"6\" height=\"16\" fill=\"#b08a58\"/><rect x=\"166\" y=\"159\" width=\"6\" height=\"16\" fill=\"#b08a58\"/><path d=\"M123 138 H140 V150 H123 Z\" fill=\"#ffffff\" stroke=\"#33404a\" stroke-width=\"2.2\"/><path d=\"M140 138 H157 V150 H157 Z\" fill=\"#ffffff\" stroke=\"#33404a\" stroke-width=\"2.2\"/><path d=\"M140 138 V150\" stroke=\"#33404a\" stroke-width=\"2\"/><rect x=\"215\" y=\"128\" width=\"26\" height=\"26\" rx=\"7\" fill=\"#6bbf59\" stroke=\"#33404a\" stroke-width=\"2.4\"/><circle cx=\"228\" cy=\"115\" r=\"11.5\" fill=\"#f6cba6\" stroke=\"#33404a\" stroke-width=\"2.4\"/><path d=\"M216 108 C222 100 234 100 240 108 Z\" fill=\"#3b2b22\"/><circle cx=\"224\" cy=\"114\" r=\"1.5\" fill=\"#33404a\"/><circle cx=\"232\" cy=\"114\" r=\"1.5\" fill=\"#33404a\"/><path d=\"M224 119 Q228 122 232 119\" fill=\"none\" stroke=\"#33404a\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><rect x=\"190\" y=\"150\" width=\"76\" height=\"9\" rx=\"3\" fill=\"#c8a06a\" stroke=\"#33404a\" stroke-width=\"2\"/><rect x=\"196\" y=\"159\" width=\"6\" height=\"16\" fill=\"#b08a58\"/><rect x=\"254\" y=\"159\" width=\"6\" height=\"16\" fill=\"#b08a58\"/><rect x=\"213\" y=\"139\" width=\"30\" height=\"12\" rx=\"2\" fill=\"#ffffff\" stroke=\"#33404a\" stroke-width=\"2\"/><path d=\"M232 141 L240 133\" stroke=\"#e8a33b\" stroke-width=\"4.4\" stroke-linecap=\"round\"/><path d=\"M217 147 h14\" stroke=\"#9db4c4\" stroke-width=\"1.6\"/><rect x=\"303\" y=\"128\" width=\"26\" height=\"26\" rx=\"7\" fill=\"#b06ab3\" stroke=\"#33404a\" stroke-width=\"2.4\"/><circle cx=\"316\" cy=\"115\" r=\"11.5\" fill=\"#f6cba6\" stroke=\"#33404a\" stroke-width=\"2.4\"/><path d=\"M304 108 C310 100 322 100 328 108 Z\" fill=\"#3b2b22\"/><circle cx=\"312\" cy=\"114\" r=\"1.5\" fill=\"#33404a\"/><circle cx=\"320\" cy=\"114\" r=\"1.5\" fill=\"#33404a\"/><path d=\"M312 119 Q316 122 320 119\" fill=\"none\" stroke=\"#33404a\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><rect x=\"278\" y=\"150\" width=\"76\" height=\"9\" rx=\"3\" fill=\"#c8a06a\" stroke=\"#33404a\" stroke-width=\"2\"/><rect x=\"284\" y=\"159\" width=\"6\" height=\"16\" fill=\"#b08a58\"/><rect x=\"342\" y=\"159\" width=\"6\" height=\"16\" fill=\"#b08a58\"/><rect x=\"301\" y=\"139\" width=\"30\" height=\"12\" rx=\"2\" fill=\"#ffffff\" stroke=\"#33404a\" stroke-width=\"2\"/><circle cx=\"310\" cy=\"145\" r=\"4\" fill=\"#e86f9a\"/><path d=\"M321 141 L329 133\" stroke=\"#7a4bd0\" stroke-width=\"4.4\" stroke-linecap=\"round\"/><path d=\"M52 101 L52 106\" stroke=\"#33404a\" stroke-width=\"1.8\" fill=\"none\" marker-end=\"url(#ar)\"/><circle cx=\"52\" cy=\"92\" r=\"9\" fill=\"#ffffff\" stroke=\"#33404a\" stroke-width=\"2\"/><text x=\"52\" y=\"95.8\" font-family='Segoe UI,Arial,sans-serif' font-size=\"11\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#33404a\">1</text><path d=\"M140 101 L140 106\" stroke=\"#33404a\" stroke-width=\"1.8\" fill=\"none\" marker-end=\"url(#ar)\"/><circle cx=\"140\" cy=\"92\" r=\"9\" fill=\"#ffffff\" stroke=\"#33404a\" stroke-width=\"2\"/><text x=\"140\" y=\"95.8\" font-family='Segoe UI,Arial,sans-serif' font-size=\"11\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#33404a\">2</text><path d=\"M228 101 L228 106\" stroke=\"#33404a\" stroke-width=\"1.8\" fill=\"none\" marker-end=\"url(#ar)\"/><circle cx=\"228\" cy=\"92\" r=\"9\" fill=\"#ffffff\" stroke=\"#33404a\" stroke-width=\"2\"/><text x=\"228\" y=\"95.8\" font-family='Segoe UI,Arial,sans-serif' font-size=\"11\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#33404a\">3</text><path d=\"M316 101 L316 106\" stroke=\"#33404a\" stroke-width=\"1.8\" fill=\"none\" marker-end=\"url(#ar)\"/><circle cx=\"316\" cy=\"92\" r=\"9\" fill=\"#ffffff\" stroke=\"#33404a\" stroke-width=\"2\"/><text x=\"316\" y=\"95.8\" font-family='Segoe UI,Arial,sans-serif' font-size=\"11\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#33404a\">4</text><path d=\"M332 55 L300 60\" stroke=\"#33404a\" stroke-width=\"1.8\" fill=\"none\" marker-end=\"url(#ar)\"/><circle cx=\"332\" cy=\"46\" r=\"9\" fill=\"#ffffff\" stroke=\"#33404a\" stroke-width=\"2\"/><text x=\"332\" y=\"49.8\" font-family='Segoe UI,Arial,sans-serif' font-size=\"11\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#33404a\">5</text></svg>",
        "items": [
         {
          "n": 1,
          "options": [
           "lire",
           "lever le doigt",
           "colorier",
           "dessiner"
          ],
          "answer": "lever le doigt"
         },
         {
          "n": 2,
          "options": [
           "lire",
           "écrire",
           "dessiner",
           "lever le doigt"
          ],
          "answer": "lire"
         },
         {
          "n": 3,
          "options": [
           "dessiner",
           "lever le doigt",
           "colorier",
           "lire"
          ],
          "answer": "dessiner"
         },
         {
          "n": 4,
          "options": [
           "lire",
           "colorier",
           "écrire",
           "dessiner"
          ],
          "answer": "colorier"
         },
         {
          "n": 5,
          "options": [
           "la plante",
           "la clé",
           "la cloche",
           "la plume"
          ],
          "answer": "la plante"
         }
        ],
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x6-b8",
        "say": "Choisis le mot qui correspond à chaque numéro."
       },
       {
        "t": "colorie",
        "say": "Colorie la plante en vert, la fleur en violet et le livre en bleu.",
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 124\"><rect x=\"0\" y=\"0\" width=\"360\" height=\"230\" fill=\"#ffffff\"/><g class=\"cl-region\" data-region=\"plante\"><g transform=\"translate(14,12) scale(2.6)\"><path class=\"cf\" d=\"M20 28 C14 26 8 20 8 12 C15 13 20 19 20 28 Z\" fill=\"#ffffff\" stroke=\"#33404a\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><path class=\"cf\" d=\"M20 28 C26 26 32 20 32 12 C25 13 20 19 20 28 Z\" fill=\"#ffffff\" stroke=\"#33404a\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><path d=\"M20 30 C20 22 20 14 20 8\" fill=\"none\" stroke=\"#33404a\" stroke-width=\"2.2\"/><path d=\"M11 28 H29 L26.6 38 H13.4 Z\" fill=\"#d4776a\" stroke=\"#33404a\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/></g></g><g class=\"cl-region\" data-region=\"fleur\"><g transform=\"translate(128,12) scale(2.6)\"><path d=\"M20 20 L20 38\" stroke=\"#4f9d4f\" stroke-width=\"2.6\"/><circle class=\"cf\" cx=\"20\" cy=\"8\" r=\"4.6\" fill=\"#ffffff\" stroke=\"#33404a\" stroke-width=\"1.8\"/><circle class=\"cf\" cx=\"26\" cy=\"14\" r=\"4.6\" fill=\"#ffffff\" stroke=\"#33404a\" stroke-width=\"1.8\"/><circle class=\"cf\" cx=\"20\" cy=\"20\" r=\"4.6\" fill=\"#ffffff\" stroke=\"#33404a\" stroke-width=\"1.8\"/><circle class=\"cf\" cx=\"14\" cy=\"14\" r=\"4.6\" fill=\"#ffffff\" stroke=\"#33404a\" stroke-width=\"1.8\"/><circle cx=\"20\" cy=\"14\" r=\"3.4\" fill=\"#f2c14e\" stroke=\"#33404a\" stroke-width=\"1.6\"/></g></g><g class=\"cl-region\" data-region=\"livre\"><g transform=\"translate(242,12) scale(2.6)\"><path class=\"cf\" d=\"M4 10 H20 V34 H4 Z\" fill=\"#ffffff\" stroke=\"#33404a\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><path class=\"cf\" d=\"M20 10 H36 V34 H20 Z\" fill=\"#ffffff\" stroke=\"#33404a\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><path d=\"M20 10 V34\" stroke=\"#33404a\" stroke-width=\"2.2\"/><path class=\"cf\" d=\"M4 10 H20 V13 H4 Z\" fill=\"#ffffff\"/><path class=\"cf\" d=\"M20 10 H36 V13 H20 Z\" fill=\"#ffffff\"/><path d=\"M7 18 H17 M7 22 H17 M23 18 H33 M23 22 H33\" stroke=\"#9db4c4\" stroke-width=\"1.6\"/></g></g></svg>",
        "colors": [
         "vert",
         "violet",
         "bleu",
         "jaune",
         "rouge",
         "gris"
        ],
        "regions": [
         {
          "key": "plante",
          "label": "la plante",
          "answer": "vert"
         },
         {
          "key": "fleur",
          "label": "la fleur",
          "answer": "violet"
         },
         {
          "key": "livre",
          "label": "le livre",
          "answer": "bleu"
         }
        ],
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x6-b10"
       }
      ]
     },
     {
      "code": "G",
      "title": "Les graphèmes et les syllabes",
      "points": 2,
      "blocks": [
       {
        "t": "cloze",
        "prompt": "",
        "bank": [
         "pl",
         "fr",
         "fl"
        ],
        "items": [
         {
          "before": "la ",
          "after": "age",
          "answer": "pl",
          "img": "img/bank/bank-plage.jpg"
         },
         {
          "before": "des ",
          "after": "ites",
          "answer": "fr",
          "img": "img/bank/w2-12.jpg"
         }
        ],
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x6-b12",
        "say": "Choisis les lettres qui manquent."
       },
       {
        "t": "cloze",
        "prompt": "",
        "bank": [
         "ei",
         "ai",
         "é"
        ],
        "items": [
         {
          "before": "une r",
          "after": "ne",
          "answer": "ei",
          "img": "img/bank/w4-09.jpg"
         },
         {
          "before": "la font",
          "after": "ne",
          "answer": "ai",
          "img": "img/bank/w4-12.jpg"
         }
        ],
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x6-b14",
        "say": "Choisis les lettres qui manquent."
       },
       {
        "t": "cloze",
        "prompt": "",
        "bank": [
         "er",
         "ez",
         "et"
        ],
        "items": [
         {
          "before": "le boulang",
          "after": "",
          "answer": "er",
          "img": "img/bank/w3-07.jpg"
         },
         {
          "before": "vous regard",
          "after": "",
          "answer": "ez"
         }
        ],
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x6-b16",
        "say": "Choisis les lettres qui manquent."
       },
       {
        "t": "order",
        "mode": "slots",
        "items": [
         "ba",
         "lei",
         "ne"
        ],
        "alts": [
         [
          "ba",
          "lei",
          "ne"
         ]
        ],
        "img": "img/bank/w4-06.jpg",
        "syll": 1,
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x6-b18"
       }
      ]
     },
     {
      "code": "P",
      "title": "La phrase et les mots",
      "points": 2,
      "blocks": [
       {
        "t": "select",
        "prompt": "J’aime ___ neige.",
        "options": [
         "le",
         "la"
        ],
        "answer": "la",
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x6-b20"
       },
       {
        "t": "select",
        "prompt": "Karim est à l’école. ___ est dans la cour.",
        "options": [
         "Il",
         "Elle"
        ],
        "answer": "Il",
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x6-b22",
        "img": "img/bank/w4-01.jpg"
       },
       {
        "t": "select",
        "prompt": "La ___ nage dans la mer.",
        "options": [
         "baleine",
         "reine",
         "laine"
        ],
        "answer": "baleine",
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x6-b24",
        "img": "img/bank/w4-06.jpg"
       },
       {
        "t": "select",
        "prompt": "Ils ___ des arbres.",
        "options": [
         "dessinent",
         "dessine",
         "dessinez"
        ],
        "answer": "dessinent",
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x6-b26"
       },
       {
        "t": "order",
        "mode": "slots",
        "items": [
         "Elle",
         "doit",
         "écouter",
         "la",
         "maîtresse."
        ],
        "alts": [
         [
          "Elle",
          "doit",
          "écouter",
          "la",
          "maîtresse."
         ]
        ],
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x6-b28"
       },
       {
        "t": "choice",
        "img": "img/bank/w4-02.jpg",
        "options": [
         "L’enfant écoute.",
         "L’enfant crie.",
         "L’enfant court."
        ],
        "answer": "L’enfant écoute.",
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x6-b30"
       }
      ]
     },
     {
      "code": "L",
      "title": "Outils de langue",
      "points": 3,
      "blocks": [
       {
        "t": "select",
        "prompt": "La maîtresse est dans la classe. ___ écoute les élèves.",
        "options": [
         "Il",
         "Elle"
        ],
        "answer": "Elle",
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x6-b32"
       },
       {
        "t": "select",
        "prompt": "___ glace est froide.",
        "options": [
         "Un",
         "Une"
        ],
        "answer": "Une",
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x6-b34"
       },
       {
        "t": "fill",
        "prompt": "Tu ___ l’école.\nIl ___ l’école.\nNous ___ l’école.\nVous ___ l’école.",
        "bank": [
         "aimes",
         "aime",
         "aimons",
         "aimez"
        ],
        "answers": [
         "aimes",
         "aime",
         "aimons",
         "aimez"
        ],
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x6-b36",
        "say": "Conjugue le verbe « aimer » au présent."
       },
       {
        "t": "order",
        "mode": "slots",
        "items": [
         "Je",
         "ne",
         "dois",
         "pas",
         "courir."
        ],
        "alts": [
         [
          "Je",
          "ne",
          "dois",
          "pas",
          "courir."
         ]
        ],
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x6-b38"
       },
       {
        "t": "select",
        "prompt": "Vous ___ un drapeau.",
        "options": [
         "dessinez",
         "dessinons",
         "dessinent"
        ],
        "answer": "dessinez",
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x6-b42"
       },
       {
        "t": "fill",
        "prompt": "Je ___ le doigt.\nTu ___ le doigt.\nNous ___ le doigt.\nVous ___ le doigt.",
        "bank": [
         "lève",
         "lèves",
         "levons",
         "levez"
        ],
        "answers": [
         "lève",
         "lèves",
         "levons",
         "levez"
        ],
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x6-b44",
        "say": "Conjugue le verbe « lever » au présent."
       },
       {
        "t": "fill",
        "prompt": "___ livres sont neufs.\n___ crayon est neuf.",
        "bank": [
         "Les",
         "Le"
        ],
        "answers": [
         "Les",
         "Le"
        ],
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x6-b46"
       }
      ]
     }
    ]
   },
   {
    "id": "fr2-x7",
    "num": 7,
    "title": "Modèle 7",
    "subtitle": "Examen complet · Période 2 · 22 questions",
    "group": "Période 2 · Examens complets",
    "sections": [
     {
      "code": "V",
      "title": "Activités de vocabulaire",
      "points": 3,
      "blocks": [
       {
        "t": "tapart",
        "prompt": "« le couloir »",
        "pics": [
         "<img src=\"img/bank/bank-cour.jpg\" style=\"width:100%;display:block;border-radius:10px\">",
         "<img src=\"img/bank/bank-classe.jpg\" style=\"width:100%;display:block;border-radius:10px\">",
         "<img src=\"img/bank/bank-cantine.jpg\" style=\"width:100%;display:block;border-radius:10px\">",
         "<img src=\"img/bank/bank-couloir.jpg\" style=\"width:100%;display:block;border-radius:10px\">"
        ],
        "labels": [
         "la cour",
         "la classe",
         "la cantine",
         "le couloir"
        ],
        "answer": 3,
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x7-b2",
        "say": "Touche l’image du mot « le couloir »."
       },
       {
        "t": "link",
        "prompt": "",
        "right": [
         "la flûte",
         "la classe",
         "la cloche",
         "la plante"
        ],
        "answer": [
         2,
         3,
         0,
         1
        ],
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x7-b4",
        "left": [
         "",
         "",
         "",
         ""
        ],
        "leftImg": [
         "img/bank/bank-cloche.jpg",
         "img/bank/bank-plante.jpg",
         "img/bank/bank-flute.jpg",
         "img/bank/bank-classe.jpg"
        ],
        "say": "Touche l’image, puis son mot."
       },
       {
        "t": "check",
        "img": "img/bank/bank-cloche.jpg",
        "items": [
         {
          "text": "C’est une cloche.",
          "answer": true
         },
         {
          "text": "La cloche est jaune.",
          "answer": true
         },
         {
          "text": "C’est une clé.",
          "answer": false
         }
        ],
        "emptyIsFalse": 1,
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x7-b6",
        "label": "Coche les phrases qui correspondent à l’image."
       },
       {
        "t": "arrows",
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 200\"><defs><marker id=\"ar\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto\"><path d=\"M0 0 L10 5 L0 10 Z\" fill=\"#33404a\"/></marker></defs><rect x=\"0\" y=\"0\" width=\"360\" height=\"200\" fill=\"#fbf6ec\"/><rect x=\"10\" y=\"150\" width=\"340\" height=\"16\" rx=\"5\" fill=\"#c8a06a\" stroke=\"#33404a\" stroke-width=\"2.4\"/><rect x=\"24\" y=\"166\" width=\"10\" height=\"30\" fill=\"#b08a58\"/><rect x=\"326\" y=\"166\" width=\"10\" height=\"30\" fill=\"#b08a58\"/><g transform=\"translate(32,96) scale(1.5)\"><path d=\"M12 24 H28 L20 39 Z\" fill=\"#e0b072\" stroke=\"#33404a\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><path class=\"cf\" d=\"M11 25 C8 16 14 10 20 10 C26 10 32 16 29 25 Z\" fill=\"#f6d2c0\" stroke=\"#33404a\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><path d=\"M14 14 C17 8 23 8 26 13\" fill=\"none\" stroke=\"#e88fa0\" stroke-width=\"2\"/><circle cx=\"20\" cy=\"7\" r=\"4\" fill=\"#e88fa0\" stroke=\"#33404a\" stroke-width=\"2\"/></g><path d=\"M28 71 L50 96\" stroke=\"#33404a\" stroke-width=\"1.8\" fill=\"none\" marker-end=\"url(#ar)\"/><circle cx=\"28\" cy=\"62\" r=\"9\" fill=\"#ffffff\" stroke=\"#33404a\" stroke-width=\"2\"/><text x=\"28\" y=\"65.8\" font-family='Segoe UI,Arial,sans-serif' font-size=\"11\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#33404a\">1</text><g transform=\"translate(118,96) scale(1.5)\"><circle class=\"cf\" cx=\"11\" cy=\"14\" r=\"7\" fill=\"#f2c14e\" stroke=\"#33404a\" stroke-width=\"2.6\"/><circle cx=\"11\" cy=\"14\" r=\"2.6\" fill=\"#ffffff\" stroke=\"#33404a\" stroke-width=\"1.6\"/><rect class=\"cf\" x=\"16\" y=\"12\" width=\"20\" height=\"4.4\" rx=\"1.6\" fill=\"#f2c14e\" stroke=\"#33404a\" stroke-width=\"2.2\"/><rect x=\"30\" y=\"16\" width=\"4\" height=\"6\" rx=\"1\" fill=\"#f2c14e\" stroke=\"#33404a\" stroke-width=\"1.8\"/><rect x=\"24\" y=\"16\" width=\"4\" height=\"5\" rx=\"1\" fill=\"#f2c14e\" stroke=\"#33404a\" stroke-width=\"1.8\"/></g><path d=\"M114 71 L136 96\" stroke=\"#33404a\" stroke-width=\"1.8\" fill=\"none\" marker-end=\"url(#ar)\"/><circle cx=\"114\" cy=\"62\" r=\"9\" fill=\"#ffffff\" stroke=\"#33404a\" stroke-width=\"2\"/><text x=\"114\" y=\"65.8\" font-family='Segoe UI,Arial,sans-serif' font-size=\"11\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#33404a\">2</text><g transform=\"translate(204,96) scale(1.5)\"><path class=\"cf\" d=\"M20 4 C31 12 31 28 20 37 C9 28 9 12 20 4 Z\" fill=\"#7fb3e8\" stroke=\"#33404a\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><path d=\"M20 6 L20 37\" stroke=\"#33404a\" stroke-width=\"1.8\"/><path d=\"M20 14 L13 18 M20 14 L27 18 M20 22 L13 26 M20 22 L27 26\" stroke=\"#33404a\" stroke-width=\"1.5\" fill=\"none\"/></g><path d=\"M200 71 L222 96\" stroke=\"#33404a\" stroke-width=\"1.8\" fill=\"none\" marker-end=\"url(#ar)\"/><circle cx=\"200\" cy=\"62\" r=\"9\" fill=\"#ffffff\" stroke=\"#33404a\" stroke-width=\"2\"/><text x=\"200\" y=\"65.8\" font-family='Segoe UI,Arial,sans-serif' font-size=\"11\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#33404a\">3</text><g transform=\"translate(290,96) scale(1.5)\"><path d=\"M20 20 L20 38\" stroke=\"#4f9d4f\" stroke-width=\"2.6\"/><circle class=\"cf\" cx=\"20\" cy=\"8\" r=\"4.6\" fill=\"#e86f9a\" stroke=\"#33404a\" stroke-width=\"1.8\"/><circle class=\"cf\" cx=\"26\" cy=\"14\" r=\"4.6\" fill=\"#e86f9a\" stroke=\"#33404a\" stroke-width=\"1.8\"/><circle class=\"cf\" cx=\"20\" cy=\"20\" r=\"4.6\" fill=\"#e86f9a\" stroke=\"#33404a\" stroke-width=\"1.8\"/><circle class=\"cf\" cx=\"14\" cy=\"14\" r=\"4.6\" fill=\"#e86f9a\" stroke=\"#33404a\" stroke-width=\"1.8\"/><circle cx=\"20\" cy=\"14\" r=\"3.4\" fill=\"#f2c14e\" stroke=\"#33404a\" stroke-width=\"1.6\"/></g><path d=\"M286 71 L308 96\" stroke=\"#33404a\" stroke-width=\"1.8\" fill=\"none\" marker-end=\"url(#ar)\"/><circle cx=\"286\" cy=\"62\" r=\"9\" fill=\"#ffffff\" stroke=\"#33404a\" stroke-width=\"2\"/><text x=\"286\" y=\"65.8\" font-family='Segoe UI,Arial,sans-serif' font-size=\"11\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#33404a\">4</text></svg>",
        "items": [
         {
          "n": 1,
          "options": [
           "la glace",
           "la clé",
           "la plume",
           "la fleur"
          ],
          "answer": "la glace"
         },
         {
          "n": 2,
          "options": [
           "la clé",
           "la glace",
           "la plume",
           "la fleur"
          ],
          "answer": "la clé"
         },
         {
          "n": 3,
          "options": [
           "la plume",
           "la glace",
           "la clé",
           "la fleur"
          ],
          "answer": "la plume"
         },
         {
          "n": 4,
          "options": [
           "la fleur",
           "la glace",
           "la clé",
           "la plume"
          ],
          "answer": "la fleur"
         }
        ],
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x7-b8",
        "say": "Choisis le mot qui correspond à chaque numéro."
       },
       {
        "t": "colorie",
        "say": "Colorie le blé en jaune, la clé en gris et la plume en bleu.",
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 124\"><rect x=\"0\" y=\"0\" width=\"360\" height=\"230\" fill=\"#ffffff\"/><g class=\"cl-region\" data-region=\"ble\"><g transform=\"translate(14,12) scale(2.6)\"><path d=\"M20 32 L20 39\" stroke=\"#33404a\" stroke-width=\"2.4\"/><ellipse class=\"cf\" cx=\"16\" cy=\"12\" rx=\"3.2\" ry=\"4.4\" fill=\"#ffffff\" stroke=\"#33404a\" stroke-width=\"1.8\" transform=\"rotate(-22 16 12)\"/><ellipse class=\"cf\" cx=\"24\" cy=\"12\" rx=\"3.2\" ry=\"4.4\" fill=\"#ffffff\" stroke=\"#33404a\" stroke-width=\"1.8\" transform=\"rotate(22 24 12)\"/><ellipse class=\"cf\" cx=\"16\" cy=\"20\" rx=\"3.2\" ry=\"4.4\" fill=\"#ffffff\" stroke=\"#33404a\" stroke-width=\"1.8\" transform=\"rotate(-22 16 20)\"/><ellipse class=\"cf\" cx=\"24\" cy=\"20\" rx=\"3.2\" ry=\"4.4\" fill=\"#ffffff\" stroke=\"#33404a\" stroke-width=\"1.8\" transform=\"rotate(22 24 20)\"/><ellipse class=\"cf\" cx=\"20\" cy=\"6\" rx=\"3.2\" ry=\"4.4\" fill=\"#ffffff\" stroke=\"#33404a\" stroke-width=\"1.8\" transform=\"rotate(0 20 6)\"/><ellipse class=\"cf\" cx=\"20\" cy=\"28\" rx=\"3.2\" ry=\"4.4\" fill=\"#ffffff\" stroke=\"#33404a\" stroke-width=\"1.8\" transform=\"rotate(0 20 28)\"/></g></g><g class=\"cl-region\" data-region=\"cle\"><g transform=\"translate(128,12) scale(2.6)\"><circle class=\"cf\" cx=\"11\" cy=\"14\" r=\"7\" fill=\"#ffffff\" stroke=\"#33404a\" stroke-width=\"2.6\"/><circle cx=\"11\" cy=\"14\" r=\"2.6\" fill=\"#ffffff\" stroke=\"#33404a\" stroke-width=\"1.6\"/><rect class=\"cf\" x=\"16\" y=\"12\" width=\"20\" height=\"4.4\" rx=\"1.6\" fill=\"#ffffff\" stroke=\"#33404a\" stroke-width=\"2.2\"/><rect x=\"30\" y=\"16\" width=\"4\" height=\"6\" rx=\"1\" fill=\"#ffffff\" stroke=\"#33404a\" stroke-width=\"1.8\"/><rect x=\"24\" y=\"16\" width=\"4\" height=\"5\" rx=\"1\" fill=\"#ffffff\" stroke=\"#33404a\" stroke-width=\"1.8\"/></g></g><g class=\"cl-region\" data-region=\"plume\"><g transform=\"translate(242,12) scale(2.6)\"><path class=\"cf\" d=\"M20 4 C31 12 31 28 20 37 C9 28 9 12 20 4 Z\" fill=\"#ffffff\" stroke=\"#33404a\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><path d=\"M20 6 L20 37\" stroke=\"#33404a\" stroke-width=\"1.8\"/><path d=\"M20 14 L13 18 M20 14 L27 18 M20 22 L13 26 M20 22 L27 26\" stroke=\"#33404a\" stroke-width=\"1.5\" fill=\"none\"/></g></g></svg>",
        "colors": [
         "jaune",
         "gris",
         "bleu",
         "rouge",
         "vert",
         "violet"
        ],
        "regions": [
         {
          "key": "ble",
          "label": "le blé",
          "answer": "jaune"
         },
         {
          "key": "cle",
          "label": "la clé",
          "answer": "gris"
         },
         {
          "key": "plume",
          "label": "la plume",
          "answer": "bleu"
         }
        ],
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x7-b10"
       }
      ]
     },
     {
      "code": "G",
      "title": "Les graphèmes et les syllabes",
      "points": 2,
      "blocks": [
       {
        "t": "cloze",
        "prompt": "",
        "bank": [
         "fl",
         "tr",
         "bl"
        ],
        "items": [
         {
          "before": "une ",
          "after": "ûte",
          "answer": "fl",
          "img": "img/bank/bank-flute.jpg"
         },
         {
          "before": "un ",
          "after": "icot",
          "answer": "tr",
          "img": "img/bank/w2-06.jpg"
         }
        ],
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x7-b12",
        "say": "Choisis les lettres qui manquent."
       },
       {
        "t": "cloze",
        "prompt": "",
        "bank": [
         "pr",
         "dr",
         "tr"
        ],
        "items": [
         {
          "before": "une ",
          "after": "une",
          "answer": "pr",
          "img": "img/bank/w2-09.jpg"
         },
         {
          "before": "le ",
          "after": "apeau",
          "answer": "dr",
          "img": "img/bank/w2-08.jpg"
         }
        ],
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x7-b14",
        "say": "Choisis les lettres qui manquent."
       },
       {
        "t": "cloze",
        "prompt": "",
        "bank": [
         "ei",
         "ai",
         "é"
        ],
        "items": [
         {
          "before": "la n",
          "after": "ge",
          "answer": "ei",
          "img": "img/bank/w4-08.jpg"
         },
         {
          "before": "la l",
          "after": "ne",
          "answer": "ai",
          "img": "img/bank/w4-07.jpg"
         }
        ],
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x7-b16",
        "say": "Choisis les lettres qui manquent."
       },
       {
        "t": "order",
        "mode": "slots",
        "items": [
         "dra",
         "peau"
        ],
        "alts": [
         [
          "dra",
          "peau"
         ]
        ],
        "img": "img/bank/w2-08.jpg",
        "syll": 1,
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x7-b18"
       }
      ]
     },
     {
      "code": "P",
      "title": "La phrase et les mots",
      "points": 2,
      "blocks": [
       {
        "t": "select",
        "prompt": "C’est ___ bonnet.",
        "options": [
         "un",
         "une"
        ],
        "answer": "un",
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x7-b20"
       },
       {
        "t": "select",
        "prompt": "Manar est dans la classe. ___ écoute le maître.",
        "options": [
         "Il",
         "Elle"
        ],
        "answer": "Elle",
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x7-b22",
        "img": "img/bank/w4-02.jpg"
       },
       {
        "t": "select",
        "prompt": "Les enfants jouent dans la ___.",
        "options": [
         "cour",
         "classe",
         "cantine"
        ],
        "answer": "cour",
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x7-b24",
        "img": "img/bank/bank-cour.jpg"
       },
       {
        "t": "select",
        "prompt": "Elle ___ un drapeau.",
        "options": [
         "dessine",
         "dessinent",
         "dessinez"
        ],
        "answer": "dessine",
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x7-b26"
       },
       {
        "t": "order",
        "mode": "slots",
        "items": [
         "Karima",
         "va",
         "à",
         "l’école",
         "en",
         "bus."
        ],
        "alts": [
         [
          "Karima",
          "va",
          "à",
          "l’école",
          "en",
          "bus."
         ]
        ],
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x7-b28"
       },
       {
        "t": "choice",
        "img": "img/bank/bank-couloir.jpg",
        "options": [
         "C’est le couloir.",
         "C’est la cour.",
         "C’est la cantine."
        ],
        "answer": "C’est le couloir.",
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x7-b30"
       }
      ]
     },
     {
      "code": "L",
      "title": "Outils de langue",
      "points": 3,
      "blocks": [
       {
        "t": "select",
        "prompt": "Le chat mange. ___ aime le lait.",
        "options": [
         "Il",
         "Elle"
        ],
        "answer": "Il",
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x7-b32"
       },
       {
        "t": "select",
        "prompt": "___ plante est verte.",
        "options": [
         "Un",
         "Une"
        ],
        "answer": "Une",
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x7-b34"
       },
       {
        "t": "fill",
        "prompt": "Je ___ dans la cour.\nTu ___ dans la cour.\nNous ___ dans la cour.\nVous ___ dans la cour.",
        "bank": [
         "crie",
         "cries",
         "crions",
         "criez"
        ],
        "answers": [
         "crie",
         "cries",
         "crions",
         "criez"
        ],
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x7-b36",
        "say": "Conjugue le verbe « crier » au présent."
       },
       {
        "t": "order",
        "mode": "slots",
        "items": [
         "Elle",
         "colorie",
         "une",
         "fleur."
        ],
        "alts": [
         [
          "Elle",
          "colorie",
          "une",
          "fleur."
         ]
        ],
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x7-b38"
       },
       {
        "t": "fill",
        "prompt": "Il ___ écouter le maître.\nIls ___ écouter le maître.",
        "bank": [
         "doit",
         "doivent"
        ],
        "answers": [
         "doit",
         "doivent"
        ],
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x7-b40"
       },
       {
        "t": "fill",
        "prompt": "Il ___ l’école.\nIls ___ l’école.\nNous ___ l’école.\nVous ___ l’école.",
        "bank": [
         "aime",
         "aiment",
         "aimons",
         "aimez"
        ],
        "answers": [
         "aime",
         "aiment",
         "aimons",
         "aimez"
        ],
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x7-b44",
        "say": "Conjugue le verbe « aimer » au présent."
       },
       {
        "t": "fill",
        "prompt": "Tu ___ le maître.\nVous ___ le maître.",
        "bank": [
         "écoutes",
         "écoutez"
        ],
        "answers": [
         "écoutes",
         "écoutez"
        ],
        "points": 1,
        "dir": "ltr",
        "id": "fr2-x7-b46"
       }
      ]
     }
    ]
   },
   {
    "id": "fr2-x8",
    "num": 8,
    "title": "Modèle 8",
    "subtitle": "Examen complet · Période 2 · 14 questions",
    "group": "Période 2 · Examens complets",
    "sections": [
     {
      "code": "V",
      "title": "Activités de vocabulaire",
      "points": 4,
      "blocks": [
       {
        "t": "tapart",
        "prompt": "« la cour »",
        "dir": "ltr",
        "pics": [
         "<img src=\"img/bank/bank-cour.jpg\" style=\"width:100%;display:block;border-radius:10px\">",
         "<img src=\"img/bank/bank-couloir.jpg\" style=\"width:100%;display:block;border-radius:10px\">",
         "<img src=\"img/bank/bank-cantine.jpg\" style=\"width:100%;display:block;border-radius:10px\">",
         "<img src=\"img/bank/bank-classe.jpg\" style=\"width:100%;display:block;border-radius:10px\">"
        ],
        "labels": [
         "la cour",
         "le couloir",
         "la cantine",
         "la classe"
        ],
        "answer": 0,
        "points": 1,
        "id": "fr2-x8-V-1",
        "say": "Touche l’image du mot « la cour »."
       },
       {
        "t": "tapart",
        "prompt": "« la clé »",
        "dir": "ltr",
        "pics": [
         "<img src=\"img/bank/bank-plume.jpg\" style=\"width:100%;display:block;border-radius:10px\">",
         "<img src=\"img/bank/bank-cle.jpg\" style=\"width:100%;display:block;border-radius:10px\">",
         "<img src=\"img/bank/bank-glace.jpg\" style=\"width:100%;display:block;border-radius:10px\">",
         "<img src=\"img/bank/bank-plante.jpg\" style=\"width:100%;display:block;border-radius:10px\">"
        ],
        "labels": [
         "la plume",
         "la clé",
         "la glace",
         "la plante"
        ],
        "answer": 1,
        "points": 1,
        "id": "fr2-x8-V-2",
        "say": "Touche l’image du mot « la clé »."
       },
       {
        "t": "tapart",
        "prompt": "« la cantine »",
        "dir": "ltr",
        "pics": [
         "<img src=\"img/bank/bank-classe.jpg\" style=\"width:100%;display:block;border-radius:10px\">",
         "<img src=\"img/bank/bank-couloir.jpg\" style=\"width:100%;display:block;border-radius:10px\">",
         "<img src=\"img/bank/bank-cantine.jpg\" style=\"width:100%;display:block;border-radius:10px\">",
         "<img src=\"img/bank/bank-cour.jpg\" style=\"width:100%;display:block;border-radius:10px\">"
        ],
        "labels": [
         "la classe",
         "le couloir",
         "la cantine",
         "la cour"
        ],
        "answer": 2,
        "points": 1,
        "id": "fr2-x8-V-3",
        "say": "Touche l’image du mot « la cantine »."
       },
       {
        "t": "cloze",
        "prompt": "",
        "dir": "ltr",
        "bank": [
         "pl",
         "cl",
         "gl",
         "bl"
        ],
        "points": 1,
        "id": "fr2-x8-V-4",
        "items": [
         {
          "before": "une ",
          "after": "ante",
          "answer": "pl",
          "img": "img/bank/bank-plante.jpg"
         },
         {
          "before": "une ",
          "after": "oche",
          "answer": "cl",
          "img": "img/bank/bank-cloche.jpg"
         },
         {
          "before": "le ",
          "after": "é",
          "answer": "bl",
          "img": "img/bank/bank-ble.jpg"
         },
         {
          "before": "une ",
          "after": "ace",
          "answer": "gl",
          "img": "img/bank/bank-glace.jpg"
         }
        ],
        "say": "Choisis les lettres qui manquent."
       },
       {
        "t": "cloze",
        "prompt": "",
        "dir": "ltr",
        "bank": [
         "fl",
         "pl"
        ],
        "points": 1,
        "id": "fr2-x8-V-5",
        "items": [
         {
          "before": "une ",
          "after": "ûte",
          "answer": "fl",
          "img": "img/bank/bank-flute.jpg"
         },
         {
          "before": "la ",
          "after": "age",
          "answer": "pl",
          "img": "img/bank/bank-plage.jpg"
         },
         {
          "before": "une ",
          "after": "ume",
          "answer": "pl",
          "img": "img/bank/bank-plume.jpg"
         }
        ],
        "say": "Choisis les lettres qui manquent."
       }
      ]
     },
     {
      "code": "G",
      "title": "Il ou elle · le lieu de l’école",
      "points": 2,
      "blocks": [
       {
        "t": "select",
        "prompt": "___ est dans la classe.",
        "dir": "ltr",
        "options": [
         "Il",
         "Elle"
        ],
        "answer": "Elle",
        "img": "img/bank/bank-classe.jpg",
        "points": 1,
        "id": "fr2-x8-G-1"
       },
       {
        "t": "select",
        "prompt": "___ est dans la cour.",
        "dir": "ltr",
        "options": [
         "Il",
         "Elle"
        ],
        "answer": "Il",
        "img": "img/bank/bank-cour.jpg",
        "points": 1,
        "id": "fr2-x8-G-2"
       },
       {
        "t": "select",
        "prompt": "___ est dans le couloir.",
        "dir": "ltr",
        "options": [
         "Il",
         "Elle"
        ],
        "answer": "Elle",
        "img": "img/bank/bank-couloir.jpg",
        "points": 1,
        "id": "fr2-x8-G-3"
       }
      ]
     },
     {
      "code": "P",
      "title": "La phrase et les mots",
      "points": 2,
      "blocks": [
       {
        "t": "order",
        "mode": "slots",
        "dir": "ltr",
        "items": [
         "Elle",
         "est",
         "dans",
         "la",
         "classe"
        ],
        "alts": [
         [
          "Elle",
          "est",
          "dans",
          "la",
          "classe"
         ]
        ],
        "points": 1,
        "id": "fr2-x8-P-1",
        "say": "Remets les mots dans l’ordre."
       },
       {
        "t": "order",
        "mode": "slots",
        "dir": "ltr",
        "items": [
         "Il",
         "est",
         "sur",
         "la",
         "table"
        ],
        "alts": [
         [
          "Il",
          "est",
          "sur",
          "la",
          "table"
         ]
        ],
        "points": 1,
        "id": "fr2-x8-P-2",
        "say": "Remets les mots dans l’ordre."
       },
       {
        "t": "order",
        "mode": "slots",
        "dir": "ltr",
        "items": [
         "Elle",
         "est",
         "dans",
         "le",
         "couloir"
        ],
        "alts": [
         [
          "Elle",
          "est",
          "dans",
          "le",
          "couloir"
         ]
        ],
        "points": 1,
        "id": "fr2-x8-P-3",
        "say": "Remets les mots dans l’ordre."
       }
      ]
     },
     {
      "code": "L",
      "title": "Outils de langue",
      "points": 2,
      "blocks": [
       {
        "t": "choice",
        "img": "img/bank/bank-classe.jpg",
        "dir": "ltr",
        "points": 1,
        "id": "fr2-x8-L-1",
        "options": [
         "Les élèves sont dans la classe.",
         "Les élèves sont dans la cour.",
         "Les élèves sont dans le couloir."
        ],
        "answer": "Les élèves sont dans la classe.",
        "say": "Coche la phrase qui correspond à l’image."
       },
       {
        "t": "choice",
        "img": "img/bank/bank-cantine.jpg",
        "dir": "ltr",
        "points": 1,
        "id": "fr2-x8-L-2",
        "options": [
         "Les enfants mangent à la cantine.",
         "Les enfants jouent dans la cour.",
         "Les enfants lisent dans la classe."
        ],
        "answer": "Les enfants mangent à la cantine.",
        "say": "Coche la phrase qui correspond à l’image."
       },
       {
        "t": "cloze",
        "prompt": "Complète chaque phrase avec le mot qui convient.",
        "dir": "ltr",
        "bank": [
         "la cour",
         "la clé",
         "le blé",
         "la cloche"
        ],
        "points": 1,
        "id": "fr2-x8-L-3",
        "items": [
         {
          "before": "Les enfants jouent dans ",
          "after": ".",
          "answer": "la cour"
         },
         {
          "before": "J’ouvre la porte avec ",
          "after": ".",
          "answer": "la clé"
         },
         {
          "before": "Le fermier récolte ",
          "after": ".",
          "answer": "le blé"
         },
         {
          "before": "J’entends ",
          "after": " de l’école.",
          "answer": "la cloche"
         }
        ]
       }
      ]
     }
    ]
   }
  ]
 }
});