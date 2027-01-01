import { ArrowRight } from "lucide-react";

export const metadata = {
  title: "Du récit à la documentation — Koali",
  description: "Les métaphores de Koali et les responsabilités des systèmes kOA.",
};

const systems = [
  {
    name: "SenTient",
    image: "Les oreilles",
    role: "Ce projet expérimental explore comment extraire des interprétations possibles d’un témoignage. Une personne examine les propositions à la lumière des sources.",
    href: "https://www.initkoa.org/technology/sentient",
  },
  {
    name: "Konnaxion",
    image: "Le parlement",
    role: "Les participants délibèrent selon les règles du groupe. Konnaxion conserve la décision et permet de suivre les suites qui lui sont données.",
    href: "https://www.initkoa.org/platforms/konnaxion",
  },
  {
    name: "Orgo",
    image: "Le corps",
    role: "Une décision peut donner lieu à un dossier de travail. Orgo organise les tâches, les responsabilités et les étapes de leur exécution.",
    href: "https://www.initkoa.org/platforms/orgo",
  },
  {
    name: "Kristal",
    image: "La mémoire",
    role: "Les observations, leurs sources et leur état de validation restent liés. Une correction peut ainsi éclairer la lecture d’une version antérieure.",
    href: "https://www.initkoa.org/technology/kristal",
  },
  {
    name: "SemantiK Architect",
    image: "La voix",
    role: "Le projet étudie la formulation de connaissances structurées dans plusieurs langues, en préservant les désaccords et les incertitudes.",
    href: "https://www.initkoa.org/technology/architect",
  },
];

export default function PontTechniquePage() {
  return (
    <main className="max-w-4xl mx-auto px-2 py-12">
      <header>
        <h1>Du récit à la documentation</h1>
        <p className="text-xl mt-4">
          Dans le jardin, les voisins choisissent un potager. Leur décision, les tâches qui en découlent
          et les relevés du terrain ont chacun une histoire. Voici où les retrouver dans l’architecture kOA.
        </p>
      </header>
      <dl>
        {systems.map(({ name, image, role, href }) => (
          <div key={name} className="grid sm:grid-cols-3 gap-3 py-6 border-t border-[var(--koa-line)]">
            <dt className="font-semibold">{image}</dt>
            <dd className="sm:col-span-2">
              <p>{role}</p>
              <a className="inline-flex items-center gap-2 mt-3 text-[var(--koa-focus)] font-semibold" href={href} hrefLang="en">
                {name} (EN) <ArrowRight size={17} aria-hidden />
              </a>
            </dd>
          </div>
        ))}
      </dl>
      <nav className="border-t border-[var(--koa-line)] pt-5" aria-label="Documentation kOA">
        <a href="https://www.initkoa.org/fr/portfolio">Atlas des projets</a>
        <a href="https://www.initkoa.org/fr/ecosystem/functional-chains/FC-07">Décision collective</a>
        <a href="https://www.initkoa.org/fr/ecosystem/functional-chains/FC-08">Coordination opérationnelle</a>
      </nav>
    </main>
  );
}
