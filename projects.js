// Tes projets. Pour en ajouter un, copie un bloc { ... } et mets-le EN HAUT de la liste.
// status : "fini", "en cours" ou "a venir"
const PROJECTS = [
  {
    date: "Décembre 2026",
    title: "Routine « Point orientation hebdo »",
    status: "fini",
    problem: "Je perdais le fil de mes échanges avec les écoles : relances oubliées, dates manquées.",
    solution: "Une tâche automatique qui tourne seule chaque lundi matin : elle lit mes mails de la semaine, repère ce qui demande une action et m'envoie un récapitulatif avec trois actions concrètes.",
    learned: "Automatiser un vrai besoin personnel, et brancher l'IA sur Gmail et Google Agenda.",
    tools: ["Claude Code", "Gmail", "Google Agenda", "Tâche planifiée"]
  },
  {
    date: "Décembre 2026",
    title: "Agent « Conseiller orientation »",
    status: "en cours",
    problem: "Comparer des dizaines de formations IA en alternance prend des heures, et les informations sont dispersées.",
    solution: "Un agent IA qui recherche les formations, vérifie les informations sur les sources officielles, les note selon mon projet pro et range tout dans un tableau Notion. Je peux le relancer pour mettre le tableau à jour.",
    learned: "Concevoir un agent avec une mission, des critères de notation et un outil de sortie.",
    tools: ["Claude Code", "Agent IA", "Notion", "Recherche web"]
  },
  {
    date: "Décembre 2026",
    title: "Jarvis, mon assistant IA personnel",
    status: "en cours",
    problem: "Repartir de zéro à chaque conversation avec une IA, sans qu'elle connaisse mon contexte ni mes objectifs.",
    solution: "Un espace de travail Claude Code qui connaît mon parcours, mes projets et ma façon de travailler, avec des commandes sur mesure : démarrer une session, faire ma veille du matin, mettre à jour mon contexte.",
    learned: "Les bases de Claude Code : contexte, commandes, skills et agents.",
    tools: ["Claude Code", "Markdown", "Skills", "Commandes"]
  }
];
