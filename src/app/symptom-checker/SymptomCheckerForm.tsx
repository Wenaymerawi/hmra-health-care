"use client";

import { useState } from "react";
import Link from "next/link";
import {
  BODY_AREAS,
  RED_FLAGS,
  DURATION_OPTIONS,
  SEVERITY_OPTIONS,
  classifyTriage,
  type TriageResult,
} from "@/lib/triage";
import { AlertTriangle, Info, CheckCircle2, RotateCcw } from "lucide-react";

type Step = 1 | 2 | 3 | 4 | "result";

export default function SymptomCheckerForm() {
  const [step, setStep] = useState<Step>(1);
  const [area, setArea] = useState<string>("");
  const [duration, setDuration] = useState<string>("");
  const [severity, setSeverity] = useState<number>(0);
  const [redFlags, setRedFlags] = useState<string[]>([]);
  const [result, setResult] = useState<TriageResult | null>(null);

  const toggleRedFlag = (id: string) => {
    setRedFlags((prev) =>
      prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]
    );
  };

  const finish = () => {
    setResult(classifyTriage({ redFlags, duration, severity }));
    setStep("result");
  };

  const reset = () => {
    setArea("");
    setDuration("");
    setSeverity(0);
    setRedFlags([]);
    setResult(null);
    setStep(1);
  };

  return (
    <div className="max-w-2xl mx-auto">
      {step !== "result" && (
        <div className="flex gap-2 mb-8">
          {[1, 2, 3, 4].map((s) => (
            <div
              key={s}
              className={`h-1.5 flex-1 rounded-full ${
                (step as number) >= s ? "bg-gold-500" : "bg-white/10"
              }`}
            />
          ))}
        </div>
      )}

      {step === 1 && (
        <StepShell title="ደረጃ 1 · የት ነው የሚያምዎት?">
          <div className="grid grid-cols-2 gap-3">
            {BODY_AREAS.map((a) => (
              <button
                key={a.value}
                onClick={() => setArea(a.value)}
                className={`text-right rtl:text-right p-4 rounded-lg border text-sm transition-colors ${
                  area === a.value
                    ? "border-gold-500 bg-gold-500/10 text-gold-400"
                    : "border-white/10 text-white/80 hover:border-white/30"
                }`}
              >
                {a.label}
              </button>
            ))}
          </div>
          <NavButtons onNext={() => setStep(2)} nextDisabled={!area} />
        </StepShell>
      )}

      {step === 2 && (
        <StepShell title="ደረጃ 2 · ለምን ያህል ጊዜ ቆየ?">
          <div className="flex flex-col gap-3">
            {DURATION_OPTIONS.map((d) => (
              <button
                key={d.value}
                onClick={() => setDuration(d.value)}
                className={`p-4 rounded-lg border text-sm text-right transition-colors ${
                  duration === d.value
                    ? "border-gold-500 bg-gold-500/10 text-gold-400"
                    : "border-white/10 text-white/80 hover:border-white/30"
                }`}
              >
                {d.label}
              </button>
            ))}
          </div>
          <NavButtons onBack={() => setStep(1)} onNext={() => setStep(3)} nextDisabled={!duration} />
        </StepShell>
      )}

      {step === 3 && (
        <StepShell title="ደረጃ 3 · ምን ያህል ክብደት አለው?">
          <div className="flex flex-col gap-3">
            {SEVERITY_OPTIONS.map((s) => (
              <button
                key={s.value}
                onClick={() => setSeverity(s.value)}
                className={`p-4 rounded-lg border text-sm text-right transition-colors ${
                  severity === s.value
                    ? "border-gold-500 bg-gold-500/10 text-gold-400"
                    : "border-white/10 text-white/80 hover:border-white/30"
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
          <NavButtons onBack={() => setStep(2)} onNext={() => setStep(4)} nextDisabled={!severity} />
        </StepShell>
      )}

      {step === 4 && (
        <StepShell title="ደረጃ 4 · ከሚከተሉት አንዱ ይሰማዎታል?">
          <p className="text-white/50 text-xs mb-4">የሚመለከትዎትን ሁሉ ይምረጡ (ካለ)</p>
          <div className="flex flex-col gap-3">
            {RED_FLAGS.map((f) => (
              <label
                key={f.id}
                className={`p-4 rounded-lg border text-sm flex items-center gap-3 cursor-pointer transition-colors ${
                  redFlags.includes(f.id)
                    ? "border-clay-500 bg-clay-500/10 text-white"
                    : "border-white/10 text-white/80 hover:border-white/30"
                }`}
              >
                <input
                  type="checkbox"
                  checked={redFlags.includes(f.id)}
                  onChange={() => toggleRedFlag(f.id)}
                  className="accent-clay-500 w-4 h-4"
                />
                {f.label}
              </label>
            ))}
          </div>
          <NavButtons onBack={() => setStep(3)} onNext={finish} nextLabel="ውጤት ይመልከቱ" />
        </StepShell>
      )}

      {step === "result" && result && <ResultView result={result} onReset={reset} />}
    </div>
  );
}

function StepShell({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="text-white font-semibold text-xl mb-6">{title}</h2>
      {children}
    </div>
  );
}

function NavButtons({
  onBack,
  onNext,
  nextDisabled,
  nextLabel = "ቀጣይ",
}: {
  onBack?: () => void;
  onNext: () => void;
  nextDisabled?: boolean;
  nextLabel?: string;
}) {
  return (
    <div className="flex justify-between mt-8">
      {onBack ? (
        <button onClick={onBack} className="text-white/60 text-sm hover:text-white">
          ተመለስ
        </button>
      ) : (
        <span />
      )}
      <button
        onClick={onNext}
        disabled={nextDisabled}
        className="bg-gold-500 text-navy-950 font-semibold px-6 py-2.5 rounded-lg disabled:opacity-30 disabled:cursor-not-allowed hover:bg-gold-400 transition-colors"
      >
        {nextLabel}
      </button>
    </div>
  );
}

function ResultView({ result, onReset }: { result: TriageResult; onReset: () => void }) {
  const styles = {
    emergency: {
      border: "border-clay-500",
      bg: "bg-clay-500/10",
      icon: <AlertTriangle className="text-clay-500" size={28} />,
    },
    moderate: {
      border: "border-gold-500",
      bg: "bg-gold-500/10",
      icon: <Info className="text-gold-400" size={28} />,
    },
    mild: {
      border: "border-sage-500",
      bg: "bg-sage-500/10",
      icon: <CheckCircle2 className="text-sage-500" size={28} />,
    },
  }[result.level];

  return (
    <div className={`rounded-xl border ${styles.border} ${styles.bg} p-6`}>
      <div className="flex items-start gap-4">
        {styles.icon}
        <div>
          <h3 className="text-white font-bold text-lg mb-2">{result.title}</h3>
          <p className="text-white/80 text-sm leading-relaxed">{result.message}</p>
        </div>
      </div>

      <div className="flex flex-wrap gap-3 mt-6">
        {result.level !== "emergency" && (
          <Link
            href="/treatment-hub"
            className="bg-gold-500 text-navy-950 font-semibold px-5 py-2.5 rounded-lg text-sm hover:bg-gold-400 transition-colors"
          >
            አጠቃላይ የመድኀኒት መረጃ ይመልከቱ
          </Link>
        )}
        {result.level === "moderate" && (
          <Link
            href="/lab-guide"
            className="inline-flex items-center gap-2 border border-gold-500/40 text-gold-400 px-5 py-2.5 rounded-lg text-sm hover:bg-gold-500/10 transition-colors"
          >
            ምርመራ ካደረጉ በኋላ ውጤትዎን ለመረዳት
          </Link>
        )}
        <button
          onClick={onReset}
          className="inline-flex items-center gap-2 border border-white/20 text-white/80 px-5 py-2.5 rounded-lg text-sm hover:border-white/40"
        >
          <RotateCcw size={16} />
          እንደገና ይሞክሩ
        </button>
      </div>

      <p className="text-white/40 text-xs mt-6 border-t border-white/10 pt-4">
        ይህ ውጤት ራስ-ሰር የክብደት ደረጃ መገመቻ እንጂ የህክምና ምርመራ (diagnosis) አይደለም። የመጨረሻ ውሳኔ
        ሁልጊዜ የባለሙያ ጤና ሰራተኛ ማድረግ አለበት።
      </p>
    </div>
  );
}
