export const metadata = {
  title: "Questions fréquentes — Koali",
  description: "Comment lire Koali, essayer ses rituels et découvrir les systèmes de kOA.",
};

const questions = [
  {
    title: "Qu’est-ce que Koali ?",
    answer: "Koali est le nom d’usage de Koa-Linux. King Klown imagine ce système comme un organisme vivant pour raconter comment une communauté écoute, choisit, agit et se souvient.",
    href: "/koali/mythos/",
    label: "Entrer dans le Mythos",
  },
  {
    title: "Pourquoi parler d’organes ?",
    answer: "Une oreille reçoit un témoignage. Une main plante un arbre. La mémoire conserve le nom de la personne qui l’a planté. Ces images aident à comprendre les responsabilités distinctes des systèmes kOA.",
    href: "/koali/anatomie/",
    label: "Explorer l’anatomie",
  },
  {
    title: "Qui prend les décisions ?",
    answer: "Les personnes ou les instances habilitées par les règles du groupe. Au jardin, les voisins conviennent eux-mêmes de la manière de choisir entre le verger et le potager.",
    href: "/koali/rituels/parlement-interieur/",
    label: "Découvrir le Parlement intérieur",
  },
  {
    title: "Faut-il une intelligence artificielle ?",
    answer: "Le cœur de kOA est conçu pour fonctionner sans IA. Certains projets explorent des usages facultatifs. Le groupe reste responsable de l’examen des résultats et des décisions.",
    href: "https://www.initkoa.org/fr/ecosystem",
    label: "Comprendre l’architecture kOA",
  },
  {
    title: "Comment essayer un rituel avec mon équipe ?",
    answer: "Lors de votre prochaine réunion, demandez à chacun de raconter ce qu’il a observé. Notez les sources, les désaccords et les questions qui restent ouvertes. Choisissez ensemble ce qu’il faut vérifier.",
    href: "/koali/rituels/respiration-du-sens/",
    label: "Essayer la Respiration du sens",
  },
];

export default function FAQPage() {
  return (
    <main className="max-w-4xl mx-auto px-2 py-12">
      <header>
        <h1>Questions fréquentes</h1>
      </header>
      {questions.map(({ title, answer, href, label }) => (
        <section key={title} className="border-t border-[var(--koa-line)] py-6">
          <h2>{title}</h2>
          <p className="mt-3 mb-2">{answer}</p>
          <a href={href} className="inline-flex items-center min-h-11 font-semibold text-[var(--koa-focus)]">
            {label} →
          </a>
        </section>
      ))}
    </main>
  );
}
