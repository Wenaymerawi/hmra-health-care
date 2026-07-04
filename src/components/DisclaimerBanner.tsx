"use client";

import { useState } from "react";
import { ShieldAlert, X } from "lucide-react";

export default function DisclaimerBanner() {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div className="sticky bottom-0 z-30 bg-clay-500 text-white">
      <div className="max-w-6xl mx-auto px-5 py-3 flex items-start gap-3">
        <ShieldAlert size={20} className="shrink-0 mt-0.5" />
        <p className="text-sm leading-relaxed flex-1">
          <strong>ማሳሰቢያ፦</strong> ይህ ገጽ አጠቃላይ የጤና መረጃ ለማቅረብ ብቻ የተዘጋጀ ሲሆን የባለሙያ
          ዶክተር ምርመራ፣ ምርመራ ወይም ህክምናን አይተካም። ህመምዎ ከባድ ከሆነ ወይም ከቀጠለ በአቅራቢያዎ
          ወደሚገኝ የጤና ተቋም ይሂዱ።
        </p>
        <button
          onClick={() => setDismissed(true)}
          aria-label="ማሳሰቢያውን ዝጋ"
          className="shrink-0 opacity-80 hover:opacity-100"
        >
          <X size={18} />
        </button>
      </div>
    </div>
  );
}
