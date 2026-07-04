"use client";

import { useMemo, useState } from "react";
import { TREATMENT_CATEGORIES } from "@/lib/treatments";
import { Search, Pill, Leaf, ShieldCheck } from "lucide-react";

export default function TreatmentHub() {
  const [query, setQuery] = useState("");
  const [tab, setTab] = useState<"modern" | "traditional">("modern");

  const filtered = useMemo(() => {
    if (!query.trim()) return TREATMENT_CATEGORIES;
    return TREATMENT_CATEGORIES.filter((c) =>
      c.symptomArea.toLowerCase().includes(query.toLowerCase())
    );
  }, [query]);

  return (
    <div>
      {/* Search */}
      <div className="relative max-w-md mx-auto mb-8">
        <Search
          size={18}
          className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40"
        />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="ምልክት ይፈልጉ... ለምሳሌ 'ራስ ምታት'"
          className="w-full bg-navy-900 border border-white/10 rounded-lg py-3 pr-11 pl-4 text-white placeholder:text-white/30 text-sm focus:outline-none focus:border-gold-500/50"
        />
      </div>

      {/* Tabs */}
      <div className="flex justify-center gap-2 mb-10">
        <TabButton
          active={tab === "modern"}
          onClick={() => setTab("modern")}
          icon={<Pill size={16} />}
          label="ዘመናዊ"
        />
        <TabButton
          active={tab === "traditional"}
          onClick={() => setTab("traditional")}
          icon={<Leaf size={16} />}
          label="ባህላዊ"
        />
      </div>

      {filtered.length === 0 && (
        <p className="text-center text-white/50 text-sm">ምንም ውጤት አልተገኘም።</p>
      )}

      <div className="grid gap-5">
        {filtered.map((cat) => {
          const info = tab === "modern" ? cat.modern : cat.traditional;
          return (
            <div
              key={cat.id}
              className="rounded-xl border border-white/10 bg-navy-900/50 p-6"
            >
              <div className="flex items-center justify-between flex-wrap gap-2 mb-3">
                <h3 className="text-white font-semibold text-lg">
                  {cat.symptomArea}
                </h3>
                {tab === "traditional" && (
                  <span className="text-gold-400 text-sm font-medium">
                    {cat.traditional.remedy}
                  </span>
                )}
              </div>

              <p className="text-white/70 text-sm leading-relaxed mb-4">
                {info.generalInfo}
              </p>

              <div className="bg-clay-500/10 border border-clay-500/30 rounded-lg p-3 mb-3">
                <p className="text-xs font-semibold text-clay-500 mb-1.5">
                  ጥንቃቄዎች
                </p>
                <ul className="space-y-1">
                  {info.cautions.map((c, i) => (
                    <li key={i} className="text-white/60 text-xs leading-relaxed">
                      • {c}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex items-center gap-1.5 text-white/30 text-xs">
                <ShieldCheck size={13} />
                <span>ምንጭ ማረጋገጫ፡ {info.reviewedBy}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function TabButton({
  active,
  onClick,
  icon,
  label,
}: {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <button
      onClick={onClick}
      className={`inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm font-medium transition-colors ${
        active
          ? "bg-gold-500 text-navy-950"
          : "border border-white/15 text-white/70 hover:border-white/30"
      }`}
    >
      {icon}
      {label}
    </button>
  );
}
