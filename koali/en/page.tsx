export const metadata = {
  title: "Koali — King Klown",
  description: "An English guide to the stories, methods and technical references of Koali.",
};

export default function KoaliGuide() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-12 koali-guide">
      <h1>Koali</h1>
      <p>Koali is the everyday name for Koa-Linux. It brings the kOA Digital Ecosystem together in software that runs on Linux. King Klown tells its story through the metaphor of a living body.</p>
      <h2>Choose a way in</h2>
      <ul>
        <li><a href="https://rejean-mccormick.github.io/Omni-Wiki-Rejean-King-Klown/KK-en/">Read the English introduction in Omni-Wiki</a></li>
        <li><a href="/koali/parcours/" hrefLang="fr">Follow the guided paths</a> (French)</li>
        <li><a href="/koali/mythos/" hrefLang="fr">Read the mythos</a> (French original)</li>
        <li><a href="/koali/rituels/" hrefLang="fr">Explore the methods and rituals</a> (French original)</li>
        <li><a href="/koali/anatomie/" hrefLang="fr">Read the technical anatomy</a> (French original)</li>
        <li><a href="/koali/original/" hrefLang="fr">Open the original Koali introduction</a> (French)</li>
      </ul>
      <h2>Follow the idea into practice</h2>
      <p>Explore learning and publishing pathways, media and virtual spaces to see where people can take the ideas further.</p>
      <ul>
        <li><a href="https://www.initkoa.org/learning-and-culture">Explore learning and culture</a></li>
        <li><a href="https://www.initkoa.org/infrastructures/kin-city">Explore Kin City</a></li>
        <li><a href="https://www.initkoa.org/play">Watch &amp; listen</a></li>
      </ul>
    </main>
  );
}
