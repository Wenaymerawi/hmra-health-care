import type { Metadata } from "next";
import { Noto_Sans_Ethiopic, Noto_Serif_Ethiopic } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import DisclaimerBanner from "@/components/DisclaimerBanner";

const notoSansEthiopic = Noto_Sans_Ethiopic({
  subsets: ["ethiopic"],
  weight: ["400", "500", "700"],
  variable: "--font-body",
  display: "swap",
});

const notoSerifEthiopic = Noto_Serif_Ethiopic({
  subsets: ["ethiopic"],
  weight: ["500", "700"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Hmra Health Care - የጤና መረጃ በደጃፍዎ",
  description:
    "በኢትዮጵያ ውስጥ ላሉ ሰዎች ተደራሽ የሆነ፣ ዘመናዊና ባህላዊ የጤና መረጃ የሚያቀርብ መድረክ። ይህ ገጽ የባለሙያ ምርመራን አይተካም።",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="am" className={`${notoSansEthiopic.variable} ${notoSerifEthiopic.variable}`}>
      <body className="font-body antialiased min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <DisclaimerBanner />
        <Footer />
      </body>
    </html>
  );
}
