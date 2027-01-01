import { ArrowRight, BrainCircuit, Ear, Gem, Shield, Heart, Mic2 } from "lucide-react";

export const metadata = {
  title: "Anatomie de Koali — kOA",
  description: "Les organes de Koali et les responsabilités des systèmes qu’ils représentent.",
};

const organs = [
  {
    name: "SenTient",
    role: "Les oreilles",
    description: "Une phrase peut avoir plusieurs sens. SenTient explore comment proposer des interprétations à examiner.",
    href: "/koali/anatomie/sens/sentient/",
    icon: Ear,
  },
  {
    name: "Konnaxion",
    role: "Le parlement",
    description: "Les participants confrontent leurs arguments, décident selon leurs règles et gardent une trace du choix.",
    href: "/koali/anatomie/esprit/konnaxion/",
    icon: BrainCircuit,
  },
  {
    name: "Orgo",
    role: "Le corps",
    description: "Qui fait quoi et pour quand ? Orgo organise les dossiers, les responsabilités et le suivi des tâches.",
    href: "/koali/anatomie/corps/orgo/",
    icon: Shield,
  },
  {
    name: "Kristal",
    role: "La mémoire des connaissances",
    description: "Une observation garde sa source, son contexte et son degré de validation. On peut la retrouver et la réexaminer.",
    href: "https://www.initkoa.org/technology/kristal",
    icon: Gem,
  },
  {
    name: "SemantiK Architect",
    role: "La voix",
    description: "Comment raconter la même chose en plusieurs langues tout en préservant les nuances et les incertitudes ?",
    href: "/koali/anatomie/voix/architect/",
    icon: Mic2,
  },
  {
    name: "SwarmCraft",
    role: "La mémoire du récit",
    description: "Comment garder la continuité d’un récit, de son intention aux scènes qui le composent ?",
    href: "/koali/anatomie/memoire/swarmcraft/",
    icon: Gem,
  },
  {
    name: "Âme Artificielle",
    role: "La vie intérieure",
    description: "Une piste de recherche à part explore la simulation des croyances, des souvenirs et des réactions d’un personnage.",
    href: "/koali/anatomie/ame/ame-artificielle/",
    icon: Heart,
  },
];

export default function AnatomiePage() {
  return (
    <main className="max-w-5xl mx-auto px-2 py-12">
      <header>
        <h1>Anatomie de Koali</h1>
        <p className="text-xl max-w-3xl mt-4">
          Dans le récit, la communauté prend corps. Chaque organe évoque un rôle dans l’écosystème kOA.
          Les personnes gardent le pouvoir de décider.
        </p>
      </header>
      <div className="grid md:grid-cols-2 gap-x-10">
        {organs.map(({ name, role, description, href, icon: Icon }) => (
          <a key={name} href={href} className="block border-t border-[var(--koa-line)] py-6">
            <div className="flex items-center gap-3 text-[var(--koa-focus)]">
              <Icon size={22} aria-hidden />
              <span>{role}</span>
              <ArrowRight className="ml-auto" size={20} aria-hidden />
            </div>
            <h2 className="mt-3 mb-2">{name}{name === "Kristal" && " (EN)"}</h2>
            <p className="text-[var(--koa-muted)]">{description}</p>
          </a>
        ))}
      </div>
      <nav className="border-t border-[var(--koa-line)] pt-5" aria-label="Pour approfondir">
        <a href="/koali/reperes/pont-technique/">Du récit à la documentation →</a>
        <a href="https://www.initkoa.org/fr/portfolio">Atlas des systèmes kOA →</a>
      </nav>
    </main>
  );
}
