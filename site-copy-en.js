window.koaCopy = {
  copied: "Link copied",
  copyFallback: "Copy this address",
  sceneLink: "View scene",
  chainLink: "View workflow",
  relationLink: "Explore the connection (FR)",
  workshopLink: "Open workshop",
  mapLink: "View map",
  guideLink: "Read the Koali guide",
  bridgeLine: "“I voted for the shortcut. Who’s tried it in the spring?”",
  resourcesLine: "“I watched the video. Who’s tried the activity sheet in class?”",
  festivalSteps: [
    {
      label: "Published headline",
      title: "420 people attended the festival",
      detail: "The newspaper cited the attendance report. The same figure appears in the newsletter.",
      next: "Check the figure in the report",
    },
    {
      label: "Source found · Attendance report",
      title: "420 entries, 307 distinct tickets",
      detail: "A ticket can be scanned more than once. The report doesn’t establish how many people attended.",
      next: "See what needs correcting",
    },
    {
      label: "Editorial review",
      title: "Article, newsletter and scheduled post",
      detail: "The article cites the report. The newsletter has already gone out. There’s still time to pause the scheduled post.",
      next: "Record the correction",
    },
    {
      label: "Record · Correction linked to the source",
      title: "A correction people can find",
      detail: "The headline now gives the number of entries. A follow-up to newsletter subscribers explains the correction and links to the report and the version they received.",
      next: "Replay the scene",
    },
  ],
  decisionSteps: [
    {
      label: "Konnaxion · Decision",
      title: "Free workshop at the library",
      detail: "The association approved the workshop. The room still needs to be confirmed.",
      next: "Open the booking task",
    },
    {
      label: "Orgo · Case and task",
      title: "Book the room",
      detail: "The task has been assigned. The team is waiting for confirmation from the library.",
      next: "See the result",
    },
    {
      label: "Konnaxion · Outcome",
      title: "Booking confirmed",
      detail: "The team records the confirmation in the case, and it appears on the original decision.",
      next: "Skip to next year",
    },
    {
      label: "Project record · One year later",
      title: "The next team picks up where you left off",
      detail: "The new team finds out which room was chosen, sees the booking confirmation and reads a note about what went wrong. It can adapt those plans for the next workshop.",
      next: "Replay the scene",
    },
  ],
  voteCases: {
    bridge: {
      title: "Two bridge proposals.",
      brief: "You’re on a committee reviewing two possible bridge routes. Compare overall public support with a view that takes firsthand experience into account.",
      choices: ["Direct bridge route", "Upstream bridge route"],
      public: {
        values: [61, 39],
        context: "The direct route is popular because it’s straightforward. Switch to Informed advice to see another perspective.",
      },
      advice: {
        values: [43, 57],
        note: "This view considers relevant experience, like knowing where the river floods and how people get around the neighbourhood.",
        context: "The upstream route draws more support in this view. The difference is a reason to look at the arguments about habitat and travel.",
      },
    },
    resources: {
      title: "A good activity sheet goes unnoticed.",
      brief: "You’re looking for a classroom resource. The video drew more support than the activity sheet. Compare overall support with views informed by classroom experience.",
      choices: ["Introductory video", "Activity sheet"],
      public: {
        values: [74, 26],
        context: "The video draws the most support. The activity sheet gets little attention in this view.",
      },
      advice: {
        values: [46, 54],
        note: "This view considers relevant teaching experience, including trying the activity in a workshop.",
        context: "The activity sheet draws more support here. The reasons behind that support can help you choose what suits your class.",
      },
    },
  },
  voteLabels: {
    public: "Public support",
    advice: "Informed advice",
    defaultNote: "The standard view gives everyone’s input equal weight.",
  },
  deliveryActions: {
    ship: "The truck still has to wait for table 17 to be reinspected. The dock booking and the packing of the other tables still stand.",
    hold: "The dock stays booked and the other 23 tables stay packed. The next thing to confirm before the truck can leave is the inspection of table 17.",
  },
  lessonViews: {
    eleve: "In Ékole, the student opens the activity and submits their work. They can see feedback after the review in Inkuisite.",
    atelier: "In Akor, the teacher finds the role, the step for dividing up the invitations and the instructions for the activity.",
    carte: "In Kamel, that version of the instructions becomes a printable card the team can review and use in a workshop.",
  },
  filterLabels: {
    all: "All",
    connaitre: "Understand",
    choisir: "Choose",
    apprendre: "Learn",
    creer: "Create",
    agir: "Act",
    emporter: "Take it with you",
    transmettre: "Pass it on",
  },
  capabilityCount(count) {
    return `${count} ${count === 1 ? "capability" : "capabilities"}`;
  },
  noResults: "No matching capabilities. Try another search term or open all categories.",
};
