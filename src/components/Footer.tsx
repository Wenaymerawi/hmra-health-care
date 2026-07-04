import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-navy-950 border-t border-gold-500/20 mt-16">
      <div className="max-w-6xl mx-auto px-5 py-10 grid gap-8 md:grid-cols-3">
        <div>
          <p className="font-display font-bold text-gold-400 text-lg mb-2">
            Hmra Health Care
          </p>
          <p className="text-sm text-white/60 leading-relaxed">
            ለኢትዮጵያ ህዝብ የሚሆን፣ ተደራሽ የጤና መረጃ መድረክ። &ldquo;We Grow Together&rdquo; — ከ Hmra
            Tech ቤተሰብ።
          </p>
        </div>

        <div>
          <p className="text-sm font-semibold text-white mb-3">ፈጣን ማስፈንጠሪያዎች</p>
          <ul className="space-y-2 text-sm text-white/60">
            <li><Link href="/symptom-checker" className="hover:text-gold-400">ምልክት መለያ</Link></li>
            <li><Link href="/treatment-hub" className="hover:text-gold-400">የመድኀኒት መረጃ</Link></li>
            <li><Link href="/lab-guide" className="hover:text-gold-400">የላብራቶሪ መመሪያ</Link></li>
            <li><Link href="/pharmacy-corner" className="hover:text-gold-400">የፋርማሲ መድረክ</Link></li>
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold text-white mb-3">የአስቸኳይ ጊዜ ቁጥሮች</p>
          <ul className="space-y-2 text-sm text-white/60">
            <li>የአምቡላንስ አገልግሎት፡ 907</li>
            <li>የኢትዮጵያ ቀይ መስቀል፡ 907 / 939</li>
            <li className="text-white/40 text-xs pt-1">
              (ቁጥሮቹን ከአካባቢዎ ተገቢ ተቋም ጋር ያረጋግጡ)
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 py-5 text-center text-xs text-white/40 px-5">
        © {new Date().getFullYear()} Hmra Health Care · Hmra Tech. ይህ ገጽ የባለሙያ
        ህክምና ምክርን አይተካም።
      </div>
    </footer>
  );
}
