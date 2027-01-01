export const metadata = {
  title: "Les communs vivants — Éthérisme et kOA",
  description: "Au jardin de quartier, qui peut décider, demander de l’aide et transmettre ce qu’il a appris ? Une réflexion sur l’Éthérisme et kOA.",
};

export default function CommunsVivantsPage() {
  return (
    <main className="max-w-2xl mx-auto px-2 pb-8">
      <header>
        <p className="eyebrow">Mythos · Éthérisme et kOA</p>
        <h1 className="mt-2">Les communs vivants</h1>
        <p className="mt-4 text-xl text-[var(--muted)]">
          Garde-t-on sa place au jardin quand on ne peut plus venir y travailler ?
        </p>
      </header>

      <article className="space-y-5 text-lg">
        <p>
          Au début de juillet, Samira pose la clé du cabanon sur la table. Elle travaille désormais
          le samedi. Depuis le printemps, c’est elle qui ouvre le jardin, sort les outils et arrose
          les tomates.
        </p>
        <p>« Je vais devoir laisser ma place. »</p>
        <p>
          Jules tend la main vers la clé. King Klown lui demande de patienter.
          « Quand tu dis ta place, Samira, tu parles du samedi matin ou de ta place parmi nous ? »
        </p>

        <section className="pt-6 space-y-4">
          <h2 className="text-3xl">Ce qui nous lie</h2>
          <p>
            Un jardin devient un commun quand les personnes qui en prennent soin peuvent aussi
            décider de son usage. Il reste vivant tant qu’elles peuvent changer les règles
            lorsque la vie change autour d’elles.
          </p>
          <p>
            J’appelle <strong>Éthérisme</strong> la recherche spirituelle qui m’amène à regarder
            ce qui nous lie. Dans cette scène, elle tient à une question de dignité.
            Samira garde-t-elle une voix au jardin le jour où elle a besoin qu’on l’aide ?
          </p>
          <p>
            Jules y voit peut-être simplement un geste de bon voisinage. Au jardin, chacun peut proposer une idée, contester une décision ou demander de l’aide
            quelles que soient ses convictions.
          </p>
        </section>

        <section className="pt-6">
          <h2 className="text-3xl mb-4">Trois décisions au jardin</h2>
          <p className="mb-5">
            Imaginons la suite. Les voisins ont reçu 300 $ pour le jardin. Jules propose
            d’acheter un système d’arrosage. Samira voudrait aussi que son père, qui se déplace
            en fauteuil roulant, puisse jardiner. Comment choisir ensemble ?
          </p>
          <div className="garden-notes">
            <details open>
              <summary>Qui peut changer la règle ?</summary>
              <p>
                Samira propose de confier la clé à deux personnes et de répartir les tours
                d’arrosage selon les disponibilités. Un voisin qui travaille de nuit demande
                à participer à la discussion par écrit. Le groupe accepte et fixe une date
                pour revoir l’entente après un mois.
              </p>
              <p>
                Dans kOA, Konnaxion peut garder la trace des options discutées, de la décision
                et de la raison pour laquelle le groupe a choisi de la réexaminer.
              </p>
              <a href="/koali/rituels/parlement-interieur/">Le Parlement intérieur →</a>
            </details>
            <details>
              <summary>Que deviennent les 300 $ ?</summary>
              <p>
                Les voisins choisissent de réparer le tuyau pour 48 $ et de consacrer 120 $
                à un bac surélevé que le père de Samira pourra atteindre. Il reste 132 $.
                Qui pourra décider de leur usage ?
                Le groupe garde cette question ouverte jusqu’à la prochaine rencontre.
              </p>
              <p>
                Les voisins affichent les montants, les reçus et le compte rendu du vote.
                Si quelqu’un conteste le prix du bac, il sait à qui s’adresser et quand
                la question pourra être reprise.
              </p>
              <a href="/koali/anatomie/esprit/konnaxion/">La délibération dans Konnaxion →</a>
            </details>
            <details>
              <summary>Qu’apprend la prochaine équipe ?</summary>
              <p>
                En août, le tuyau réparé fuit de nouveau. Jules note où il a posé le raccord.
                Samira dessine le trajet de l’eau sur le plan. Une nouvelle voisine découvre
                que la fuite se produit seulement quand on ouvre les deux robinets à la fois.
              </p>
              <p>
                Un Kristal peut conserver le plan, la date et la source de chaque observation.
                Au printemps suivant, l’équipe saura où reprendre l’enquête et pourra corriger
                ce que les premiers jardiniers avaient cru comprendre.
              </p>
              <a href="https://www.initkoa.org/technology/kristal" hrefLang="en">Kristal et la mémoire du jardin (EN) →</a>
            </details>
          </div>
        </section>

        <section className="pt-6 space-y-4">
          <h2 className="text-3xl">Un mois plus tard</h2>
          <p>
            En août, King Klown retrouve Samira au bout de la table.
            Elle a apporté le plan du jardin. La clé est dans la poche de Jules.
            C’est elle qui mène la discussion.
          </p>
          <p>
            Pour savoir si les outils de kOA ont été utiles, je demanderais à Samira ce qui
            lui a permis de rester. Et je poserais la même question au voisin qui travaille
            de nuit. A-t-il pu faire entendre son avis depuis chez lui ?
          </p>
        </section>
      </article>

      <nav className="mt-10 pt-5 border-t border-[var(--line)]" aria-label="Pour poursuivre la lecture">
        <a href="/koali/mythos/">← Retour au Mythos</a>
        <a href="/koali/">Retour à Koali →</a>
      </nav>
    </main>
  );
}
