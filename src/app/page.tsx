import Link from "next/link";
import { Stethoscope, Leaf, MessageCircleQuestion, ArrowLeft, Search, FlaskConical } from "lucide-react";

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="motif-bg border-b border-gold-500/10">
        <div className="max-w-6xl mx-auto px-5 py-20 md:py-28">
          <p className="text-gold-400 text-sm font-semibold tracking-wide mb-4">
            Hmra Tech ቤተሰብ አካል
          </p>
          <h1 className="font-display font-bold text-4xl md:text-6xl leading-tight text-white max-w-3xl">
            Hmra Health Care
            <span className="block text-gold-400 mt-2">የጤና መረጃ በደጃፍዎ</span>
          </h1>
          <p className="mt-6 text-white/70 text-lg max-w-2xl leading-relaxed">
            ወደ ህክምና ተቋም ለመድረስ አስቸጋሪ በሆነበት ቦታ ሆነው እንኳን፣ ምልክትዎን ገልጸው የመጀመሪያ
            አቅጣጫ ያግኙ፣ ዘመናዊና ባህላዊ አጠቃላይ የጤና መረጃን በአንድ ቦታ ይመልከቱ።
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <Link
              href="/symptom-checker"
              className="inline-flex items-center gap-2 bg-gold-500 text-navy-950 font-semibold px-6 py-3 rounded-lg hover:bg-gold-400 transition-colors"
            >
              ምልክትዎን ይግለጹ
              <ArrowLeft size={18} className="rotate-180" />
            </Link>
            <Link
              href="/treatment-hub"
              className="inline-flex items-center gap-2 border border-white/20 text-white px-6 py-3 rounded-lg hover:border-gold-500/50 hover:text-gold-400 transition-colors"
            >
              <Search size={18} />
              መድኀኒት መረጃ ፈልግ
            </Link>
          </div>
        </div>
      </section>

      {/* Triage explainer — the signature interactive idea, previewed here */}
      <section className="max-w-6xl mx-auto px-5 py-16">
        <h2 className="font-display font-bold text-2xl md:text-3xl text-white gold-underline pb-3 mb-10">
          እንዴት ይሰራል?
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          <StepCard
            step="1"
            title="ምልክትዎን ያስገቡ"
            desc="የት እንደሚያምዎት፣ ለምን ያህል ጊዜ እንደቆየ እና ምን ያህል ክብደት እንዳለው ይመልሱ።"
          />
          <StepCard
            step="2"
            title="የክብደት ደረጃ ይለያል"
            desc="ስርዓቱ ምላሾችዎን መሰረት አድርጎ ቀላል፣ መካከለኛ ወይም አስቸኳይ ደረጃ ላይ ይመድባል — ሳይመረምር።"
          />
          <StepCard
            step="3"
            title="ተገቢ አቅጣጫ ያገኛሉ"
            desc="ራስን ማከሚያ አጠቃላይ መረጃ፣ ወይም ወደ ጤና ተቋም በአስቸኳይ የመሄድ ማሳሰቢያ ይቀርብልዎታል።"
          />
        </div>
      </section>

      {/* Feature grid */}
      <section className="bg-navy-900/60 border-y border-white/5">
        <div className="max-w-6xl mx-auto px-5 py-16 grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <FeatureCard
            icon={<Stethoscope size={22} />}
            title="የምልክት መለያ"
            desc="ቀላል ጥያቄዎችን በመመለስ የመጀመሪያ አቅጣጫ ያግኙ።"
            href="/symptom-checker"
          />
          <FeatureCard
            icon={<Leaf size={22} />}
            title="ዘመናዊ እና ባህላዊ መረጃ"
            desc="ለራስ ማከሚያ የሚሆኑ መድኀኒቶች እና የታወቁ ባህላዊ መፍትሄዎች፣ ምንጭ ከነሱ ጋር።"
            href="/treatment-hub"
          />
          <FeatureCard
            icon={<FlaskConical size={22} />}
            title="የላብራቶሪ መመሪያ"
            desc="ምርመራ ካደረጉ በኋላ ውጤቶች በአጠቃላይ ምን ማለት እንደሆኑ ይረዱ።"
            href="/lab-guide"
          />
          <FeatureCard
            icon={<MessageCircleQuestion size={22} />}
            title="የፋርማሲ መድረክ"
            desc="ተደጋግመው የሚነሱ ጥያቄዎች በፋርማሲ ባለሙያዎች የተገመገሙ።"
            href="/pharmacy-corner"
          />
        </div>
      </section>
    </>
  );
}

function StepCard({ step, title, desc }: { step: string; title: string; desc: string }) {
  return (
    <div className="rounded-xl border border-white/10 p-6 bg-navy-900/40">
      <span className="font-display text-3xl text-gold-500/40 font-bold">{step}</span>
      <h3 className="text-white font-semibold text-lg mt-3 mb-2">{title}</h3>
      <p className="text-white/60 text-sm leading-relaxed">{desc}</p>
    </div>
  );
}

function FeatureCard({
  icon,
  title,
  desc,
  href,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
  href: string;
}) {
  return (
    <Link
      href={href}
      className="group rounded-xl border border-white/10 p-6 bg-navy-950 hover:border-gold-500/40 transition-colors"
    >
      <span className="grid place-items-center w-10 h-10 rounded-lg bg-gold-500/10 text-gold-400 mb-4 group-hover:bg-gold-500/20 transition-colors">
        {icon}
      </span>
      <h3 className="text-white font-semibold text-lg mb-2">{title}</h3>
      <p className="text-white/60 text-sm leading-relaxed">{desc}</p>
    </Link>
  );
}
