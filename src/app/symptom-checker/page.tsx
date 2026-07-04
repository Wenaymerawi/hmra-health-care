import SymptomCheckerForm from "./SymptomCheckerForm";

export const metadata = {
  title: "ምልክት መለያ | Hmra Health Care",
};

export default function SymptomCheckerPage() {
  return (
    <section className="max-w-6xl mx-auto px-5 py-14">
      <div className="text-center max-w-xl mx-auto mb-12">
        <h1 className="font-display font-bold text-3xl text-white mb-3">
          የምልክት መለያ
        </h1>
        <p className="text-white/60 text-sm leading-relaxed">
          አራት ቀላል ጥያቄዎችን በመመለስ የመጀመሪያ አቅጣጫ ያግኙ። ይህ መሳሪያ ምርመራ አያደርግም —
          ወደ ትክክለኛው ቀጣይ እርምጃ ብቻ ይመራዎታል።
        </p>
      </div>
      <SymptomCheckerForm />
    </section>
  );
}
