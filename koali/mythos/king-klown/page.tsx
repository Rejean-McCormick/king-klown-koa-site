import {
  Crown,
  Drama,
  Sparkles,
  PenTool,
  Fingerprint,
  ShieldAlert,
  ArrowRight,
  BookOpen
} from 'lucide-react';

export const metadata = {
  title: "King Klown — Le passeur masqué",
  description: "Comment King Klown donne corps aux idées de kOA en les mettant en scène.",
};

const LAWS = [
  {
    title: "1. Ne pas mentir sur la mécanique",
    desc: "La métaphore doit éclairer, pas falsifier. Si une analogie est faible, on l'admet avec humilité. Le mythe n'est pas un maquillage, c'est une lentille."
  },
  {
    title: "2. Ne pas tuer l'étrangeté",
    desc: "Une architecture sans mystère devient une prison. Le monde est plus vaste que ses schémas. King Klown préserve la part d'ombre nécessaire à la vie."
  },
  {
    title: "3. Toujours revenir à l'expérience",
    desc: "Si une idée ne peut pas être ressentie, elle ne peut pas guider. L'architecture doit rester 'humaine-lisible' et ancrée dans le vécu."
  }
];

export default function KingKlownPage() {
  return (
    <main className="max-w-4xl mx-auto px-6 py-12">

      {/* HEADER */}
      <div className="mb-16 border-b border-gray-200 pb-8">
        <div className="flex items-center gap-4 mb-4">
          <div className="p-3 bg-amber-100 rounded-2xl">
            <Crown className="w-10 h-10 text-amber-700" />
          </div>
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-slate-900">
            King Klown
          </h1>
        </div>

        <p className="text-xl text-slate-600 max-w-3xl leading-relaxed">
          Imagine la scène. Deux voisins se disputent un bout de terre. L’un y voit un verger, l’autre un potager.
          King Klown entre en scène, une botte pleine de boue. <strong>Qui se souvient de la dernière crue ?</strong>
        </p>

        <div className="mt-8 bg-slate-900 text-amber-50 p-6 rounded-lg border-l-4 border-amber-500 shadow-xl">
          <div className="flex items-center gap-2 mb-2 text-amber-500 font-bold uppercase tracking-widest text-xs">
            <Sparkles className="w-4 h-4" />
            La question du passeur
          </div>
          <p className="font-serif italic text-lg">
            Que devient une idée quand on la met à l’épreuve ?
          </p>
        </div>
      </div>

      {/* THE DISTINCTION (CRITICAL) */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-2">
          <ShieldAlert className="w-6 h-6 text-red-600" />
          L’auteur et le personnage
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="p-6 bg-slate-50 border border-slate-200 rounded-xl">
            <h3 className="font-bold text-slate-900 mb-2 flex items-center gap-2">
              <Fingerprint className="w-5 h-5 text-slate-500" />
              Réjean McCormick
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Réjean McCormick crée le personnage de King Klown. Dans Koali, il prête aux systèmes de kOA les organes d’un être vivant.
            </p>
            <a href="/koali/anatomie/" className="text-xs font-bold text-primary mt-4 inline-block hover:underline">
              Explorer l’anatomie →
            </a>
          </div>

          <div className="p-6 bg-amber-50 border border-amber-200 rounded-xl">
            <h3 className="font-bold text-amber-900 mb-2 flex items-center gap-2">
              <Drama className="w-5 h-5 text-amber-700" />
              King Klown sur scène
            </h3>
            <p className="text-sm text-amber-800 leading-relaxed">
              Le clown déplace le débat. La boue au fond de sa botte rend soudain visible ce que les deux voisins avaient oublié de demander. À eux de vérifier où l’eau s’accumule.
            </p>
          </div>
        </div>
      </section>

      {/* PERSONA & ROLE */}
      <section className="mb-16 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 mb-4 flex items-center gap-2">
            <Drama className="w-6 h-6 text-purple-600" />
            Le Masque comme Instrument
          </h2>
          <div className="prose prose-slate text-slate-600">
            <p>
              King Klown apparaît comme une présence trop grande pour une seule réalité : visage maquillé, traits exagérés, manteau fluide aux motifs fractals.
            </p>
            <p>
              Ce n'est pas du décor. C'est une doctrine : <strong>le masque n'est pas un mensonge</strong>. C'est un outil pour contenir l'infini dans une figure reconnaissable. Il incarne le "Chaos Guidé" : sagesse stratégique, ludisme grave, et maîtrise de la dualité.
            </p>
          </div>
        </div>

        <div className="bg-slate-50 p-8 rounded-2xl border border-slate-200">
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-6">
            Du récit à l’action
          </h3>
          <ul className="space-y-4">
            <li className="flex gap-3">
              <div className="mt-1 min-w-4 min-h-4 w-4 h-4 rounded-full bg-slate-300 flex items-center justify-center text-[10px] font-bold text-white">1</div>
              <p className="text-sm text-slate-700">Rendre l'architecture <strong>vivante</strong> et mémorable.</p>
            </li>
            <li className="flex gap-3">
              <div className="mt-1 min-w-4 min-h-4 w-4 h-4 rounded-full bg-slate-300 flex items-center justify-center text-[10px] font-bold text-white">2</div>
              <p className="text-sm text-slate-700">Mettre une idée à l’épreuve d’une <strong>situation</strong>.</p>
            </li>
            <li className="flex gap-3">
              <div className="mt-1 min-w-4 min-h-4 w-4 h-4 rounded-full bg-slate-300 flex items-center justify-center text-[10px] font-bold text-white">3</div>
              <p className="text-sm text-slate-700">Rendre la parole à celles et ceux qui vont agir.</p>
            </li>
          </ul>
        </div>
      </section>

      {/* THE THREE LAWS */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold text-slate-900 mb-8 flex items-center gap-2">
          <BookOpen className="w-6 h-6 text-indigo-600" />
          Les trois engagements de Koali
        </h2>
        <div className="grid gap-4">
          {LAWS.map((law) => (
            <div key={law.title} className="p-6 bg-white border border-slate-200 rounded-xl">
              <h3 className="text-lg font-bold text-slate-900 mb-2">{law.title}</h3>
              <p className="text-slate-600 text-sm">{law.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* NAVIGATION FOOTER */}
      <div className="flex justify-between pt-10 border-t border-slate-200 mt-12">
        <a href="/koali/mythos/" className="text-slate-500 hover:text-slate-900 font-medium flex items-center gap-2 transition-colors">
          ← Retour au Mythe
        </a>
        <a href="/koali/mythos/promethee/" className="text-orange-600 hover:text-orange-800 font-bold flex items-center gap-2 transition-colors">
          Découvrir Prométhée (Le Feu Volé) →
        </a>
      </div>

    </main>
  );
}
