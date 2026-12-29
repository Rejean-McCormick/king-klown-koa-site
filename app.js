"use strict";

const copy = window.koaCopy;
const percent = new Intl.NumberFormat(document.documentElement.lang, { style: "percent" });
const byId = (id) => document.getElementById(id);
const sceneTabs = [...document.querySelectorAll("[data-scene]")];
const announcement = byId("scene-announcement");

function showScene(sceneId, moveFocus = false) {
  for (const tab of sceneTabs) {
    const active = tab.dataset.scene === sceneId;
    tab.setAttribute("aria-selected", String(active));
    tab.tabIndex = active ? 0 : -1;
    byId(tab.getAttribute("aria-controls")).hidden = !active;
    if (active && moveFocus) tab.focus();
  }
}

sceneTabs.forEach((tab, index) => {
  tab.addEventListener("click", () => showScene(tab.dataset.scene));
  tab.addEventListener("keydown", (event) => {
    const shortcuts = {
      ArrowLeft: (index + sceneTabs.length - 1) % sceneTabs.length,
      ArrowRight: (index + 1) % sceneTabs.length,
      Home: 0,
      End: sceneTabs.length - 1,
    };
    if (!Object.hasOwn(shortcuts, event.key)) return;
    event.preventDefault();
    showScene(sceneTabs[shortcuts[event.key]].dataset.scene, true);
  });
});

for (const link of document.querySelectorAll("[data-open-scene]")) {
  link.addEventListener("click", (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    showScene(link.dataset.openScene);
  });
}

function bindStepper(name, steps, onStep = () => {}) {
  const button = byId(name + "-next");
  let current = 0;
  button.addEventListener("click", () => {
    current = (current + 1) % steps.length;
    const step = steps[current];
    byId(name + "-label").textContent = step.label;
    byId(name + "-title").textContent = step.title;
    byId(name + "-detail").textContent = step.detail;
    button.firstChild.nodeValue = step.next + " ";
    announcement.textContent = step.title + ". " + step.detail;
    onStep(current);
  });
}

bindStepper("festival", copy.festivalSteps);

const decisionPath = [...document.querySelectorAll(".decision-path li")];
bindStepper("decision", copy.decisionSteps, (current) => {
  decisionPath.forEach((step, index) => {
    if (index === current) step.setAttribute("aria-current", "step");
    else step.removeAttribute("aria-current");
  });
});

function bindChoices(key, onChoice) {
  const buttons = [...document.querySelectorAll("[data-" + key + "]")];
  for (const button of buttons) {
    button.addEventListener("click", () => {
      buttons.forEach((entry) => entry.setAttribute("aria-pressed", String(entry === button)));
      onChoice(button.getAttribute("data-" + key));
    });
  }
}

let voteCase = "bridge";
let voteView = "public";

function renderVote() {
  const example = copy.voteCases[voteCase];
  const view = example[voteView];
  const heading = copy.voteLabels[voteView];
  const [first, second] = view.values;
  const [firstChoice, secondChoice] = example.choices;
  byId("vote-title").textContent = example.title;
  byId("vote-brief").textContent = example.brief;
  byId("vote-heading").textContent = heading;
  byId("vote-note").textContent = view.note || copy.voteLabels.defaultNote;
  byId("vote-context").textContent = view.context;
  byId("vote-name-a").textContent = firstChoice;
  byId("vote-name-b").textContent = secondChoice;
  const firstPercent = percent.format(first / 100);
  const secondPercent = percent.format(second / 100);
  byId("vote-a").textContent = firstPercent;
  byId("vote-b").textContent = secondPercent;
  byId("bar-a").style.setProperty("--value", first + "%");
  byId("bar-b").style.setProperty("--value", second + "%");
  announcement.textContent = heading + ". " + firstChoice + " " + firstPercent + ". " + secondChoice + " " + secondPercent + ". " + view.context;
}

bindChoices("vote-case", (key) => {
  voteCase = key;
  renderVote();
});

bindChoices("vote-view", (key) => {
  voteView = key;
  renderVote();
});

bindChoices("delivery", (key) => {
  byId("delivery-feedback").textContent = copy.deliveryActions[key];
  announcement.textContent = copy.deliveryActions[key];
});

bindChoices("lesson", (key) => {
  byId("lesson-detail").textContent = copy.lessonViews[key];
  announcement.textContent = copy.lessonViews[key];
});

const categories = window.koaCatalogue;
const results = byId("tool-results");
const filterRow = byId("tool-filters");
const search = byId("tool-search");
const count = byId("tool-count");
const filterButtons = new Map();
let activeFilter = "all";

function normalized(text) {
  return text.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
}

function makeCard({ titre, resultat, outils, fc }) {
  const card = document.createElement("article");
  card.className = "tool-card";
  card.dataset.capability = fc;
  const title = document.createElement("h3");
  title.textContent = titre;
  const description = document.createElement("p");
  description.textContent = resultat;
  const names = document.createElement("p");
  names.className = "tool-names";
  names.textContent = outils.join(" · ");
  card.append(title, description, names);
  return card;
}

function renderTools() {
  const terms = normalized(search.value).trim().split(/\s+/).filter(Boolean);
  const groups = activeFilter === "all" ? categories : categories.filter(({ id }) => id === activeFilter);
  const visible = groups.flatMap(({ capacites }) => capacites).filter((feature) => {
    const haystack = normalized([feature.titre, feature.resultat, ...feature.outils].join(" "));
    return terms.every((term) => haystack.includes(term));
  });

  for (const [id, button] of filterButtons) button.setAttribute("aria-pressed", String(id === activeFilter));
  count.textContent = copy.capabilityCount(visible.length);
  results.replaceChildren(...visible.map(makeCard));
  if (visible.length === 0) {
    const empty = document.createElement("p");
    empty.className = "tool-empty";
    empty.textContent = copy.noResults;
    results.append(empty);
  }
}

for (const id of ["all", ...categories.map((category) => category.id)]) {
  const button = document.createElement("button");
  button.type = "button";
  button.dataset.filter = id;
  button.textContent = copy.filterLabels[id];
  button.addEventListener("click", () => {
    activeFilter = id;
    renderTools();
  });
  filterButtons.set(id, button);
  filterRow.append(button);
}

search.addEventListener("input", () => {
  activeFilter = "all";
  renderTools();
});
renderTools();
