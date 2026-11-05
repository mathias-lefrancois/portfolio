import type { SiteContent } from "@/shared/data/types";

// All site text and facts, both languages side by side.

export const siteContent: SiteContent = {
  ui: {
    present: {
      fr: "aujourd'hui",
      en: "Present",
    },
    languages: { fr: "Langues", en: "Languages" },
    native: { fr: "Langue maternelle", en: "Native" },
    home: { fr: "retour aux portes", en: "back to the doors" },
    seeDetails: { fr: "Voir les détails", en: "See details" },
    allDetails: {
      fr: "Tout le détail technique",
      en: "Full technical details",
    },
    videoDemo: { fr: "Démo en vidéo", en: "Video demo" },
    copyAddress: { fr: "Copier l'adresse", en: "Copy address" },
    addressCopied: { fr: "Adresse copiée", en: "Address copied" },
    language: { fr: "Langue", en: "Language" },
    doorSwitch: { fr: "Changer de porte", en: "Switch door" },
    contents: { fr: "Sommaire", en: "Contents" },
    skipIntro: { fr: "Passer l'intro", en: "Skip intro" },
    demo: { fr: "Démo", en: "Demo" },
    comingSoon: { fr: "Démo prochainement...", en: "Coming soon..." },
    close: { fr: "Fermer", en: "Close" },
    github: "GitHub",
    notFound: {
      title: {
        fr: "Cette page n'existe pas.",
        en: "This page does not exist.",
      },
      back: { fr: "Retour aux portes", en: "Back to the doors" },
    },
    gate: {
      prompt: {
        fr: "Avant de commencer, qui êtes-vous ? Poussez la porte qui vous ressemble.",
        en: "Before we start, who are you? Push the door that fits you.",
      },
    },
    cv: {
      button: "CV",
      byLang: {
        fr: { fr: "CV en français", en: "CV in French" },
        en: { fr: "CV en anglais", en: "CV in English" },
      },
    },
  },
  profile: {
    name: "Mathias Lefrançois",
  },
  meta: {
    siteUrl: "https://mathiaslefrancois.fr",
    title: "Mathias Lefrançois · Portfolio",
    description:
      "Portfolio de Mathias Lefrançois, étudiant en BUT Informatique à Bordeaux : Draft-SQL et autres projets, parcours et compétences.",
    jobTitle: "Étudiant en BUT Informatique",
    noScript:
      "Les portes ont besoin de JavaScript. En attendant, l'essentiel :",
  },
  doors: [
    {
      id: "recruiter",
      name: { fr: "Recruteur", en: "Recruiter" },
      label: { fr: "Recruteur", en: "Recruiter" },
      sub: {
        fr: "L'essentiel en un coup d'œil",
        en: "The essentials at a glance",
      },
      lede: {
        fr: "Étudiant en 2e année de BUT Informatique à l'IUT de Bordeaux, en classe internationale. Je cherche une alternance pour ma 3e année.",
        en: "Second-year student on the BUT in Computer Science at the Bordeaux IUT, in the international class. I am looking for a work-study programme for my third year.",
      },
      facts: [
        {
          fr: "Parcours réalisation d'applications",
          en: "Application Development pathway",
        },
        {
          fr: "Bassin d'Arcachon, mobile sur Bordeaux",
          en: "Bassin d'Arcachon, mobile in Bordeaux",
        },
        { fr: "Anglais B2", en: "English B2" },
      ],
      depth: "summary",
      sections: ["projects", "education", "skills", "contact"],
    },
    {
      id: "dev",
      name: { fr: "Développeur", en: "Developer" },
      label: { fr: "Développeur", en: "Developer" },
      sub: {
        fr: "Les choix techniques, en détail",
        en: "Technical choices, in detail",
      },
      lede: {
        fr: "Étudiant en BUT Informatique à Bordeaux. Quatre projets, de PostgreSQL à JavaFX : ce que j'ai construit, comment, et ce que je referais autrement.",
        en: "Student on the BUT in Computer Science in Bordeaux. Four projects, from PostgreSQL to JavaFX: what I've built, how I did it, and what I'd do differently.",
      },
      depth: "details",
      sections: ["projects", "skills", "education", "contact"],
    },
    {
      id: "curious",
      name: { fr: "Curieux", en: "Curious" },
      label: { fr: "Personne curieuse", en: "Curious person" },
      sub: {
        fr: "L'histoire derrière le code",
        en: "The story behind the code",
      },
      lede: {
        fr: "Étudiant en BUT Informatique à Bordeaux, venu du Bassin d'Arcachon. D'où je viens, ce que je construis, et où j'aimerais aller.",
        en: "Student on the BUT in Computer Science in Bordeaux, originally from the Bassin d'Arcachon. Where I'm from, what I'm building, and where I'd like to go.",
      },
      depth: "base",
      sections: [
        "story",
        "storyEducation",
        "storyProjects",
        "skills",
        "contact",
      ],
    },
  ],

  projects: [
    {
      id: "draft-sql",
      type: "perso",
      name: { fr: "Draft-SQL", en: "Draft-SQL" },
      context: {
        fr: "Concepteur de schémas de bases de données visuels en ligne.",
        en: "Web-based visual database schema designer.",
      },
      summary: {
        fr: "Glissez-déposez des tables sur un canevas, définissez des colonnes et des contraintes, tracez des relations de clés étrangères et exportez du code DDL PostgreSQL prêt à l'emploi. Pas de serveur, pas de compte, pas d'inscription : tout est stocké dans le localStorage de votre navigateur. Ouvrez la page, créez un schéma, copiez le code SQL, collez-le dans psql.",
        en: "Drag tables onto a canvas, define columns and constraints, draw foreign-key relationships, and export ready-to-run PostgreSQL DDL. No backend, no account, no signup: everything lives in your browser's localStorage. Open the page, build a schema, copy the SQL, paste into psql.",
      },
      story: {
        fr: "Ce fut pendant une période un peu creuse dans ma vie où, lors d'un cours de bases de données où l'on parlait d'un logiciel permettant de modéliser une base, que j'ai appris que cette application n'était pas disponible sur mon Mac. J'ai alors eu l'idée de créer ma propre application de modélisation de bases de données. C'est là que je me suis rappelé des cours d'initiation que m'avait donnés un ami à moi dans un langage web moderne, j'ai alors décidé de mieux me former à travers des vidéos et autres compléments pour ensuite créer mon application. Non sans difficulté, ni que le résultat soit parfait, mais je n'y toucherai plus, il fait partie de mon parcours désormais.",
        en: "It was during a bit of a quiet spell in my life when, during a database course where we were discussing a piece of software for modelling databases, I learnt that this app wasn't available on my Mac. I then had the idea of creating my own database modelling application. That's when I remembered the introductory lessons a friend of mine had given me in a modern web language, so I decided to learn more through videos and other resources before going on to create my app. It wasn't without its difficulties, nor is the result perfect, but I won't be touching it again as it's now part of my journey.",
      },
      details: [
        {
          title: {
            fr: "Ce que fait l'outil",
            en: "What the tool does",
          },
          items: [
            {
              fr: "Canvas React Flow avec minimap",
              en: "React Flow canvas with a minimap",
            },
            {
              fr: "Tables et colonnes avec sept types SQL (dont VARCHAR avec sa longueur), contraintes PRIMARY KEY, NOT NULL et UNIQUE, clés primaires composites",
              en: "Tables and columns with seven SQL types (VARCHAR with its length), PRIMARY KEY, NOT NULL and UNIQUE constraints, composite primary keys",
            },
            {
              fr: "Clés étrangères tracées en glissant d'une colonne à l'autre, avec ON DELETE et cardinalité",
              en: "Foreign keys drawn by dragging from one column to another, with ON DELETE actions and cardinality",
            },
            {
              fr: "Export SQL : aperçu, copie ou fichier .sql, avec CREATE SCHEMA",
              en: "SQL export: preview, copy or .sql file, including CREATE SCHEMA",
            },
            {
              fr: "Raccourcis clavier et thème clair ou sombre",
              en: "Keyboard shortcuts and a light or dark theme",
            },
          ],
        },
        {
          title: {
            fr: "Comment c'est construit",
            en: "How it's built",
          },
          items: [
            {
              fr: "Tous les identifiants sont échappés avant d'entrer dans le SQL : un nom de table ne peut pas injecter de code",
              en: "Every identifier is escaped before it reaches the SQL, so a table name cannot inject code",
              // Lines start at column 0: a template literal keeps every space.
              code: {
                lang: "ts",
                source: `function quoteIdent(name: string): string {
  return \`"\${name.replace(/"/g, '""')}"\`;
}`,
                file: "lib/sql.ts",
                startLine: 8,
              },
            },
            {
              fr: "La génération SQL et la validation vivent dans leurs propres fichiers, séparées de l'interface",
              en: "SQL generation and validation live in their own files, apart from the UI",
            },
            {
              fr: "L'export reste bloqué tant qu'un nom est vide ou en double",
              en: "Export stays blocked while a name is empty or duplicated",
            },
            {
              fr: "La sauvegarde locale se recharge en deux temps pour ne pas être écrasée au premier rendu",
              en: "The local save is restored in two steps so the first render cannot overwrite it",
            },
            {
              fr: "Les types SQL sont une union TypeScript, pas une simple chaîne",
              en: "SQL types are a TypeScript union, not a plain string",
              code: {
                lang: "ts",
                source: `export const SQL_TYPES = [
  "CHAR",
  "VARCHAR",
  "INTEGER",
  "BOOLEAN",
  "TIMESTAMP",
  "UUID",
  "NUMERIC",
] as const;

export type SqlType = (typeof SQL_TYPES)[number];`,
                file: "lib/schema.ts",
                startLine: 3,
              },
            },
          ],
        },
        {
          title: {
            fr: "Ce que je referais autrement",
            en: "What I'd do differently",
          },
          kind: "regret",
          items: [
            {
              fr: "La sauvegarde est uniquement locale : le schéma reste prisonnier d'un navigateur, alors qu'un export et un import de fichier auraient dû venir en premier",
              en: "Saving is local only: the schema stays trapped in one browser, when file export and import should have come first",
              code: {
                lang: "ts",
                source: `export function saveSchema(schema: StoredSchema): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(schema));
  } catch {
    // Quota exceeded or storage disabled — silently ignore. We could surface
    // a toast later but it's not worth crashing the app over.
  }
}`,
                file: "lib/storage.ts",
                startLine: 28,
              },
            },
            {
              fr: "Aucun test",
              en: "No tests",
            },
            {
              fr: "Pas d'annuler ni de rétablir",
              en: "No undo or redo",
            },
            {
              fr: "Ctrl+A ne sélectionne rien sur le canvas",
              en: "Ctrl+A selects nothing on the canvas",
            },
            {
              fr: "Ni index ni valeurs par défaut sur les colonnes",
              en: "No indexes and no column default values",
            },
          ],
        },
      ],
      image: {
        src: "/projects/draft-sql.jpg",
        alt: {
          fr: "Un schéma dans Draft-SQL : les tables emprunt, velo, station et abonne, reliées par leurs clés étrangères",
          en: "A schema in Draft-SQL: the emprunt, velo, station and abonne tables, linked by their foreign keys",
        },
        caption: {
          fr: "Draft-SQL en ligne, avec un schéma d'exemple",
          en: "Draft-SQL online, with a sample schema",
        },
      },
      stack: [
        "Next.js 16",
        "TypeScript",
        "Tailwind CSS",
        "React Flow",
        "shadcn/ui",
      ],
      demo: { kind: "link", url: "https://draft-sql.mathiaslefrancois.fr/" },
      repoUrl: "https://github.com/mathias-lefrancois/draft-sql",
      startDate: "2026-04",
      endDate: "2026-05",
      ongoing: false,
    },
    {
      id: "labyrinthe",
      type: "uni",
      name: { fr: "Labyrinthe", en: "Maze" },
      context: {
        fr: "Projet de reprise en BUT 2 : jeu de labyrinthe avec monstres.",
        en: "BUT 2 refresher project: a game featuring a maze with monsters.",
      },
      summary: {
        fr: "Un jeu de labyrinthe sur plusieurs étages, écrit en Java avec JavaFX : le héros doit rejoindre la sortie sans croiser l'un des 15 monstres. Projet de reprise en programmation objet.",
        en: "A multi-floor maze game written in Java with JavaFX: the hero has to reach the exit without running into any of the 15 monsters. A refresher project in object-oriented programming.",
      },
      story: {
        fr: "Dès mon arrivée au BUT, sans vraiment avoir de pratique dans le langage utilisé dans ce projet, je me suis retrouvé à faire un jeu qui présente un labyrinthe ainsi qu'un personnage que l'on peut déplacer avec des monstres. Réaliser tout un jeu dès la rentrée fut une petite surprise pour ma part, mais j'ai su m'adapter en conséquence pour réaliser ce projet.",
        en: "As soon as I arrived at the BUT, without really having any experience of the language used in this project, I found myself making a game featuring a maze and a character that you can move around, along with some monsters. Having to create a whole game right at the start of the academic year came as a bit of a surprise to me, but I was able to adapt accordingly to complete this project.",
      },
      details: [
        {
          title: {
            fr: "Le jeu",
            en: "The game",
          },
          items: [
            {
              fr: "Étages chargés depuis des fichiers texte et dessinés sur un canvas JavaFX",
              en: "Floors loaded from text files and drawn on a JavaFX canvas",
            },
            {
              fr: "Héros déplacé au clavier, avec des sprites animés",
              en: "Keyboard-controlled hero with animated sprites",
            },
            {
              fr: "15 monstres qui se déplacent au hasard de salle en salle",
              en: "15 monsters moving at random from room to room",
            },
            {
              fr: "Éclairage qui suit le héros",
              en: "Lighting that follows the hero",
            },
            {
              fr: "Changement d'étage avec M et D",
              en: "M and D to go up or down a floor",
            },
          ],
        },
        {
          title: {
            fr: "Programmation objet",
            en: "Object-oriented design",
          },
          items: [
            {
              fr: "Polymorphisme sur les personnages : le héros et les monstres partagent la même base, chacun avec son propre déplacement",
              en: "Polymorphism on characters: the hero and the monsters share the same base, each with its own movement",
              code: {
                lang: "java",
                source: `@Override
public ISalle faitSonChoix(Collection<ISalle> sallesAccessibles) {
    ArrayList<ISalle> possibles = new ArrayList<>(sallesAccessibles);
    possibles.removeIf(s -> s.getType() == ESalle.S);
    if (possibles.isEmpty()) {
        return getPosition();
    }
    return possibles.get(random.nextInt(possibles.size()));
}`,
                file: "src/main/java/personnages/Monstre.java",
                startLine: 35,
              },
            },
            {
              fr: "Les étages sont décrits dans des fichiers texte plutôt qu'écrits dans le code",
              en: "Floors are described in text files instead of being hard-coded",
            },
            {
              fr: "Build avec Maven",
              en: "Built with Maven",
            },
          ],
        },
        {
          title: {
            fr: "Ce qui reste à faire",
            en: "What's left to do",
          },
          kind: "todo",
          items: [
            {
              fr: "Le cinquième objectif, les plus courts chemins avec JGraphT, n'est pas fait",
              en: "The fifth objective, shortest paths with JGraphT, is not done",
            },
          ],
        },
      ],
      image: {
        src: "/projects/labyrinthe.jpg",
        alt: {
          fr: "Un étage du labyrinthe vu de dessus : le héros au centre, la zone éclairée autour de lui, et deux monstres dans les couloirs",
          en: "A maze floor seen from above: the hero in the middle, the lit area around him, and two monsters in the corridors",
        },
        caption: {
          fr: "L'étage 1, redessiné depuis le fichier et les sprites du jeu",
          en: "Floor 1, redrawn from the game's level file and sprites",
        },
      },
      stack: ["Java 11", "JavaFX 17", "Maven"],
      repoUrl: "https://github.com/mathias-lefrancois/labyrinthe",
      startDate: "2026-09",
      ongoing: false,
    },
    {
      id: "l1web",
      type: "uni",
      name: { fr: "Galerie d'images", en: "Image gallery" },
      context: {
        fr: "Projet en Programmation Web (L1) : présentation d'une galerie d'images.",
        en: "Web Programming Project (Year 1): presentation of an image gallery.",
      },
      summary: {
        fr: "Une application web complète écrite sans framework : un serveur Node.js qui gère lui-même ses routes, une base PostgreSQL et une interface en HTML, CSS et JavaScript. On y crée un compte pour commenter et liker les images.",
        en: "A full web application written without a framework: a Node.js server that handles its own routing, a PostgreSQL database and an HTML, CSS and JavaScript front end. Visitors create an account to comment on and like images.",
      },
      story: {
        fr: "Ce projet et les cours qui m'ont été donnés m'ont remotivé à travailler dans ce domaine. On a travaillé autour d'un langage dit « natif » concentré sur le web (on utilise plus généralement des technologies qui s'utilisent comme des surcouches pour simplifier le développement). Ce projet présente une galerie d'images, où l'on peut se connecter, créer un compte, liker les images, zoomer, passer d'une image à une autre. J'ai appris beaucoup de choses à travers ce projet qui me serviront plus tard, j'en suis convaincu.",
        en: "This project and the lessons I was taught gave me a new sense of motivation for working in this field. We worked with a so-called 'native' language designed specifically for the web (more commonly, we use technologies that act as overlays to simplify development). This project features an image gallery where users can log in, create an account, like images, zoom in or out, switch from one image to another. I've learnt a lot of things through this project, and I'm convinced that this will be very useful to me in the future.",
      },
      details: [
        {
          title: {
            fr: "Ce qu'on peut y faire",
            en: "What you can do",
          },
          items: [
            {
              fr: "Galerie générée depuis la base, en grille responsive",
              en: "Gallery generated from the database, in a responsive grid",
            },
            {
              fr: "Commentaires sous chaque image",
              en: "Comments under each image",
            },
            {
              fr: "Inscription et connexion, sessions gardées par cookie",
              en: "Sign-up and login, with sessions kept in a cookie",
            },
            {
              fr: "Likes et section « Mes likes » sur l'accueil",
              en: "Likes and a “My likes” section on the home page",
            },
            {
              fr: "Zoom au clic sur l'image",
              en: "Click to zoom on an image",
            },
            {
              fr: "Passer d'une image à une autre",
              en: "Switching from one image to another",
            },
          ],
        },
        {
          title: {
            fr: "Un serveur sans framework",
            en: "A server without a framework",
          },
          items: [
            {
              fr: "Le serveur utilise le module http natif de Node, sans Express : le routage est écrit à la main",
              en: "The server uses Node's built-in http module, without Express, so routing is written by hand",
            },
            {
              fr: "Accès à PostgreSQL avec le driver pg, base créée par un script SQL",
              en: "PostgreSQL access through the pg driver, with the database created by a SQL script",
            },
            {
              fr: "Mots de passe hachés avec un sel aléatoire",
              en: "Passwords hashed with a random salt",
            },
          ],
        },
        {
          title: {
            fr: "Une erreur de sécurité",
            en: "A security mistake",
          },
          kind: "regret",
          items: [
            {
              fr: "Les mots de passe sont hachés en SHA-256 : une fonction rapide, faite pour vérifier des données, pas pour stocker des mots de passe",
              en: "Passwords are hashed with SHA-256, a fast function meant for checking data, not for storing passwords",
            },
            {
              fr: "Il aurait fallu une fonction lente prévue pour ça, comme bcrypt ou Argon2, ce que le cours ne prévoyait pas.",
              en: "It should have used a deliberately slow function built for that, such as bcrypt or Argon2, which the course didn't cover.",
            },
            {
              fr: "Le nom d'utilisateur est inséré tel quel dans les requêtes SQL d'inscription et de connexion, ce qui permet une injection SQL",
              en: "The username is inserted as-is into the sign-up and login SQL queries, which allows SQL injection",
            },
            {
              fr: "C'est le code fourni par le cours, laissé tel quel ; les autres requêtes passent par des paramètres, et c'est aussi pour ça que le projet n'est montré qu'en vidéo",
              en: "That code came from the course and was left unchanged; the other queries use parameters, and it's also why the project is only shown on video",
            },
          ],
        },
      ],
      image: {
        src: "/projects/galerie.jpg",
        alt: {
          fr: "La galerie : une grille de photos avec un lien « like » sous chacune, et le message « Les likes sont réservés aux comptes connectés »",
          en: "The gallery: a grid of photos with a like link under each, and a message saying likes are reserved for logged-in accounts",
        },
        caption: {
          fr: "Vidéo de démonstration",
          en: "Still from the demo video",
        },
      },
      stack: ["Node.js", "PostgreSQL", "JavaScript", "HTML/CSS"],
      demo: {
        kind: "video",
        src: { fr: "/video/galerie-fr.mp4", en: "/video/galerie-en.mp4" },
        poster: { fr: "/video/galerie-fr.jpg", en: "/video/galerie-en.jpg" },
      },
      repoUrl: "https://github.com/mathias-lefrancois/L1_Web",
      startDate: "2026-02",
      endDate: "2026-05",
      ongoing: false,
    },
    {
      id: "l1bdd",
      type: "uni",
      name: { fr: "VCub", en: "VCub" },
      context: {
        fr: "Projet en BDD (L1) : modélisation d'une base de données pour les vélos TBM.",
        en: "Database project (Year 1): modelling a database for TBM bicycles.",
      },
      summary: {
        fr: "Le back-office du vélo en libre-service de Bordeaux Métropole : une base PostgreSQL de six tables et un menu Python en terminal pour gérer les stations, les vélos et les abonnements.",
        en: "A back-office for Bordeaux Métropole's bike-sharing service: a six-table PostgreSQL database and a terminal Python menu to manage stations, bikes and subscriptions.",
      },
      story: {
        fr: "Projet réalisé lors de mon cours de bases de données. J'ai dû réaliser une modélisation d'une base pour les vélos TBM et leur fonctionnement, avec les stations, les statuts des vélos, les abonnements etc. Tout ça à l'aide de questions posées dans un terminal.",
        en: "A project for my database course. I had to design a database model for TBM bikes and how they work, including the stations, the bikes' statuses, subscriptions and so on. All of this was done using queries run in a terminal.",
      },
      details: [
        {
          title: {
            fr: "Ce que gère l'application",
            en: "What the app manages",
          },
          items: [
            {
              fr: "Six tables : stations, plots, vélos, abonnements, abonnés et emprunts",
              en: "Six tables: stations, docks, bikes, subscriptions, subscribers and rentals",
            },
            {
              fr: "Un menu Python en terminal, pour les stations et les abonnements",
              en: "A terminal Python menu for stations and subscriptions",
            },
            {
              fr: "Une vue qui compte les abonnés par type d'abonnement",
              en: "A view that counts subscribers per subscription type",
              code: {
                lang: "sql",
                source: `-- LEFT JOIN volontaire : si un abonnement n'a aucun abonne, on l'affiche
-- quand meme avec NbAbonnes = 0. Un INNER JOIN l'aurait fait disparaitre.
CREATE OR REPLACE VIEW V_NbAbonnesParAbonnement AS
SELECT A.libelleAbonnement, COUNT(AB.numAbonne) AS NbAbonnes
FROM Abonnement A
LEFT JOIN Abonne AB ON AB.codeAbonnement = A.codeAbonnement
GROUP BY A.libelleAbonnement;`,
                file: "SQL/script_view.sql",
                startLine: 3,
              },
            },
            {
              fr: "Les emprunts existent en base mais pas dans le menu, comme le demandait le sujet",
              en: "Rentals exist in the database but not in the menu, as the assignment required",
            },
          ],
        },
        {
          title: {
            fr: "Comment c'est construit",
            en: "How it's built",
          },
          items: [
            {
              fr: "Un modèle relationnel et trois scripts SQL : création des tables, insertion des données, création de la vue",
              en: "A relational model and three SQL scripts: table creation, data insertion, view creation",
            },
            {
              fr: "Le menu Python se connecte à PostgreSQL avec psycopg2",
              en: "The Python menu connects to PostgreSQL through psycopg2",
              code: {
                lang: "python",
                source: `with conn.cursor() as cur:
    try:
        cur.execute(
            "INSERT INTO Station VALUES (%s, %s, %s, %s, %s);",
            (num, nom, cap, etat, borne)
        )
        conn.commit()
        print(f"Station [{num}] ajoutee.")
    except psycopg2.Error as e:
        conn.rollback()
        print(f"Erreur : {e}")`,
                file: "python/menu.py",
                startLine: 120,
              },
            },
            {
              fr: "Un script Python lit le fichier Excel du sujet (67 stations) et génère le reste : 1 100 vélos, 1 267 plots, 4 formules d'abonnement, 30 abonnés et 15 emprunts",
              en: "A Python script reads the assignment's Excel file (67 stations) and generates the rest: 1,100 bikes, 1,267 docks, 4 subscription plans, 30 subscribers and 15 rentals",
            },
            {
              fr: "Données aléatoires mais reproductibles, grâce à une graine fixe",
              en: "Random but reproducible data, thanks to a fixed seed",
            },
          ],
        },
      ],
      image: {
        src: "/projects/vcub.jpg",
        alt: {
          fr: "Le menu du back-office VCub dans un terminal : stations, abonnements, requêtes et vue",
          en: "The VCub back-office menu in a terminal: stations, subscriptions, queries and view",
        },
        caption: {
          fr: "La démo en ligne : une session du menu, rejouée dans le navigateur",
          en: "The online demo: a menu session, replayed in the browser",
        },
      },
      stack: ["PostgreSQL", "Python", "psycopg2"],
      demo: { kind: "link", url: "https://vcub.mathiaslefrancois.fr/" },
      repoUrl: "https://github.com/mathias-lefrancois/L1_BDD",
      startDate: "2026-05",
      ongoing: false,
    },
  ],

  education: [
    {
      id: "highschool",
      title: { fr: "Baccalauréat", en: "Baccalaureate" },
      place: "Lycée de la Mer, Gujan-Mestras, France",
      summary: {
        fr: "Baccalauréat général avec Mention Bien\nSpécialités : Mathématiques et NSI, physique-chimie en 1re. Section européenne en anglais",
        en: "French Baccalaureate with High Honours\nSubjects: Mathematics and Computer Science (NSI), with Physics and Chemistry in 11th grade (Year 12). European Section in English",
      },
      story: {
        fr: "C'est au lycée que j'ai choisi la spécialité NSI sans trop savoir à quoi m'attendre, et que je me suis fait des amis et rencontré des gens que je n'oublierai jamais, et que je me suis sans doute confirmé cette passion pour le développement et toutes ses formes qui en découlent. C'est ici que j'ai décidé de continuer dans cette voie.",
        en: "It was in high school that I chose the NSI course without really knowing what to expect, and that's when I made friends and met people I'll never forget, and when I probably confirmed in a way my passion for software development and all its related fields. It was here that I decided to continue along this path.",
      },
      startDate: "2025-07",
      ongoing: false,
    },

    {
      id: "fac",
      title: {
        fr: "Licence Informatique",
        en: "Bachelor's Degree in Computer Science",
      },
      place: "Université de Bordeaux, France",
      summary: {
        fr: "L1 validée (60 ECTS), puis intégration en BUT 2. Parcours international, cours dispensés principalement en anglais ; classé 5e de ma promotion.",
        en: "Completed Year 1 (60 ECTS), then transferred into Year 2 of the BUT programme. International track, taught mostly in English; ranked 5th in my cohort.",
      },
      story: {
        fr: "J'ai choisi de rejoindre la licence informatique en parcours international, car le volume horaires des prépas ne consacrait pas assez de temps pour l'informatique à mon goût, et je me suis également dit que j'aurais du temps pour mes autres projets en parallèle en plus de la L3 à l'étranger. J'ai pu suivre d'autres cours comme la biologie en anglais (je devais choisir une autre UE que ma matière étant en PI), qui m'ont ouvert les yeux sur d'autres domaines très intéressants auxquels je ne me serais pas intéressé de moi-même. Cependant, le 1er semestre fut légèrement ennuyant et bien que le 2e m'ait redonné foi en l'informatique, j'ai pu en conclure que ces méthodes d'enseignement ne me convenaient pas.",
        en: "I chose to enrol on the Computer Science degree with international tracker, because the timetable for the preparatory classes didn't allow enough time for computer science for my liking, and I also thought I'd have time for my other projects alongside my third year abroad. I was able to take other courses such as biology in English (I had to choose a different module as my main subject being in the International Programme), which opened my eyes to other very interesting fields that I wouldn't have taken an interest in on my own. However, the first semester was a bit boring, and although the second semester restored my faith in computer science, I came to the conclusion that these teaching methods did not suit me.",
      },
      details: {
        fr: "Principaux cours suivis : Programmation (Python, C), Bases de données, Programmation Web (Node.js), Mathématiques générales.",
        en: "Primary coursework: Programming (Python, C), Databases, Web Programming (Node.js), General Mathematics.",
      },
      startDate: "2025-09",
      endDate: "2026-06",
      ongoing: false,
    },

    {
      id: "iut",
      title: {
        fr: "Bachelor Universitaire de Technologie (BUT) en Informatique",
        en: "Bachelor Universitaire de Technologie (BUT) in Computer Science",
      },
      place: "IUT de Bordeaux, France",
      summary: {
        fr: "2e année d'un BUT en trois ans (180 ECTS au total). Classe internationale, cours dispensés principalement en anglais. Parcours : Réalisation d'applications.",
        en: "Year 2 of a 3-year French bachelor-level degree (180 ECTS in total). International track, taught mostly in English. Pathway: Application Development.",
      },
      story: {
        fr: "C'est donc suite à la conclusion faite en fin de licence que j'ai postulé pour rejoindre le BUT informatique et, suite à un entretien et des tests, je suis arrivé en septembre 2026. Depuis, j'arrive mieux à me projeter vers l'avenir et ce que je souhaite faire, notamment en vue de mon stage au Japon en début d'année 2027, en lien avec la biologie que j'ai étudiée en licence.",
        en: "Following the decision I made at the end of my first year, I applied to join the Bachelor's degree programme in Computer Science, and after an interview and some tests, I started in September 2026. Since then, I'm able to project myself into the future and figure out what I want to do more easily, particularly with my internship in Japan in early 2027, which ties in with the biology I studied the year before.",
      },
      details: {
        fr: "Principaux cours : Programmation Java, Développement web, Bases de données et SQL, Analyse et conception de logiciels, Qualité et tests, Programmation système (C).",
        en: "Primary coursework: Java Programming, Web Development, Databases and SQL, Software Analysis and Design, Software Quality and Testing, Systems Programming (C).",
      },
      startDate: "2026-09",
      ongoing: true,
    },
  ],

  skills: [
    {
      label: { fr: "Programmation", en: "Programming" },
      items: ["Python", "JavaScript", "SQL", "TypeScript", "Java", "C"],
    },
    {
      label: { fr: "Technologies Web", en: "Web Technologies" },
      items: ["React", "HTML/CSS", "Node.js", "Next.js", "Tailwind CSS"],
    },
    {
      label: { fr: "Outils", en: "Tools" },
      items: ["Git", "VS Code", "LaTeX"],
    },
  ],
  languages: [
    {
      id: "french",
      name: { fr: "Français", en: "French" },
      level: "Native",
    },
    {
      id: "english",
      name: { fr: "Anglais", en: "English" },
      level: "B2",
    },
    {
      id: "spanish",
      name: { fr: "Espagnol", en: "Spanish" },
      level: "A2",
    },
  ],
  contact: {
    githubUrl: "https://github.com/mathias-lefrancois",
    linkedinUrl: "https://www.linkedin.com/in/mathias-lefrancois/",
    email: "contact@mathiaslefrancois.fr",
  },
  sectionTitles: {
    projects: { fr: "Projets", en: "Projects" },
    education: { fr: "Formation", en: "Education" },
    skills: { fr: "Compétences", en: "Skills" },
    contact: { fr: "Contact", en: "Contact" },
    story: { fr: "Mon histoire", en: "My Story" },
    storyEducation: { fr: "Formation", en: "Education" },
    storyProjects: { fr: "Projets", en: "Projects" },
  },
  story: [
    {
      fr: "J'ai grandi sur le bassin d'Arcachon. J'ai commencé à coder au collège à travers des petits projets simples en Python, je m'étais déjà renseigné et je trouvais ça fascinant de pouvoir réaliser autant de choses en codant, même des choses simples. En parallèle, ça faisait déjà des années que j'apprenais l'anglais à travers les jeux vidéo, avant de me rendre compte plus tard que ces apprentissages façonneraient celui que je suis aujourd'hui, même si je ne m'en rendais pas encore compte.",
      en: "I grew up in the Bassin d'Arcachon. I started coding at secondary school, working on small, simple projects in Python; I'd already done some research and found it fascinating that you could achieve so much through coding, even with something as simple as that. At the same time, I'd already been learning English through video games for years, before realising later on that these learning experiences would shape the person I am today, even though I didn't realise it at the time.",
    },
  ],
  legal: {
    title: { fr: "Mentions légales", en: "Legal notice" },
    publisher: {
      fr: "Site personnel, sans activité commerciale, édité par Mathias Lefrançois. Contact :",
      en: "Personal, non-commercial website published by Mathias Lefrançois. Contact:",
    },
    host: {
      fr: "Hébergement : GitHub Pages, par GitHub, Inc., 88 Colin P. Kelly Jr. St., San Francisco, CA 94107, États-Unis.",
      en: "Hosting: GitHub Pages, by GitHub, Inc., 88 Colin P. Kelly Jr. St., San Francisco, CA 94107, United States.",
    },
    analytics: {
      fr: "Mesure d'audience : Umami compte les pages vues, la page d'origine, le navigateur, le système, le type d'appareil et le pays, de façon anonyme et sans cookie. Pour ne pas être compté, activez le réglage « Ne pas me suivre » (Do Not Track) de votre navigateur.",
      en: "Analytics: Umami counts page views, referrers, browser, operating system, device type and country, anonymously and without cookies. To opt out, turn on your browser's Do Not Track setting.",
    },
  },
  cvFiles: {
    fr: "/CV/CV-Lefrancois-Mathias-fr.pdf",
    en: "/CV/CV-Lefrancois-Mathias-en.pdf",
  },
};
