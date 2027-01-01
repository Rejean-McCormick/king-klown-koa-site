import { ArrowDown, ArrowRight, BookOpen, Feather, Sprout } from "lucide-react";
import { garden } from "./garden";

const paths = [
  {
    icon: Feather,
    href: "/koali/mythos/",
    fr: ["Le Mythos", "King Klown rencontre Prométhée. Que faire du feu une fois qu’il est entre nos mains ?"],
    en: ["The myth", "King Klown meets Prometheus. What do we do with fire once it’s in our hands?"],
  },
  {
    icon: Sprout,
    href: "/koali/rituels/",
    fr: ["Les rituels", "Comment écouter une voix discordante et prendre une décision à plusieurs ?"],
    en: ["The rituals", "How can a group listen to a dissenting voice and reach a decision together?"],
  },
  {
    icon: BookOpen,
    href: "/koali/anatomie/",
    fr: ["L’anatomie", "Des oreilles à la mémoire, découvrez les systèmes kOA derrière chaque organe."],
    en: ["The anatomy", "From ears to memory, discover the kOA systems behind each organ."],
  },
];

export function Guide({ french = false }: { french?: boolean }) {
  const lang = french ? "fr" : "en";
  return (
    <main className="guide">
      <header className="hero">
        <img
          src="/assets/king-klown-atelier.webp"
          alt={french ? "King Klown et ses collaborateurs examinent la carte du quartier." : "King Klown and his collaborators examine the neighbourhood map."}
          width={1122}
          height={1402}
          fetchPriority="high"
        />
        <div className="copy">
          <p className="eyebrow">{french ? "Univers King Klown" : "King Klown Universe"}</p>
          <h1>Koali</h1>
          <p className="lead">
            {french
              ? "Et si une communauté avait des oreilles, une mémoire et des mains ? Koali, aussi appelé Koa-Linux, réunit les applications de kOA sous Linux. King Klown l’imagine comme un organisme vivant."
              : "What if a community had ears, a memory and hands? Koali, also known as Koa-Linux, brings the kOA applications together on Linux. King Klown imagines it as a living organism."}
          </p>
          <a className="start" href="#garden">
            {french ? "Entrer dans le jardin" : "Enter the garden"} <ArrowDown size={18} aria-hidden />
          </a>
        </div>
      </header>

      <nav className="paths" aria-label={french ? "Parcours de lecture" : "Reading paths in French"}>
        {paths.map(({ href, icon: Icon, ...text }) => (
          <a href={href} key={href} hrefLang="fr">
            <Icon size={27} strokeWidth={1.6} aria-hidden />
            <h2>{text[lang][0]} <ArrowRight size={21} aria-hidden /></h2>
            <p>{text[lang][1]}</p>
            {!french && <small>Read in French</small>}
          </a>
        ))}
      </nav>

      <section id="garden" className="garden" aria-labelledby="garden-title">
        <div>
          <p className="eyebrow">{french ? "Le jardin de quartier" : "The neighbourhood garden"}</p>
          <h2 id="garden-title">{french ? "Un verger ou un potager ?" : "An orchard or a vegetable garden?"}</h2>
          <p>
            {french
              ? "Au printemps, les voisins se retrouvent autour d’un terrain vacant. L’un rêve de pommiers. Une autre voudrait récolter des tomates dès cet été. Quelqu’un se souvient d’une inondation."
              : "In spring, neighbours gather around a vacant lot. One dreams of apple trees. Another wants to pick tomatoes this summer. Someone remembers a flood."}
          </p>
          <a href={french ? "https://www.initkoa.org/fr/ecosystem" : "https://www.initkoa.org/ecosystem"}>
            {french ? "Explorer l’écosystème kOA" : "Explore the kOA ecosystem"} <ArrowRight size={17} aria-hidden />
          </a>
        </div>
        <div>
          {garden.map(({ system, href, ...text }, index) => (
            <details key={system} open={index === 0} name="garden">
              <summary>{text[lang].title}</summary>
              <p>{text[lang].story}</p>
              <p>{text[lang].role}</p>
              <a href={href} hrefLang={system === "Kristal" ? "en" : "fr"}>
                {system} {!french && system !== "Kristal" && "(FR)"}
                {french && system === "Kristal" && "(EN)"} <ArrowRight size={17} aria-hidden />
              </a>
            </details>
          ))}
        </div>
      </section>
      <nav className="more" aria-label={french ? "Pour aller plus loin" : "Further reading"}>
        <a href="/koali/parcours/" hrefLang="fr">{french ? "Choisir un parcours" : "Choose a reading path (FR)"}</a>
        <a href="/koali/original/" hrefLang="fr">{french ? "Le manifeste" : "The manifesto (FR)"}</a>
        <a href="https://rejean-mccormick.github.io/Omni-Wiki-Rejean-King-Klown/KK-fr/parcours/" hrefLang="fr">
          {french ? "Parcours guidés d’Omni-Wiki" : "Omni-Wiki guided paths (FR)"}
        </a>
        <a href="/koali/initiation/le-je/" hrefLang="fr">{french ? "La place du « Je »" : "The role of the individual (FR)"}</a>
        <a href="/koali/reperes/" hrefLang="fr">{french ? "Glossaire et repères" : "Glossary and references (FR)"}</a>
        <a href="https://www.initkoa.org/play">{french ? "Voir et écouter (EN)" : "Watch & listen"}</a>
        <a href="https://www.initkoa.org/infrastructures/kin-city">{french ? "Kin City (EN)" : "Kin City"}</a>
        <a href="https://www.initkoa.org/learning-and-culture#king-klown">{french ? "Apprentissage et culture (EN)" : "Learning & culture"}</a>
      </nav>
    </main>
  );
}
