"use strict";

const copy = window.koaCopy;
const percent = new Intl.NumberFormat(document.documentElement.lang, { style: "percent" });
const byId = (id) => document.getElementById(id);
const sceneTabs = [...document.querySelectorAll("[data-scene]")];
const announcement = byId("scene-announcement");

const share = byId("share-scene");
const shareResult = byId("share-result");
const address = byId("scene-address");
const sceneSection = byId("scenes");
const languageLink = document.querySelector(".language-switch a:not([aria-current])");
const languagePage = languageLink.getAttribute("href");

function showScene(tab, updateAddress = false) {
  const panelId = tab.getAttribute("aria-controls");
  for (const item of sceneTabs) {
    const active = item === tab;
    item.setAttribute("aria-selected", String(active));
    item.tabIndex = active ? 0 : -1;
    byId(item.getAttribute("aria-controls")).hidden = !active;
  }
  const hash = "#" + panelId;
  if (updateAddress && location.hash !== hash) history.pushState(null, "", hash);
  languageLink.href = languagePage + location.hash;
  shareResult.textContent = "";
  address.hidden = true;
}

function restoreScene() {
  const tab = sceneTabs.find(item => "#" + item.getAttribute("aria-controls") === location.hash);
  showScene(tab || sceneTabs[0]);
  if (tab) sceneSection.scrollIntoView({ behavior: "instant" });
}

sceneTabs.forEach((tab, index) => {
  tab.addEventListener("click", () => showScene(tab, true));
  tab.addEventListener("keydown", (event) => {
    const shortcuts = {
      ArrowLeft: (index + sceneTabs.length - 1) % sceneTabs.length,
      ArrowRight: (index + 1) % sceneTabs.length,
      Home: 0,
      End: sceneTabs.length - 1,
    };
    if (!Object.hasOwn(shortcuts, event.key)) return;
    event.preventDefault();
    const next = sceneTabs[shortcuts[event.key]];
    showScene(next, true);
    next.focus();
  });
});

document.addEventListener("click", (event) => {
  const link = event.target.closest("a[data-open-scene]");
  if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  const tab = sceneTabs.find(item => item.dataset.scene === link.dataset.openScene);
  if (!tab) return;
  event.preventDefault();
  showScene(tab, true);
  sceneSection.focus({ preventScroll: true });
  sceneSection.scrollIntoView();
});

window.addEventListener("hashchange", restoreScene);
restoreScene();

share.hidden = false;
share.addEventListener("click", async () => {
  const tab = sceneTabs.find(item => item.getAttribute("aria-selected") === "true");
  const link = new URL("#" + tab.getAttribute("aria-controls"), location.href).href;
  try {
    await navigator.clipboard.writeText(link);
    shareResult.textContent = copy.copied;
  } catch {
    address.value = link;
    address.hidden = false;
    address.select();
    shareResult.textContent = copy.copyFallback;
  }
});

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
  byId("line-smartvote").textContent = voteCase === "bridge" ? copy.bridgeLine : copy.resourcesLine;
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

const sceneLinks = {
  "FC-02": "festival",
  "FC-07": "smartvote",
  "FC-08": "decision",
  "FC-10": "lecon",
  "FC-11": "lecon",
};
const english = document.documentElement.lang === "en";
const relatedPages = {
  "FC-01": ["demos/explorateur.html#link/11", copy.relationLink],
  "FC-16": [english ? "koali/en/" : "koali/", copy.guideLink],
  "FC-17": ["demos/wormhole.html?lang=" + (english ? "en" : "fr"), copy.workshopLink],
  "FC-22": ["https://koaliscenariomosaic.netlify.app/" + (english ? "en" : "fr") + "/worlds/", copy.mapLink],
};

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
  const link = document.createElement("a");
  link.className = "text-link";
  if (sceneLinks[fc]) {
    link.dataset.openScene = sceneLinks[fc];
    link.href = "#scene-" + sceneLinks[fc];
    link.textContent = copy.sceneLink;
  } else if (relatedPages[fc]) {
    [link.href, link.textContent] = relatedPages[fc];
  } else {
    const locale = english ? "" : "/fr";
    link.href = "https://www.initkoa.org" + locale + "/ecosystem/functional-chains/" + fc;
    link.textContent = copy.chainLink;
  }
  if (english && fc === "FC-01") link.hreflang = "fr";
  link.setAttribute("aria-label", link.textContent + " — " + titre);
  card.append(title, description, names, link);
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

search.addEventListener("input", renderTools);
renderTools();
