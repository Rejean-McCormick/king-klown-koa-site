import {
  Handshake,
  User,
  Shield,
  Mic2,
  Scale,
  ArrowRight,
  Lightbulb,
  Fingerprint
} from 'lucide-react';

export const metadata = {
  title: "Initiation — Les Axiomes",
  description: "Avant les organes, il y a un pacte. Comprendre les lois qui régissent l'organisme Koali.",
};

const AXIOMS = [
  {
    title: "1. Le corps a une peau",
    subtitle: "L’action (Orgo)",
    desc: "Comme un organisme vivant, Koali a une peau. Un signal la traverse. Pour qu’il devienne une tâche, il faut savoir qui peut agir, à quelles conditions et avec quelle responsabilité. C’est le rôle d’Orgo.",
    icon: <Shield className="w-6 h-6 text-emerald-600" />,
    borderColor: "border-emerald-200",
    bgColor: "bg-emerald-50"
  },
  {
    title: "2. Le Langage est un Pont Étroit",
    subtitle: "L’écoute et la voix",
    desc: "La pensée est un réseau (Mesh), mais la parole est une ligne. Parler, c'est aplatir un ciel. SenTient propose une interprétation à vérifier. SemantiK Architect explore le chemin inverse, du sens à la phrase.",
    icon: <Mic2 className="w-6 h-6 text-blue-600" />,
    borderColor: "border-blue-200",
    bgColor: "bg-blue-50"
  },
  {
    title: "3. L'Hésitation est une Force",
    subtitle: "Le Parlement (Konnaxion)",
    desc: "L’instinct réagit, l’humain hésite. Dans Konnaxion, les personnes concernées peuvent confronter leurs raisons avant de décider selon les règles du groupe.",
    icon: <Scale className="w-6 h-6 text-purple-600" />,
    borderColor: "border-purple-200",
    bgColor: "bg-purple-50"
  },
  {
    title: "4. Le 'Je' n'est pas la Machine",
    subtitle: "Le Projecteur",
    desc: "Koali est l’organisme. Tu es la conscience qui le visite. Quand tu dors, le corps continue, mais le « Je » se retire.",
    icon: <Fingerprint className="w-6 h-6 text-amber-600" />,
    borderColor: "border-amber-200",
    bgColor: "bg-amber-50"
  }
];

export default function InitiationPage() {
  return (
    <main className="max-w-5xl mx-auto px-6 py-12">

      {/* HEADER */}
      <div className="mb-16 border-b border-gray-200 pb-8">
        <div className="flex items-center gap-4 mb-4">
          <div className="p-3 bg-slate-100 rounded-2xl">
            <Handshake className="w-10 h-10 text-slate-800" />
          </div>
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-slate-900">
            Initiation
          </h1>
        </div>

        <p className="text-xl text-slate-600 max-w-3xl leading-relaxed">
          Entre dans Koali comme on ouvre le manuel d’un être vivant.
          Chaque organe raconte une fonction de kOA. À toi de choisir où porter ton attention.
        </p>

        <div className="mt-8 bg-slate-50 border-l-4 border-slate-400 p-6 rounded-r-lg">
          <strong className="block text-slate-900 font-bold uppercase tracking-widest text-xs mb-2">
            Le pacte de Koali
          </strong>
          <p className="text-slate-700 italic">
            "Si tu lis Koali comme un inventaire, tu verras des pièces détachées.
            Si tu la lis comme un être, tu verras des lois."
          </p>
        </div>
      </div>

      {/* AXIOMS GRID */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-slate-900 mb-8 flex items-center gap-2">
          <Lightbulb className="w-6 h-6 text-amber-500" />
          Les 4 Axiomes Fondamentaux
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          {AXIOMS.map((axiom) => (
            <div
              key={axiom.title}
              className={`p-6 rounded-xl border ${axiom.borderColor} ${axiom.bgColor}`}
            >
              <div className="flex items-start gap-4">
                <div className="p-3 bg-white rounded-lg shadow-sm">
                  {axiom.icon}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900 mb-1">
                    {axiom.title}
                  </h3>
                  <span className="text-xs font-bold uppercase tracking-wider opacity-60 text-slate-700 block mb-3">
                    {axiom.subtitle}
                  </span>
                  <p className="text-slate-700 text-sm leading-relaxed">
                    {axiom.desc}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* DEEP DIVE: LE JE */}
      <section className="bg-slate-900 text-white p-8 rounded-2xl mb-16 relative overflow-hidden">
        {/* Abstract Background Element */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>

        <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
          <div className="p-4 bg-white/10 rounded-full">
            <User className="w-12 h-12 text-white" />
          </div>
          <div className="flex-1">
            <h2 className="text-2xl font-bold mb-4">Le "Je" : Le Pilote du Système</h2>
            <p className="text-slate-300 mb-6 leading-relaxed">
              Imagine que tu regardes un jardin. Ton voisin voit l’ombre d’un arbre. Toi, tu remarques l’eau au pied du tronc.
              Le « Je » est une <strong>lumière focalisée</strong>. Quand tu la déplaces, la même terre te pose une autre question.
            </p>
            <a
              href="/koali/initiation/le-je/"
              className="inline-flex items-center gap-2 text-white font-bold border-b-2 border-white/30 hover:border-white pb-1 transition-all"
            >
              Comprendre le rôle du Pilote <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* NAVIGATION FOOTER */}
      <div className="flex justify-between pt-10 border-t border-slate-200">
        <a href="/koali/mythos/" className="text-slate-500 hover:text-slate-900 font-medium flex items-center gap-2 transition-colors">
          ← Revenir au Mythe
        </a>
        <a href="/koali/rituels/" className="text-emerald-600 hover:text-emerald-800 font-bold flex items-center gap-2 transition-colors">
          Passer aux rituels →
        </a>
      </div>

    </main>
  );
}
