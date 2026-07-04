import TreatmentHub from "./TreatmentHub";

export const metadata = {
  title: "የመድኀኒት መረጃ | Hmra Health Care",
};

export default function TreatmentHubPage() {
  return (
    <section className="max-w-4xl mx-auto px-5 py-14">
      <div className="text-center max-w-xl mx-auto mb-10">
        <h1 className="font-display font-bold text-3xl text-white mb-3">
          የመድኀኒት መረጃ
        </h1>
        <p className="text-white/60 text-sm leading-relaxed">
          ዘመናዊ እና ባህላዊ አጠቃላይ መረጃ፣ ምንጭ እና ጥንቃቄ ጋር። ይህ መረጃ የግል ማዘዣ
          (prescription) አይደለም — መጠን እና ተስማሚነት ሁልጊዜ ከፋርማሲስት ወይም ከሀኪም ጋር
          ያረጋግጡ።
        </p>
      </div>
      <TreatmentHub />
    </section>
  );
}
