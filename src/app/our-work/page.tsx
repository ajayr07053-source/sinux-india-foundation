"use client";
import React, { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
const WORK_PILLARS = [
  {
    id: "animal",
    code: "01",
    tag: "Animal Welfare & Rescue",
    titleHi: "पशु कल्याण एवं आपातकालीन रेस्क्यू",
    titleEn: "Animal Welfare & Emergency Rescue",
    descHi:
      "सड़कों पर दुर्घटनाग्रस्त, घायल और बीमार बेसहारा पशुओं की त्वरित पहचान, प्राथमिक चिकित्सा उपलब्ध कराना और पशु चिकित्सकों के समन्वय से उपचार सुनिश्चित करना।",
    descEn:
      "Rapid identification, roadside first-aid, and veterinary coordination for injured and sick stray animals.",
    ctaLabel: "घायल पशु की सूचना दें →",
    ctaHref: "/rescue",
  },
  {
    id: "cow",
    code: "02",
    tag: "Cow Protection & Animal Care",
    tagColor: "text-[#2D6A4F]",
    titleHi: "गोवंश संरक्षण, रिफ्लेक्टिव बेल्ट एवं गौ जीवन आश्रय",
    titleEn: "Cow Protection, Reflective Belts & Gau Jeevan Ashray",
    descHi:
      "रात के अंधेरे में हाईवे व ग्रामीण सड़कों पर होने वाली दुर्घटनाओं से गोवंश को बचाने के लिए रेडियम रिफ्लेक्टिव कॉलर बेल्ट लगाना, चारा-पानी व्यवस्था और चाँदपुरा (पड़रिया तुला) में गौ जीवन आश्रय का विकास।",
    descEn:
      "Equipping stray cattle with radium reflective collar belts to prevent night-time road accidents, providing fodder, and developing Gau Jeevan Ashray at Chandpura, Padariya Tula.",
    ctaLabel: "अभियान में सहयोग करें →",
    ctaHref: "/donate?purpose=animal",
  },
  {
    id: "education",
    code: "03",
    tag: "Free Computer Education",
    titleHi: "निःशुल्क कंप्यूटर एवं कौशल विकास (Vishuna Computer Institute)",
    titleEn: "Free Computer & Skill Education (Vishuna Computer Institute)",
    descHi:
      "आर्थिक रूप से कमजोर ग्रामीण विद्यार्थियों और युवाओं को डिजिटल युग से जोड़ने के लिए कंप्यूटर प्रशिक्षण (CCC, ADCA), स्पोकन इंग्लिश और साक्षात्कार तैयारी कार्यक्रम।",
    descEn:
      "Bridging the rural digital divide through computer training (CCC, ADCA), spoken English, and career readiness workshops for underprivileged youth.",
    ctaLabel: "शिक्षा पोर्टल देखें →",
    ctaHref: "/education",
  },
  {
    id: "health",
    code: "04",
    tag: "Community Health Mission",
    titleHi: "सामुदायिक स्वास्थ्य एवं निःशुल्क नेत्र शिविर",
    titleEn: "Community Health & Free Eye Check-up Camps",
    descHi:
      "सहयोगी नेत्रालयों और चिकित्सा टीमों के साथ मिलकर ग्रामीण क्षेत्रों में निःशुल्क नेत्र जाँच, सामान्य स्वास्थ्य परीक्षण और स्वास्थ्य जागरूकता शिविरों का आयोजन।",
    descEn:
      "Organizing free eye screening, general health check-ups, and medical awareness camps in rural villages in collaboration with partner hospitals.",
    ctaLabel: "स्वास्थ्य शिविर विवरण →",
    ctaHref: "/health-mission",
  },
  {
    id: "rural",
    code: "05",
    tag: "Rural Development",
    titleHi: "ग्रामीण विकास एवं महिला-युवा स्वावलंबन",
    titleEn: "Rural Development & Livelihood Empowerment",
    descHi:
      "लखीमपुर खीरी के ग्रामीण क्षेत्रों में स्वच्छता जागरूकता, पर्यावरण संरक्षण, और स्थानीय युवाओं व महिलाओं को कौशल आधारित आजीविका से जोड़ने के प्रयास।",
    descEn:
      "Promoting rural hygiene awareness, environmental care, and skill-based livelihood opportunities for local youth and women in Lakhimpur Kheri.",
    ctaLabel: "स्वयंसेवक बनें →",
    ctaHref: "/contact",
  },
  {
    id: "jeevsathi",
    code: "06",
    tag: "JeevSathi Project",
    titleHi: "JeevSathi प्रोजेक्ट (डिजिटल स्वास्थ्य कार्ड एवं रेस्क्यू समन्वय)",
    titleEn: "JeevSathi Project (Health Mission & Rescue Coordination)",
    descHi:
      "JeevSathi पहल के अंतर्गत ग्रामीण परिवारों के लिए स्मार्ट स्वास्थ्य कार्ड पंजीकरण, गांव-गांव स्वास्थ्य शिविरों का प्रबंधन तथा पशु रेस्क्यू टीमों का डिजिटल समन्वय किया जाता है।",
    descEn:
      "An integrated grassroots mission coordinating rural health card registrations, village medical camps, and rapid animal rescue response teams.",
    ctaLabel: "CSR साझेदारी प्रस्ताव →",
    ctaHref: "/csr",
  },
];
export default function OurWorkPage() {
  const [lang, setLang] = useState<"hi" | "en">("hi");
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-stone-900">
      <Navbar
        lang={lang}
        setLang={setLang}
        onOpenDonate={() => (window.location.href = "/donate")}
        onOpenRescue={() => (window.location.href = "/rescue")}
      />
      {/* Header */}
      <section className="bg-[#232724] text-white py-14 px-4 border-b-4 border-[#2D6A4F]">
        <div className="max-w-6xl mx-auto">
          <p className="text-xs font-bold uppercase tracking-widest text-amber-400">
            {lang === "hi" ? "विभाग B • हमारे कार्य" : "Department B • Our Work"}
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold mt-2">
            {lang === "hi"
              ? "ज़मीनी स्तर पर हमारे 6 प्रमुख कार्यक्षेत्र"
              : "Our Six Core Grassroots Initiatives"}
          </h1>
          <p className="text-stone-300 mt-3 max-w-3xl text-sm sm:text-base">
            {lang === "hi"
              ? "Sinux India Foundation का प्रत्येक कार्यक्रम वास्तविक ग्रामीण आवश्यकताओं पर आधारित है। हम बिना प्रमाण के कोई भी काल्पनिक आँकड़े प्रकाशित नहीं करते।"
              : "Every program at Sinux India Foundation addresses real rural needs. In line with our Zero-Fabrication policy, only verified ground activities are published."}
          </p>
        </div>
      </section>
      {/* 6 Work Sections */}
      <main className="max-w-6xl mx-auto py-12 px-4 space-y-6">
        {WORK_PILLARS.map((item) => (
          <section
            key={item.id}
            id={item.id}
            className="bg-white p-6 sm:p-8 rounded-xl border border-stone-200 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-6"
          >
            <div className="space-y-2 max-w-3xl">
              <div className="flex items-center gap-2">
                <span className="bg-stone-900 text-white text-xs font-mono font-bold px-2 py-0.5 rounded">
                  {item.code}
                </span>
                <span className={`text-xs font-bold uppercase tracking-wider ${item.tagColor || "text-[#C84B31]"}`}>
                  {item.tag}
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-stone-900">
                {lang === "hi" ? item.titleHi : item.titleEn}
              </h2>
              <p className="text-sm sm:text-base text-stone-700 leading-relaxed">
                {lang === "hi" ? item.descHi : item.descEn}
              </p>
            </div>
            <Link
              href={item.ctaHref}
              className="shrink-0 px-4 py-2.5 bg-[#FAF9F6] hover:bg-[#C84B31] text-stone-900 hover:text-white border border-stone-300 hover:border-[#C84B31] text-xs font-bold rounded-md transition"
            >
              {item.ctaLabel}
            </Link>
          </section>
        ))}
      </main>
      <Footer />
    </div>
  );
}
