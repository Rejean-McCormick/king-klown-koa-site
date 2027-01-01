window.koaCatalogue = [
  {
    id: "connaitre",
    titre: "Éclaircir une question",
    description: "Rassemblez des pistes, explorez les liens entre les idées et revenez aux documents qui les étayent.",
    capacites: [
      {
        titre: "Cadrer une recherche",
        resultat: "Délimitez le sujet et rassemblez les sources et les pistes à examiner.",
        outils: ["Skope", "EncyK", "SenTient"],
        fc: "FC-01",
      },
      {
        titre: "Comparer les termes et leurs sens",
        resultat: "Retrouvez les rapprochements possibles et les ambiguïtés qui demandent une relecture.",
        outils: ["diK", "Kristalizer"],
        fc: "FC-03",
      },
      {
        titre: "Construire une base de connaissances",
        resultat: "Reliez des notions et des affirmations, puis faites-les évoluer à mesure que les preuves changent.",
        outils: ["Kristal", "Kristal Authoring Kit", "Arketype"],
        fc: "FC-04",
      },
      {
        titre: "Explorer des connaissances",
        resultat: "Passez d’une notion à sa définition, aux idées liées et aux sources que vous pouvez consulter.",
        outils: ["Konstellation", "Konstellation Light", "EncyKlopedia", "Kompiler"],
        fc: "FC-06",
      },
      {
        titre: "Examiner un cas médical fictif",
        resultat: "Klinik explore le suivi des hypothèses et des révisions dans un espace privé. Prototype d’ingénierie en attente de qualification clinique.",
        outils: ["Klinik", "Pathos", "Kristal Pathologie"],
        fc: "FC-20",
      },
    ],
  },
  {
    id: "choisir",
    titre: "Faire avancer une décision",
    description: "Consultez les personnes concernées et retrouvez les contributions, les raisons du choix et les règles qui l’encadrent.",
    capacites: [
      {
        titre: "Consulter, délibérer et décider",
        resultat: "Réunissez les avis, consignez la décision et donnez aux participants un endroit où suivre la suite.",
        outils: ["Konnaxion", "SmartVote", "EkoH"],
        fc: "FC-07",
      },
      {
        titre: "Préparer un espace pour une équipe",
        resultat: "Retrouvez dans un même espace les règles, les rôles et les ressources propres à une situation.",
        outils: ["Konnaxion Worlds", "Orgo Worlds", "Kosmark"],
        fc: "FC-09",
      },
      {
        titre: "Définir qui peut voir ou agir",
        resultat: "Adaptez les droits au rôle, à l’espace et à l’action demandée.",
        outils: ["Konfid", "Contrôles propres à chaque outil"],
        fc: "FC-14",
      },
    ],
  },
  {
    id: "apprendre",
    titre: "Préparer une leçon ou une mission",
    description: "Préparez une activité, essayez-la en classe ou en atelier et suivez les réponses des apprenants.",
    capacites: [
      {
        titre: "Concevoir une activité pédagogique",
        resultat: "Préparez les rôles, les consignes et le matériel, puis relisez le déroulement de la mission.",
        outils: ["Kontexte", "Kompose", "Akor", "Kamel"],
        fc: "FC-10",
      },
      {
        titre: "Donner une leçon et faire un retour",
        resultat: "Ouvrez une séance, remettez un défi et retrouvez la rétroaction. Les établissements ont leurs propres parcours de diffusion.",
        outils: ["Ékole", "Inkuisite", "UCKK", "Moodle"],
        fc: "FC-11",
      },
    ],
  },
  {
    id: "creer",
    titre: "Créer et publier",
    description: "Préparez des textes et des visuels, comparez les variantes et choisissez celles qui sont prêtes à diffuser.",
    capacites: [
      {
        titre: "Exprimer le même contenu dans plusieurs langues",
        resultat: "Préparez des formulations à relire qui s’appuient sur un même contenu de départ.",
        outils: ["diK", "SemantiK Architect"],
        fc: "FC-12",
      },
      {
        titre: "Créer un article, une fiche ou un document",
        resultat: "Appliquez une mise en page réutilisable et produisez un aperçu pour la revue et l’export.",
        outils: ["Spek"],
        fc: "FC-13",
      },
      {
        titre: "Créer des visuels, des personnages et des palettes",
        resultat: "Comparez les variantes, approuvez les visuels retenus et exportez-les avec leurs conditions d’usage.",
        outils: ["Iconik", "Karacter", "Kolor", "UCKK Assets"],
        fc: "FC-21",
      },
    ],
  },
  {
    id: "agir",
    titre: "Organiser le travail et gérer les imprévus",
    description: "Attribuez le travail, repérez ce qui attend une confirmation et retrouvez l’état du dossier après un incident.",
    capacites: [
      {
        titre: "Passer de la décision au travail",
        resultat: "Suivez les tâches attribuées et rattachez les résultats à la décision qui les a déclenchées.",
        outils: ["Orgo", "Konnaxion"],
        fc: "FC-08",
      },
      {
        titre: "Déléguer une partie du travail à une IA",
        resultat: "Examinez une proposition, suivez les points de contrôle et approuvez les actions qui l’exigent.",
        outils: ["Konductor"],
        fc: "FC-15",
      },
      {
        titre: "Installer ou mettre à jour un environnement",
        resultat: "Préparez et vérifiez une nouvelle version avant son installation, avec un moyen de revenir à une version exploitable.",
        outils: ["kOA-Linux", "Koali Control Panel", "Capsule Manager"],
        fc: "FC-16",
      },
      {
        titre: "Reprendre après une panne",
        resultat: "Retrouvez le dernier état confirmé, repérez les actions à reprendre et vérifiez que le service est rétabli.",
        outils: ["Outils de la plateforme", "Diagnostics des applications"],
        fc: "FC-24",
      },
    ],
  },
  {
    id: "emporter",
    titre: "Emporter et retrouver son travail",
    description: "Gardez une copie à portée de main, retrouvez votre place et préparez les échanges avec d’autres outils.",
    capacites: [
      {
        titre: "Passer d’une application à l’autre",
        resultat: "Ouvrez la vue voulue. Wormhole permet d’essayer le retour à un brouillon dans une démonstration locale.",
        outils: ["Koali Spaces", "kOA-Wormhole"],
        fc: "FC-17",
      },
      {
        titre: "Consulter un dossier hors ligne",
        resultat: "Emportez une copie dont on peut vérifier l’intégrité et ouvrez-la avec un lecteur local lorsque le format le permet.",
        outils: ["Kontainer", "Konstellation Light"],
        fc: "FC-19",
      },
      {
        titre: "Échanger avec un autre outil ou établissement",
        resultat: "Délimitez ce qui peut être transmis et suivez son acceptation ou son refus dans les échanges prévus.",
        outils: ["Interaction Kernel", "Daat"],
        fc: "FC-23",
      },
    ],
  },
  {
    id: "transmettre",
    titre: "Transmettre ce qu’on a appris",
    description: "Conservez les documents et les vérifications. Préparez ce que le public et la prochaine équipe pourront retrouver.",
    capacites: [
      {
        titre: "Garder les documents et leurs preuves",
        resultat: "Conservez la version exacte du document consulté et une référence qui permet d’y revenir.",
        outils: ["Médiathèque"],
        fc: "FC-02",
      },
      {
        titre: "Diffuser une version approuvée",
        resultat: "Préparez une édition vérifiée et identifiable que les lecteurs pourront citer après sa diffusion autorisée.",
        outils: ["KristalDiag", "kristal-public", "Konstellation Publisher"],
        fc: "FC-05",
      },
      {
        titre: "Garder une trace des vérifications",
        resultat: "Retrouvez ce qui a été examiné, sur quelle version et à quelle date.",
        outils: ["kOA-Diag", "kOA-Audit", "Diagnostics des applications"],
        fc: "FC-18",
      },
      {
        titre: "Présenter un projet au public",
        resultat: "Faites découvrir les outils et leur fonctionnement par un site, un guide, une carte ou des situations concrètes.",
        outils: ["HomePage", "initkoa-docs", "kOA-Graph", "Koali Scenario Mosaic"],
        fc: "FC-22",
      },
    ],
  },
];
