// ማሳሰቢያ፡ ይህ ፋይል "ምርመራ" (diagnosis) አያደርግም እና የተወሰነ መድኀኒት አይመክርም።
// ስራው የክብደት ደረጃ መለየት (triage) ብቻ ነው — ተጠቃሚውን ወደ ትክክለኛው የመረጃ ወይም
// የእርዳታ አቅጣጫ ለመምራት እንጂ ራሱን ችሎ ለመታመም አይደለም።

export type BodyArea =
  | "head"
  | "chest"
  | "abdomen"
  | "limbs"
  | "skin"
  | "general";

export const BODY_AREAS: { value: BodyArea; label: string }[] = [
  { value: "head", label: "ራስ / ፊት" },
  { value: "chest", label: "ደረት / ትንፋሽ" },
  { value: "abdomen", label: "ሆድ / ወገብ" },
  { value: "limbs", label: "እጅ / እግር / መገጣጠሚያ" },
  { value: "skin", label: "ቆዳ" },
  { value: "general", label: "አጠቃላይ (ትኩሳት፣ ድካም ወዘተ)" },
];

// ቀይ ባንዲራ ምልክቶች — ከነዚህ አንዱ እውነት ከሆነ ወዲያውኑ ወደ ጤና ተቋም መሄድ አለበት
export const RED_FLAGS = [
  { id: "breathing", label: "የትንፋሽ ማጠር ወይም መተንፈስ አስቸጋሪ መሆን" },
  { id: "chest_pain", label: "ከባድ የደረት ህመም ወይም ጫና" },
  { id: "consciousness", label: "የንቃተ ህሊና መቀነስ ወይም መደናገር" },
  { id: "bleeding", label: "የማይቆም ደም መፍሰስ" },
  { id: "severe_pain", label: "የማይቻል ከባድ ህመም (10/10)" },
  { id: "high_fever_infant", label: "በህጻን ላይ ከ3 ቀን በላይ የቆየ ከፍተኛ ትኩሳት" },
  { id: "pregnancy_bleeding", label: "በእርግዝና ወቅት ደም መፍሰስ ወይም ከባድ ህመም" },
  { id: "seizure", label: "መንቀጥቀጥ (seizure)" },
];

export const DURATION_OPTIONS = [
  { value: "hours", label: "ከ24 ሰዓት በታች" },
  { value: "days", label: "2-6 ቀናት" },
  { value: "week_plus", label: "ከ1 ሳምንት በላይ" },
];

export const SEVERITY_OPTIONS = [
  { value: 1, label: "ቀላል — ስራዬን መስራት እችላለሁ" },
  { value: 2, label: "መካከለኛ — ስራዬ ላይ ተጽዕኖ አድርጓል" },
  { value: 3, label: "ከባድ — መንቀሳቀስ ራሱ ከብዶኛል" },
];

export type TriageResult = {
  level: "emergency" | "moderate" | "mild";
  title: string;
  message: string;
};

export function classifyTriage(params: {
  redFlags: string[];
  duration: string;
  severity: number;
}): TriageResult {
  const { redFlags, duration, severity } = params;

  if (redFlags.length > 0) {
    return {
      level: "emergency",
      title: "አስቸኳይ የህክምና እርዳታ ያስፈልጋል",
      message:
        "የገለጹት ምልክት አስቸኳይ ትኩረት የሚፈልግ ሊሆን ይችላል። እባክዎ በአስቸኳይ በአቅራቢያዎ ወደሚገኝ ሆስፒታል ወይም ጤና ጣቢያ ይሂዱ ወይም አምቡላንስ ይደውሉ። ይህን ገጽ ተጨማሪ ጊዜ ከመውሰድ ይልቅ አሁኑኑ እርምጃ ይውሰዱ።",
    };
  }

  if (severity === 3 || duration === "week_plus") {
    return {
      level: "moderate",
      title: "የባለሙያ ምርመራ እንዲያደርጉ ይመከራል",
      message:
        "ምልክቶችዎ ከቀጠሉ ወይም ክብደት ካላቸው፣ ራስን ማከም ከመሞከር ይልቅ በቅርብ ቀን ወደ ጤና ባለሙያ ወይም ፋርማሲ ሄደው ምርመራ ማድረግ የተሻለ ነው። ከታች ያለው አጠቃላይ መረጃ እርስዎን ለማዘጋጀት እንጂ ምርመራ ለመተካት አይደለም።",
    };
  }

  return {
    level: "mild",
    title: "አጠቃላይ ራስን የመንከባከቢያ መረጃ ይመልከቱ",
    message:
      "ምልክቶቹ በአንጻራዊነት ቀላል ይመስላሉ። ከታች ባለው 'የመድኀኒት መረጃ' ገጽ ላይ ላሉ ለራስ ማከሚያ አማራጮች የተዘጋጀ አጠቃላይ መረጃ ይመልከቱ። ምልክቱ ከ3 ቀን በላይ ከቀጠለ ወይም ከባድ ከሆነ ግን ወደ ጤና ተቋም ይሂዱ።",
  };
}
