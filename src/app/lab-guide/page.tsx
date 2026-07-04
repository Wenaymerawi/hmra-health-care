import { LAB_TESTS } from "@/lib/labGuide";
import { FlaskConical, ShieldAlert } from "lucide-react";

export const metadata = {
  title: "የላብራቶሪ ውጤት መመሪያ | Hmra Health Care",
};

export default function LabGuidePage() {
  return (
    <section className="max-w-3xl mx-auto px-5 py-14">
      <div className="text-center max-w-xl mx-auto mb-8">
        <h1 className="font-display font-bold text-3xl text-white mb-3">
          የላብራቶሪ ውጤት መመሪያ
        </h1>
        <p className="text-white/60 text-sm leading-relaxed">
          ላብራቶሪ ወይም ሌላ ምርመራ ካደረጉ በኋላ፣ ተለምዷዊ ምርመራዎች ምን እንደሚያሳዩ በአጠቃላይ
          ለመረዳት የሚረዳ መረጃ።
        </p>
      </div>

      <div className="flex items-start gap-3 rounded-xl border border-clay-500/40 bg-clay-500/10 p-5 mb-10">
        <ShieldAlert className="text-clay-500 shrink-0 mt-0.5" size={22} />
        <p className="text-sm text-white/80 leading-relaxed">
          <strong className="text-white">አስፈላጊ፦</strong> ይህ ገጽ የግል የምርመራ
          ውጤትዎን አይተረጉምም እና የመድኀኒት ውሳኔ አይሰጥም። እያንዳንዱ ውጤት ከሌላ ውጤት፣ ከምልክቶችዎ
          እና ከታሪክዎ ጋር ተዳምሮ በሰለጠነ ባለሙያ ብቻ ነው በትክክል የሚተነተነው። ውጤትዎን ሁልጊዜ
          ወደ ላከዎት ወይም ወደ አቅራቢያዎ ሐኪም/ጤና ባለሙያ ይዘው ይሂዱ።
        </p>
      </div>

      <div className="grid gap-5">
        {LAB_TESTS.map((test) => (
          <div
            key={test.id}
            className="rounded-xl border border-white/10 bg-navy-900/50 p-6"
          >
            <div className="flex items-center gap-3 mb-3">
              <span className="grid place-items-center w-9 h-9 rounded-lg bg-gold-500/10 text-gold-400 shrink-0">
                <FlaskConical size={18} />
              </span>
              <h2 className="text-white font-semibold text-base">
                {test.name}
              </h2>
            </div>

            <p className="text-white/70 text-sm leading-relaxed mb-3">
              <span className="text-gold-400 font-medium">ምን ይመረምራል፦</span>{" "}
              {test.whatItChecks}
            </p>

            <p className="text-white/70 text-sm leading-relaxed mb-3">
              <span className="text-gold-400 font-medium">
                ስለ ውጤት አጠቃላይ ግንዛቤ፦
              </span>{" "}
              {test.generalMeaning}
            </p>

            <div className="bg-sage-500/10 border border-sage-500/30 rounded-lg p-3">
              <p className="text-white/70 text-xs leading-relaxed">
                <span className="text-sage-500 font-semibold">ቀጣይ እርምጃ፦</span>{" "}
                {test.nextStep}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
