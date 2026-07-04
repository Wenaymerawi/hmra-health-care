// ማሳሰቢያ፡ እዚህ ያለው መረጃ ሁሉ አጠቃላይ (general) እንጂ የተወሰነ መጠን (dosage) ወይም
// የግል ማዘዣ (prescription) አይደለም። እያንዳንዱ entry "reviewedBy" የሚል መስክ አለው —
// ይህ በእውነተኛው ፕሮጀክት ላይ በፋርማሲ ባለሙያ ወይም በባህላዊ ህክምና ተመራማሪ ስም/ተቋም
// መሞላት አለበት እንጂ ባዶ ሆኖ መታተም የለበትም።

export type TreatmentCategory = {
  id: string;
  symptomArea: string; // ለምሳሌ "ራስ ምታት"
  modern: {
    generalInfo: string;
    cautions: string[];
    reviewedBy: string; // TODO: ፋርማሲስት ስም/ፍቃድ ቁጥር ይሙሉ
  };
  traditional: {
    remedy: string;
    generalInfo: string;
    cautions: string[];
    reviewedBy: string; // TODO: የባህላዊ ህክምና ተመራማሪ/ተቋም ስም ይሙሉ
  };
};

export const TREATMENT_CATEGORIES: TreatmentCategory[] = [
  {
    id: "headache",
    symptomArea: "ቀላል ራስ ምታት",
    modern: {
      generalInfo:
        "ለቀላል ራስ ምታት በአጠቃላይ ያለሀኪም ትዕዛዝ የሚገዙ የህመም ማስታገሻዎች (analgesics) ጥቅም ላይ ይውላሉ። ትክክለኛውን ዓይነት እና መጠን ከፋርማሲስት ወይም ከመድኀኒት ማሸጊያው መመሪያ ማረጋገጥ ያስፈልጋል።",
      cautions: [
        "ከ3 ቀናት በላይ ከቀጠለ ወይም ከተደጋገመ ወደ ጤና ባለሙያ ይሂዱ",
        "ከሌላ መድኀኒት ጋር አብሮ ከመውሰድዎ በፊት ፋርማሲስት ያማክሩ",
      ],
      reviewedBy: "TODO: በፋርማሲስት ይገምገም",
    },
    traditional: {
      remedy: "ዝንጅብል ሻይ",
      generalInfo:
        "ዝንጅብል በባህላዊ አጠቃቀም ለማቅለሽለሽ እና ለቀላል ምቾት ማጣት ይታወቃል። እንደ ሻይ ተፈልቶ ይጠጣል።",
      cautions: [
        "ደም አያያዥ መድኀኒት (blood thinner) የሚወስዱ ሰዎች ከመጠቀማቸው በፊት ሀኪም ያማክሩ",
        "ህመሙ ከባድ ወይም ድንገተኛ ከሆነ በባህላዊ መፍትሄ ብቻ አይታመኑ",
      ],
      reviewedBy: "TODO: በባህላዊ ህክምና ተመራማሪ ይገምገም",
    },
  },
  {
    id: "cold_cough",
    symptomArea: "ተራ ጉንፋን / ሳል",
    modern: {
      generalInfo:
        "ለተራ ጉንፋን ምልክቶች (ንፍጥ፣ ማስነጠስ) በአጠቃላይ ያለሀኪም ትዕዛዝ የሚገዙ የጉንፋን ማስታገሻዎች አሉ። ፋርማሲስት እንደየምልክትዎ ተገቢውን ይመክርዎታል።",
      cautions: [
        "ትኩሳት ከ3 ቀናት በላይ ከቆየ የባለሙያ ምርመራ ያስፈልጋል",
        "የትንፋሽ ማጠር ካለ ወዲያውኑ ወደ ጤና ተቋም ይሂዱ",
      ],
      reviewedBy: "TODO: በፋርማሲስት ይገምገም",
    },
    traditional: {
      remedy: "ነጭ ሽንኩርት እና ማር",
      generalInfo:
        "ነጭ ሽንኩርት እና ማር በባህላዊ አጠቃቀም ለጉሮሮ ማቃጠል እና ለቀላል ሳል ማስታገሻነት ይጠቅማሉ ተብሎ ይታመናል።",
      cautions: [
        "ከ1 ዓመት በታች ላሉ ህጻናት ማር መስጠት የለብዎትም",
        "ሳል ከ2 ሳምንት በላይ ከቀጠለ ምርመራ ያድርጉ",
      ],
      reviewedBy: "TODO: በባህላዊ ህክምና ተመራማሪ ይገምገም",
    },
  },
  {
    id: "stomach",
    symptomArea: "ቀላል የሆድ ቁርጠት",
    modern: {
      generalInfo:
        "ለቀላል የምግብ አለመንሸራሸር ወይም የሆድ ቁርጠት አጠቃላይ የፀረ-አሲድ (antacid) ወይም ፀረ-ጋዝ ምርቶች ይገኛሉ። ትክክለኛ ምርጫ ከፋርማሲስት ጋር ይማከሩ።",
      cautions: [
        "ከባድ ህመም፣ ትውከት ውስጥ ደም ወይም ጥቁር ርጩት ካለ ወዲያውኑ ሀኪም ይጎብኙ",
      ],
      reviewedBy: "TODO: በፋርማሲስት ይገምገም",
    },
    traditional: {
      remedy: "ናኑግ / ጤና አዳም ሻይ",
      generalInfo:
        "አንዳንድ የባህል ዕፅዋት ለሆድ ምቾት ማጣት በአካባቢው ባህል ውስጥ ይጠቀማሉ። ውጤታማነታቸው በምርምር ሙሉ በሙሉ ያልተረጋገጠ ሊሆን ስለሚችል በጥንቃቄ ይያዙ።",
      cautions: [
        "እርጉዝ ወይም የሚያጠቡ እናቶች ከመጠቀማቸው በፊት ባለሙያ ያማክሩ",
        "ህመሙ ከተባባሰ ወዲያውኑ ወደ ጤና ተቋም ይሂዱ",
      ],
      reviewedBy: "TODO: በባህላዊ ህክምና ተመራማሪ ይገምገም",
    },
  },
];
