export const metadata = {
  title: "Koali — King Klown",
  description: "Découvrez Koa-Linux avec King Klown, par le récit, les parcours guidés et l’anatomie des applications.",
};

export default function Koali() {
  return (
    <main className="wrap koali-home">
      <section className="koali-intro">
        <div>
          <h1>Koali</h1>
          <blockquote>« Mon nom est Koa-Linux, mais tu peux m’appeler Koali. »</blockquote>
          <p>Koali réunit les applications de l’écosystème kOA dans un système qui fonctionne sous Linux. On peut l’utiliser sur son ordinateur ou lui donner un corps physique.</p>
          <p>King Klown imagine ce système comme un être vivant. Son corps agit, ses sens interprètent le langage et sa mémoire garde la trace des décisions.</p>
          <a className="koali-start" href="/koali/parcours/">Choisir un parcours →</a>
        </div>
        <img src="/assets/king-klown-atelier.webp" alt="King Klown et ses collaborateurs réunis autour d’une carte" />
      </section>
      <section className="koali-choices" aria-label="Découvrir Koali">
        <a href="/koali/anatomie/"><h2>Anatomie</h2><p>Suivre le rôle d’Orgo, de Konnaxion et des autres applications.</p></a>
        <a href="/koali/mythos/"><h2>Mythos</h2><p>Découvrir les personnages, les récits et les serments de King Klown.</p></a>
        <a href="/koali/rituels/"><h2>Rituels</h2><p>Explorer la respiration du sens et le parlement intérieur.</p></a>
        <a href="/koali/initiation/"><h2>Initiation</h2><p>Comprendre la place du « Je » dans le récit.</p></a>
        <a href="/koali/reperes/"><h2>Repères</h2><p>Consulter le glossaire et passer du récit à la technique.</p></a>
        <a href="/koali/original/"><h2>Le manifeste</h2><p>Lire la présentation de l’organisme numérique par King Klown.</p></a>
      </section>
    </main>
  );
}
