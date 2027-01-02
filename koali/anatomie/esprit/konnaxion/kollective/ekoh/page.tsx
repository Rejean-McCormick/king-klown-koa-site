import {
  Fingerprint,
  Hourglass,
  Scale,
  Activity,
  ShieldAlert,
  ArrowRight
} from 'lucide-react';

export const metadata = {
  title: "EkoH — La mémoire des contributions",
  description: "Comment reconnaître les compétences utiles à une question collective à partir des contributions de chacun.",
};

const SERVICES = [
  {
    title: "Reconnaître une contribution",
    desc: "Qui a relevé les niveaux d’eau ? Qui a vérifié les mesures ? Nommer chaque contribution permet de reconnaître le travail accompli.",
    icon: <Activity className="w-5 h-5 text-emerald-600" />,
    color: "bg-emerald-50 border-emerald-200"
  },
  {
    title: "Situer l’expérience dans le temps",
    desc: "La rivière a changé de cours depuis le dernier relevé. La date aide à juger si l’observation reste pertinente pour le projet actuel.",
    icon: <Hourglass className="w-5 h-5 text-amber-600" />,
    color: "bg-amber-50 border-amber-200"
  },
  {
    title: "Préciser le domaine",
    desc: "Une riveraine connaît les accès inondés. Un ingénieur connaît la résistance des matériaux. Le comité peut faire appel à chacun pour la question qui relève de son expérience.",
    icon: <Scale className="w-5 h-5 text-indigo-600" />,
    color: "bg-indigo-50 border-indigo-200"
  },
  {
    title: "Vérifier les sources",
    desc: "Les participants peuvent confronter un témoignage aux relevés de terrain et demander des précisions sur les conditions de l’observation.",
    icon: <ShieldAlert className="w-5 h-5 text-rose-600" />,
    color: "bg-rose-50 border-rose-200"
  }
];

export default function EkohPage() {
  return (
    <main className="max-w-4xl mx-auto px-6 py-12">

      {/* HEADER */}
      <div className="mb-16 border-b border-gray-200 pb-8">
        <div className="flex items-center gap-4 mb-4">
          <div className="p-3 bg-amber-100 rounded-2xl">
            <Fingerprint className="w-10 h-10 text-amber-700" />
          </div>
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-slate-900">
            EkoH
          </h1>
        </div>

        <p className="text-xl text-slate-600 max-w-3xl leading-relaxed">
          Qui connaît les crues de la rivière ? EkoH aide à repérer les personnes dont les contributions éclairent cette question. Dans Koali, c’est la <strong>mémoire de l’expérience</strong> de la communauté.
        </p>

        <div className="mt-8 bg-amber-50 border-l-4 border-amber-500 p-6 rounded-r-lg">
          <strong className="block text-amber-800 font-bold uppercase tracking-widest text-xs mb-2">
            Dans le récit
          </strong>
          <p className="text-slate-800 italic">
            « Sur la pierre du pont, l’eau a laissé une ligne. Dans la mémoire du village, il reste le nom de celle qui l’a mesurée. »
          </p>
        </div>
      </div>

      <section className="bg-slate-900 text-slate-300 p-8 rounded-2xl mb-16 border border-slate-700 shadow-xl relative overflow-hidden">
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-6">
            <Hourglass className="w-6 h-6 text-amber-400" />
            <h2 className="text-2xl font-bold text-white">La mémoire du terrain</h2>
          </div>
          <p className="mb-6 leading-relaxed text-lg font-light">
            Le comité étudie deux tracés pour un pont. Une riveraine a relevé les niveaux d’eau au printemps. Ses observations permettent de poser une question précise sur chaque tracé.
          </p>
          <div className="grid sm:grid-cols-2 gap-4 text-sm">
            <div className="p-4 bg-slate-800/50 rounded-lg border border-slate-700">
              <strong className="block text-amber-400 mb-1">Le pont direct</strong>
              La route d’accès reste-t-elle praticable pendant la crue ?
            </div>
            <div className="p-4 bg-slate-800/50 rounded-lg border border-slate-700">
              <strong className="block text-amber-400 mb-1">Le pont en amont</strong>
              Quels quartiers pourraient encore rejoindre la rive opposée ?
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES GRID */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-slate-900 mb-8">Ce qui donne du sens à une contribution</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {SERVICES.map((srv) => (
            <div key={srv.title} className={`p-6 rounded-xl border ${srv.color} hover:shadow-md transition-all`}>
              <div className="flex items-start gap-4">
                <div className="p-2 bg-white rounded-lg shadow-sm h-fit">
                  {srv.icon}
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 mb-1">{srv.title}</h3>
                  <p className="text-slate-700 text-sm leading-relaxed">
                    {srv.desc}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-amber-50 p-6 rounded-xl border border-amber-100 mb-16">
        <h3 className="text-amber-900 font-bold mb-2">De l’expérience à l’avis éclairé</h3>
        <p className="text-amber-800">
          Dans SmartVote, l’expérience pertinente peut éclairer une lecture consultative des appuis. Les participants conservent leurs droits et le groupe décide selon ses propres règles.
        </p>
      </section>

      {/* NAVIGATION FOOTER */}
      <div className="flex justify-between pt-10 border-t border-slate-200 mt-12">
        <a href="/koali/anatomie/esprit/konnaxion/kollective/" className="text-slate-500 hover:text-slate-900 font-medium flex items-center gap-2 transition-colors">
          ← Retour à Kollective
        </a>
        <a href="/koali/anatomie/esprit/konnaxion/kollective/smart-vote/" className="text-indigo-600 hover:text-indigo-800 font-bold flex items-center gap-2 transition-colors">
          Voir SmartVote (Le Jugement) →
        </a>
      </div>

    </main>
  );
}
