export const metadata = {
  title: "Parcours de lecture — Koali",
  description: "Du récit de King Klown à l’anatomie de Koali, choisissez votre première lecture.",
};

const paths = [
  ["Le récit", "King Klown et Prométhée se rencontrent. Que faire du feu qu’on a reçu ?", "/koali/mythos/"],
  ["La pratique", "Des voisins veulent aménager un jardin. Comment écouter chacun avant de choisir ?", "/koali/rituels/"],
  ["La technique", "Quel système garde la mémoire des observations ? Qui assure le suivi du travail ?", "/koali/anatomie/"],
  ["Le « Je »", "Quelle place reste à chacun quand le groupe se met à agir comme un seul corps ?", "/koali/initiation/le-je/"],
];

export default function ParcoursPage() {
  return (
    <main className="max-w-4xl mx-auto px-2 py-12">
      <header>
        <h1>Parcours de lecture</h1>
      </header>
      {paths.map(([title, question, href]) => (
        <a key={href} href={href} className="block border-t border-[var(--koa-line)] py-6">
          <h2>{title} →</h2>
          <p className="mt-2 text-[var(--koa-muted)]">{question}</p>
        </a>
      ))}
    </main>
  );
}
