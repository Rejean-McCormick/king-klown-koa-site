import {
  BookOpen,
  Wind,
  Gavel,
  ArrowRight,
  Repeat,
  Heart
} from 'lucide-react';

export const metadata = {
  title: "Les Rituels — La Méthode",
  description: "L'anatomie ne suffit pas. Il faut le mouvement. Découvrez la Respiration du Sens et le Parlement Intérieur.",
};

const RITUALS = [
  {
    title: "1. La Respiration du Sens",
    subtitle: "L’écoute",
    desc: "Comment traiter l'information sans s'étouffer. Apprendre à inspirer le signal, le retenir pour le structurer, et expirer l'action.",
    href: "/koali/rituels/respiration-du-sens/",
    icon: <Wind className="w-6 h-6 text-sky-600" />,
    color: "bg-sky-50 border-sky-200"
  },
  {
    title: "2. Le Parlement Intérieur",
    subtitle: "Le choix",
    desc: "Comment trancher face à l'ambiguïté. Un rituel en trois actes pour convoquer les voix, instruire le dossier et poser un verdict.",
    href: "/koali/rituels/parlement-interieur/",
    icon: <Gavel className="w-6 h-6 text-purple-600" />,
    color: "bg-purple-50 border-purple-200"
  }
];

export default function RituelsHubPage() {
  return (
    <main className="max-w-4xl mx-auto px-6 py-12">

      {/* HEADER */}
      <div className="mb-16 border-b border-gray-200 pb-8">
        <div className="flex items-center gap-4 mb-4">
          <div className="p-3 bg-indigo-100 rounded-2xl">
            <BookOpen className="w-10 h-10 text-indigo-700" />
          </div>
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-slate-900">
            Les Rituels
          </h1>
        </div>

        <p className="text-xl text-slate-600 max-w-3xl leading-relaxed">
          L’anatomie décrit les organes de Koali. Les rituels donnent un rythme à nos gestes. <strong>Écouter, puis choisir.</strong>{" "}
          Sans rituels, les organes s'atrophient. C'est l'hygiène de vie de Koali.
        </p>

        <div className="mt-8 bg-indigo-50 border-l-4 border-indigo-500 p-6 rounded-r-lg">
          <strong className="block text-indigo-800 font-bold uppercase tracking-widest text-xs mb-2">
            Le souffle de Koali
          </strong>
          <p className="text-slate-800 italic">
            "La machine est inerte. C'est le rite qui lui donne le souffle. Un système sans habitude n'est qu'un tas de ferraille."
          </p>
        </div>
      </div>

      {/* PHILOSOPHY: STRUCTURE VS LIFE */}
      <section className="bg-slate-900 text-slate-300 p-8 rounded-2xl mb-16 border border-slate-700 shadow-xl">
        <div className="flex items-center gap-3 mb-6">
          <Heart className="w-6 h-6 text-rose-400" />
          <h2 className="text-2xl font-bold text-white">Le jardin de quartier</h2>
        </div>
        <p className="mb-6 leading-relaxed">
          Au printemps, les voisins hésitent entre un verger et un potager. L’un connaît la parcelle depuis vingt ans. L’autre vient d’y passer son premier hiver. <strong>Par où commencer ?</strong>
        </p>
        <div className="grid sm:grid-cols-2 gap-8 text-sm">
          <div className="p-4 bg-slate-800 rounded-lg border border-slate-600">
            <strong className="block text-slate-400 mb-2 uppercase tracking-wide">L'Anatomie</strong>
            Un Kristal garde la carte, les relevés et les témoignages avec leurs sources.<br/>
            <em>Que sait-on du terrain ?</em>
          </div>
          <div className="p-4 bg-rose-900/30 rounded-lg border border-rose-500/50">
            <strong className="block text-rose-300 mb-2 uppercase tracking-wide">Le Rituel</strong>
            Prendre le temps de vérifier les observations. Puis se réunir pour choisir ce qu’on essaiera ensemble.<br/>
            <em>Quand décider ensemble ?</em>
          </div>
        </div>
      </section>

      {/* RITUALS GRID */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-slate-900 mb-8 flex items-center gap-2">
          <Repeat className="w-6 h-6 text-slate-700" />
          Deux rituels à essayer
        </h2>

        <div className="grid gap-6">
          {RITUALS.map((ritual) => (
            <a
              key={ritual.title}
              href={ritual.href}
              className={`group block p-6 rounded-2xl border ${ritual.color} hover:shadow-md transition-all duration-300`}
            >
              <div className="flex justify-between items-start mb-4">
                <div className="p-3 bg-white rounded-xl shadow-sm group-hover:scale-110 transition-transform">
                  {ritual.icon}
                </div>
                <ArrowRight className="w-5 h-5 text-slate-400 group-hover:text-slate-900 transition-colors" />
              </div>

              <h3 className="text-xl font-bold text-slate-900 mb-1 group-hover:underline decoration-2 underline-offset-4">
                {ritual.title}
              </h3>
              <div className="text-xs font-bold uppercase tracking-wider opacity-60 mb-2 text-slate-700">
                {ritual.subtitle}
              </div>
              <p className="text-slate-700 text-sm leading-relaxed">
                {ritual.desc}
              </p>
            </a>
          ))}
        </div>
      </section>

      {/* NAVIGATION FOOTER */}
      <div className="flex justify-between pt-10 border-t border-slate-200 mt-12">
        <a href="/koali/original/" className="text-slate-500 hover:text-slate-900 font-medium flex items-center gap-2 transition-colors">
          ← Retour à Koali
        </a>
        <a href="/koali/anatomie/" className="text-rose-600 hover:text-rose-800 font-bold flex items-center gap-2 transition-colors">
          Voir l'Anatomie (La Structure) →
        </a>
      </div>

    </main>
  );
}
