"use strict";

window.koaCopy = {
  copied: "Lien copié",
  copyFallback: "Copiez cette adresse",
  sceneLink: "Voir la scène",
  chainLink: "Voir le parcours",
  relationLink: "Explorer la relation",
  workshopLink: "Ouvrir l’atelier",
  mapLink: "Voir la carte",
  guideLink: "Lire le guide Koali",
  bridgeLine: "« J’ai voté pour le chemin le plus court. Qui l’a déjà pris au printemps ? »",
  resourcesLine: "« J’ai vu la vidéo. Qui a essayé la fiche en classe ? »",
  festivalSteps: [
    {
      label: "Titre publié",
      title: "420 personnes au festival",
      detail: "Le journal a cité le rapport de fréquentation. Le chiffre est aussi dans l’infolettre.",
      next: "Vérifier le chiffre dans le rapport",
    },
    {
      label: "Source retrouvée · Rapport de fréquentation",
      title: "420 entrées, 307 billets distincts",
      detail: "Un billet peut être scanné plusieurs fois. Le rapport ne permet pas de connaître le nombre de personnes.",
      next: "Voir quels contenus sont touchés",
    },
    {
      label: "Revue éditoriale",
      title: "Article, infolettre et publication prévue",
      detail: "L’article cite le rapport. L’infolettre est déjà partie. La publication prévue peut encore être suspendue.",
      next: "Consigner le correctif",
    },
    {
      label: "Mémoire · Correctif lié à la source",
      title: "Une correction qu’on peut retrouver",
      detail: "Le titre reprend le nombre d’entrées. Un suivi explique la correction aux destinataires de l’infolettre, avec le lien au rapport et à la version diffusée.",
      next: "Rejouer la scène",
    },
  ],
  decisionSteps: [
    {
      label: "Konnaxion · Décision",
      title: "Atelier gratuit à la bibliothèque",
      detail: "L’association a approuvé l’atelier. Il faut confirmer la salle.",
      next: "Ouvrir la tâche de réservation",
    },
    {
      label: "Orgo · Dossier et tâche",
      title: "Réserver la salle",
      detail: "La tâche est attribuée. L’équipe attend la confirmation de la bibliothèque.",
      next: "Voir le résultat",
    },
    {
      label: "Konnaxion · Retour du travail",
      title: "Réservation confirmée",
      detail: "La confirmation enregistrée dans le dossier remonte vers la décision d’origine.",
      next: "Passer à l’année suivante",
    },
    {
      label: "Mémoire du projet · Un an plus tard",
      title: "La prochaine équipe retrouve le fil",
      detail: "Elle retrouve le choix de la salle, sa confirmation et une note sur ce qui a posé problème. Elle peut adapter la préparation à son nouvel atelier.",
      next: "Rejouer la scène",
    },
  ],
  voteCases: {
    bridge: {
      title: "Deux projets de pont.",
      brief: "Vous faites partie d’un comité qui étudie deux tracés de pont. Comparez l’appui de l’ensemble des participants avec une lecture qui tient compte de l’expérience du terrain.",
      choices: ["Pont direct", "Pont en amont"],
      public: {
        values: [61, 39],
        context: "Le trajet direct séduit par sa simplicité. Ouvrez l’avis éclairé pour voir une autre lecture.",
      },
      advice: {
        values: [43, 57],
        note: "La lecture consultative tient compte de l’expérience pertinente, par exemple la connaissance des crues et des accès du quartier.",
        context: "L’autre tracé ressort dans cette lecture. La divergence invite à examiner les arguments sur l’habitat et les déplacements.",
      },
    },
    resources: {
      title: "Une bonne fiche passe inaperçue.",
      brief: "Vous cherchez une ressource pour votre classe. La vidéo a reçu plus d’appuis que la fiche d’activité. Comparez les soutiens du public et les avis qui tiennent compte de l’expérience en classe.",
      choices: ["Vidéo de présentation", "Fiche d’activité"],
      public: {
        values: [74, 26],
        context: "La vidéo rassemble le plus d’appuis. La fiche reçoit peu d’attention dans cette lecture.",
      },
      advice: {
        values: [46, 54],
        note: "Cette lecture tient compte de l’expérience pédagogique sur ce sujet, par exemple des essais en atelier.",
        context: "La fiche ressort et mérite un regard. Les raisons du soutien peuvent aider à choisir la ressource adaptée au groupe.",
      },
    },
  },
  deliveryActions: {
    ship: "Le départ attend encore la réinspection de la table 17. La réservation du quai et l’emballage des autres tables restent validés.",
    hold: "Vous gardez le quai et les 23 colis prêts. L’inspection de la table 17 est la prochaine confirmation attendue avant le départ.",
  },
  lessonViews: {
    eleve: "Dans Ékole, l’élève ouvre l’activité et remet son défi. Il peut retrouver la rétroaction après la revue dans Inkuisite.",
    atelier: "Dans la préparation Akor, l’enseignante retrouve le rôle, l’étape de répartition et la consigne à faire travailler.",
    carte: "Dans Kamel, la consigne versionnée devient une carte imprimable que l’équipe peut relire et utiliser en atelier.",
  },
  filterLabels: {
    all: "Tout",
    connaitre: "Comprendre",
    choisir: "Choisir",
    apprendre: "Apprendre",
    creer: "Créer",
    agir: "Agir",
    emporter: "Emporter",
    transmettre: "Transmettre",
  },
  voteLabels: {
    public: "Appui du public",
    advice: "Appui éclairé",
    defaultNote: "La lecture de base donne la même place à chaque participation.",
  },
  capabilityCount: (number) => number + (number === 1 ? " capacité" : " capacités"),
  noResults: "Aucune capacité ne correspond. Essayez un autre terme ou ouvrez toutes les catégories.",
};
