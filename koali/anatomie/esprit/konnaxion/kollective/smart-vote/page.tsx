import {
  Vote,
  Scale,
  Calculator,
  GitPullRequest,
  Target,
  ArrowRight
} from 'lucide-react';

export const metadata = {
  title: "SmartVote — Le Jugement",
  description: "Comparer la participation et les avis éclairés avant une décision collective.",
};

const MECHANICS = [
  {
    title: "La participation",
    subtitle: "Qui soutient quel projet ?",
    desc: "Dans la première lecture, chaque participation compte autant. Le groupe voit comment les appuis se répartissent entre les deux tracés.",
    icon: <Scale className="w-5 h-5 text-indigo-600" />,
    color: "bg-indigo-50 border-indigo-200"
  },
  {
    title: "L’avis éclairé",
    subtitle: "Que nous apprend le terrain ?",
    desc: "La seconde lecture tient compte de l’expérience pertinente pour cette question. Les relevés de crue et les témoignages des riverains peuvent éclairer le choix.",
    icon: <Calculator className="w-5 h-5 text-rose-600" />,
    color: "bg-rose-50 border-rose-200"
  },
  {
    title: "La décision",
    subtitle: "Qui a le mandat de choisir ?",
    desc: "Les personnes habilitées suivent la procédure du groupe. Elles peuvent demander une étude complémentaire avant de décider et consigner leurs raisons dans Konnaxion.",
    icon: <GitPullRequest className="w-5 h-5 text-emerald-600" />,
    color: "bg-emerald-50 border-emerald-200"
  }
];

export default function SmartVotePage() {
  return (
    <main className="max-w-4xl mx-auto px-6 py-12">

      {/* HEADER */}
      <div className="mb-16 border-b border-gray-200 pb-8">
        <div className="flex items-center gap-4 mb-4">
          <div className="p-3 bg-indigo-100 rounded-2xl">
            <Vote className="w-10 h-10 text-indigo-700" />
          </div>
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-slate-900">
            SmartVote
          </h1>
        </div>

        <p className="text-xl text-slate-600 max-w-3xl leading-relaxed">
          Deux tracés pour un pont. Le plus court attire la majorité. Pourtant, les personnes qui connaissent les crues du printemps préfèrent le passage en amont. <strong>SmartVote</strong> permet de comparer ces deux lectures avant que le groupe décide.
        </p>

        <div className="mt-8 bg-indigo-50 border-l-4 border-indigo-500 p-6 rounded-r-lg">
          <strong className="block text-indigo-800 font-bold uppercase tracking-widest text-xs mb-2">
            Dans le récit
          </strong>
          <p className="text-slate-800 italic">
            « Quand la rivière monte, quel chemin reste ouvert ? » demande King Klown. Sur la carte, sa main suit le tracé. Sur la berge, sa botte retrouve la marque de la dernière crue.
          </p>
        </div>
      </div>

      <section className="bg-slate-900 text-slate-300 p-8 rounded-2xl mb-16 border border-slate-700 shadow-xl">
        <div className="flex items-center gap-3 mb-6">
          <Target className="w-6 h-6 text-indigo-400" />
          <h2 className="text-2xl font-bold text-white">Deux lectures du même choix</h2>
        </div>
        <p className="mb-4 leading-relaxed">
          Dans cette simulation, 61 % des appuis vont au pont direct. Dans la lecture consultative qui tient compte de l’expérience du terrain, 57 % vont au pont en amont.
        </p>
        <p className="mb-6 leading-relaxed">
          Quels accès risquent de disparaître sous l’eau ? La divergence invite le comité à examiner les raisons de chaque choix. La règle de décision appartient au groupe.
        </p>
        <a href="/index.html#scene-smartvote" className="text-indigo-200 font-bold underline">
          Comparer les deux tracés dans la scène de King Klown →
        </a>
      </section>

      <section className="mb-20">
        <h2 className="text-2xl font-bold text-slate-900 mb-8">De la consultation à la décision</h2>
        <div className="grid gap-6">
          {MECHANICS.map((mech) => (
            <div key={mech.title} className={`flex gap-6 p-6 rounded-xl border ${mech.color} hover:shadow-sm transition-all`}>
              <div className="flex-shrink-0 mt-1 p-2 bg-white rounded-lg shadow-sm h-fit">
                {mech.icon}
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900 mb-1">{mech.title}</h3>
                <span className="text-xs font-bold uppercase tracking-wider opacity-60 mb-2 block text-slate-700">
                  {mech.subtitle}
                </span>
                <p className="text-slate-700 leading-relaxed text-sm">
                  {mech.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* NAVIGATION FOOTER */}
      <div className="flex justify-between pt-10 border-t border-slate-200 mt-12">
        <a href="/koali/anatomie/esprit/konnaxion/kollective/ekoh/" className="text-amber-600 hover:text-amber-800 font-bold flex items-center gap-2 transition-colors">
          ← Retour à EkoH
        </a>
        <a href="/koali/anatomie/esprit/konnaxion/keenkonnect/" className="text-emerald-600 hover:text-emerald-800 font-bold flex items-center gap-2 transition-colors">
          Passer à l’action avec KeenKonnect →
        </a>
      </div>

    </main>
  );
}
