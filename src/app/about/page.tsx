import { HeartHandshake, ShieldCheck, Users, Wifi } from "lucide-react";

export const metadata = {
  title: "ስለ እኛ | Hmra Health Care",
};

export default function AboutPage() {
  return (
    <section className="max-w-3xl mx-auto px-5 py-14">
      <div className="text-center max-w-xl mx-auto mb-12">
        <p className="text-gold-400 text-sm font-semibold mb-3">Hmra Tech ቤተሰብ</p>
        <h1 className="font-display font-bold text-3xl text-white mb-4">
          ስለ Hmra Health Care
        </h1>
        <p className="text-white/70 text-sm leading-relaxed">
          &ldquo;We Grow Together&rdquo; የሚለውን የHmra Tech መርህ ተከትሎ የተወለደ፣ ኢትዮጵያ ውስጥ ላሉ
          ሰዎች ተደራሽ የሆነ የመጀመሪያ-ደረጃ የጤና መረጃ ለማቅረብ የተዘጋጀ መድረክ ነው።
        </p>
      </div>

      <div className="grid sm:grid-cols-2 gap-5 mb-12">
        <ValueCard
          icon={<Users size={20} />}
          title="ለሁሉም ተደራሽ"
          desc="ወደ ህክምና ተቋም መድረስ አስቸጋሪ ለሆነባቸው አካባቢዎች ታስቦ የተዘጋጀ፣ ሙሉ በሙሉ በአማርኛ የቀረበ ይዘት።"
        />
        <ValueCard
          icon={<Wifi size={20} />}
          title="ቀላል እና ፈጣን"
          desc="ኢንተርኔት በዝግታ በሚሰራባቸው ቦታዎችም በቀላሉ እንዲከፈት ቀላል (lightweight) ሆኖ የተገነባ።"
        />
        <ValueCard
          icon={<ShieldCheck size={20} />}
          title="ግልጽ ምንጭ"
          desc="እያንዳንዱ የመድኀኒት መረጃ ማን እንደገመገመው (ፋርማሲስት ወይም የባህላዊ ህክምና ተመራማሪ) ግልጽ ያደርጋል።"
        />
        <ValueCard
          icon={<HeartHandshake size={20} />}
          title="ሙያዊ ወሰን የሚያከብር"
          desc="ይህ መድረክ የባለሙያ ሀኪምን ቦታ ለመተካት ሳይሆን ወደ ትክክለኛው እርዳታ በፍጥነት ለመምራት ነው የተሰራው።"
        />
      </div>

      <div className="rounded-xl border border-gold-500/20 bg-navy-900/50 p-6">
        <h2 className="text-white font-semibold text-lg mb-3">
          የይዘት አረጋገጫ ሂደት (Content Verification)
        </h2>
        <p className="text-white/70 text-sm leading-relaxed mb-3">
          በዚህ መድረክ ላይ የሚቀርበው እያንዳንዱ የመድኀኒት ወይም የባህላዊ ህክምና መረጃ ከመታተሙ በፊት
          በፈቃድ ባለው ፋርማሲስት ወይም በታወቀ የባህላዊ ህክምና ተመራማሪ/ተቋም መገምገም አለበት። እስካሁን
          ባልተገመገሙ ይዘቶች ላይ ይህ በግልጽ ተለይቶ ይታያል፣ እና እነዚያ ይዘቶች ወደ ጥቅም ላይ
          ከመዋላቸው በፊት ግምገማ ይጠብቃሉ።
        </p>
        <p className="text-white/50 text-xs leading-relaxed">
          ይህ ገጽ የክፍት ምንጭ (open source) ፕሮጀክት ሲሆን በ GitHub ላይ ይገኛል። የጤና
          ባለሙያ ከሆኑ እና ይዘት መገምገም ወይም ማበርከት ቢፈልጉ ማነጋገር ይችላሉ።
        </p>
      </div>
    </section>
  );
}

function ValueCard({
  icon,
  title,
  desc,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
}) {
  return (
    <div className="rounded-xl border border-white/10 bg-navy-900/40 p-5">
      <span className="grid place-items-center w-9 h-9 rounded-lg bg-gold-500/10 text-gold-400 mb-3">
        {icon}
      </span>
      <h3 className="text-white font-semibold text-sm mb-1.5">{title}</h3>
      <p className="text-white/60 text-xs leading-relaxed">{desc}</p>
    </div>
  );
}
