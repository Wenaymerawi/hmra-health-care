"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const FAQS = [
  {
    q: "ይህ ገጽ ትክክለኛ የህክምና ምርመራ ይሰጠኛል?",
    a: "አይሰጥም። Hmra Health Care አጠቃላይ የመረጃ ምንጭ ብቻ ነው። ትክክለኛ ምርመራ የሚደረገው በሰለጠነ የጤና ባለሙያ ብቻ ነው። ይህ ገጽ የመጀመሪያ አቅጣጫ ለመስጠት እና ወደ ትክክለኛው እርዳታ እንዲደርሱ ለመርዳት የተዘጋጀ ነው።",
  },
  {
    q: "ባህላዊ መድኀኒት ከዘመናዊ መድኀኒት ጋር አብሮ መጠቀም ይቻላል?",
    a: "አንዳንድ ጥምረቶች አደገኛ ሊሆኑ ይችላሉ (ለምሳሌ ደም አያያዥ መድኀኒት ከተወሰኑ ዕፅዋት ጋር)። ከመቀላቀልዎ በፊት ሁልጊዜ ፋርማሲስት ወይም ሀኪም ማማከር አለብዎት።",
  },
  {
    q: "በዚህ ገጽ ላይ ያለው መረጃ ምንጩ ምንድን ነው?",
    a: "እያንዳንዱ የመድኀኒት መረጃ በፋርማሲ ባለሙያ ወይም በባህላዊ ህክምና ተመራማሪ የተገመገመ መሆኑን ለማሳየት 'ምንጭ ማረጋገጫ' የሚል መስክ ተያይዞበታል። ገና ያልተገመገመ መረጃ በግልጽ ይህንኑ ይገልጻል።",
  },
  {
    q: "ወደ ጤና ተቋም ለመድረስ የማይችል ከሆንኩ ምን ማድረግ አለብኝ?",
    a: "በምልክት መለያው ውስጥ 'ቀይ ባንዲራ' ምልክት ከሌለብዎት፣ በቅርብ ወደሚገኝ ጤና ኤክስቴንሽን ሰራተኛ (Health Extension Worker) ወይም የስልክ የጤና ምክር አገልግሎት ማነጋገር ይሞክሩ። ድንገተኛ ምልክት ካለብዎት ግን መዘግየት የለብዎትም።",
  },
  {
    q: "ይህ ድረ-ገጽ ከ Hmra Tech ጋር ምን ግንኙነት አለው?",
    a: "Hmra Health Care ከ Hmra Tech ቤተሰብ የተወለደ፣ ተመሳሳይ የጥራት እና 'We Grow Together' እሴቶችን የሚከተል ፕሮጀክት ነው።",
  },
];

export default function PharmacyCornerPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="max-w-3xl mx-auto px-5 py-14">
      <div className="text-center max-w-xl mx-auto mb-10">
        <h1 className="font-display font-bold text-3xl text-white mb-3">
          የፋርማሲ መድረክ
        </h1>
        <p className="text-white/60 text-sm leading-relaxed">
          በፋርማሲ ባለሙያዎች የተገመገሙ ተደጋግመው የሚነሱ ጥያቄዎች።
        </p>
      </div>

      <div className="space-y-3">
        {FAQS.map((item, i) => (
          <div
            key={i}
            className="rounded-lg border border-white/10 bg-navy-900/50 overflow-hidden"
          >
            <button
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
              className="w-full flex items-center justify-between gap-3 px-5 py-4 text-right"
            >
              <span className="text-white font-medium text-sm">{item.q}</span>
              <ChevronDown
                size={18}
                className={`shrink-0 text-gold-400 transition-transform ${
                  openIndex === i ? "rotate-180" : ""
                }`}
              />
            </button>
            {openIndex === i && (
              <div className="px-5 pb-4 text-white/60 text-sm leading-relaxed">
                {item.a}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
