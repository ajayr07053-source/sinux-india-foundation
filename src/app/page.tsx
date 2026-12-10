"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { createClient } from "@/lib/supabase/client";
import { FOUNDATION_CONFIG } from "@/config/foundation";
export default function HomePage() {
  const supabase = createClient();
  const [lang, setLang] = useState<"hi" | "en">("hi");
  const [showDonate, setShowDonate] = useState(false);
  const [copied, setCopied] = useState(false);
  const [featuredWorks, setFeaturedWorks] = useState<any[]>([]);
  // "Write to us" त्वरित फॉर्म स्टेट
  const [writeCategory, setWriteCategory] = useState("Internship/Volunteering");
  const [writeName, setWriteName] = useState("");
  const [writePhone, setWritePhone] = useState("");
  const [writeMsg, setWriteMsg] = useState("");
  const [writeSent, setWriteSent] = useState(false);
  useEffect(() => {
    const fetchFeatured = async () => {
      const { data } = await supabase
        .from("ground_activities")
        .select("*")
        .eq("is_featured", true)
        .order("activity_date", { ascending: false })
        .limit(6);
      if (data) setFeaturedWorks(data);
    };
    fetchFeatured();
  }, []);
  const handleCopyUPI = () => {
    navigator.clipboard.writeText(FOUNDATION_CONFIG.contact.upiId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };
  const handleWriteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setWriteSent(true);
  };
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-stone-900">
      {/* 1. Navigation Bar */}
      <Navbar
        lang={lang}
        setLang={setLang}
        onOpenDonate={() => setShowDonate(true)}
        onOpenRescue={() => (window.location.href = "/rescue")}
      />
      {/* 2. Urgent Campaign Hero Banner with Background Image */}
      <section
        className="relative bg-[#1F2421] text-white py-24 px-4 border-b-4 border-[#C84B31] bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(to right, rgba(25, 30, 27, 0.92), rgba(25, 30, 27, 0.72)), url('${
            featuredWorks[0]?.photo_url || "/images/hero-bg.jpg"
          }')`,
        }}
      >
        <div className="max-w-6xl mx-auto space-y-5">
          <div className="inline-flex items-center gap-2 bg-[#C84B31] text-white text-xs font-extrabold px-3.5 py-1 rounded uppercase tracking-widest">
            <span>JEEVSATHI • ROAD SAFETY & RESCUE</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold leading-tight max-w-3xl">
            {lang === "hi"
              ? "सड़कों पर घायल और बेसहारा गोवंश की रक्षा के लिए साथ खड़े हों।"
              : "Stand with stray cattle facing road accidents and medical emergencies."}
          </h1>
          <p className="text-stone-300 max-w-2xl text-base sm:text-lg">
            {lang === "hi"
              ? "लखीमपुर खीरी के ग्रामीण और हाईवे मार्गों पर रात्रि दुर्घटना रोकने हेतु रिफ्लेक्टिव कॉलर बेल्ट, प्राथमिक चिकित्सा और गौ जीवन आश्रय अभियान।"
              : "Providing radium reflective collar belts, roadside first-aid, and shelter care across Padariya Tula & Lakhimpur Kheri."}
          </p>
          <div className="flex flex-wrap gap-3.5 pt-2">
            <button
              onClick={() => setShowDonate(true)}
              className="px-7 py-3.5 bg-[#C84B31] hover:bg-[#a93b24] text-white text-sm font-extrabold rounded shadow-lg transition uppercase tracking-wide"
            >
              Contribute Now
            </button>
            <Link
              href="/rescue"
              className="px-6 py-3.5 bg-[#2D6A4F] hover:bg-[#22523c] text-white text-sm font-bold rounded shadow-lg transition"
            >
              {lang === "hi" ? "घायल पशु की सूचना दें (SOS)" : "Report Injured Animal (SOS)"}
            </Link>
          </div>
        </div>
      </section>
      {/* 3. Official Vision & Five Missions */}
      <section className="max-w-7xl mx-auto py-16 px-4">
        <div className="text-center max-w-4xl mx-auto mb-10 space-y-3">
          <span className="text-xs font-extrabold uppercase tracking-widest text-[#C84B31]">{lang === "hi" ? "हमारा Vision एवं पाँच प्रमुख Missions" : "Our Vision & Five Missions"}</span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-900">{lang === "hi" ? "हर जीवन की रक्षा, हर बच्चे का भविष्य और हर समाज का सशक्तिकरण।" : "Protecting every life, nurturing every child's future and empowering every community."}</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {[
            { hi: "गौसेवा एवं पशु कल्याण", en: "Cow & Animal Welfare", hiDesc: "घायल पशुओं के उपचार में सहायता, सड़क सुरक्षा, चारा-पानी सहयोग तथा भविष्य की आश्रय एवं चिकित्सा योजनाएँ।", enDesc: "Treatment support, road safety, fodder and water assistance, and proposed shelter and veterinary initiatives." },
            { hi: "शिक्षा एवं डिजिटल साक्षरता", en: "Education & Digital Literacy", hiDesc: "बच्चों और युवाओं के लिए शिक्षा, कंप्यूटर प्रशिक्षण, डिजिटल जागरूकता और कौशल विकास।", enDesc: "Education, computer training, digital awareness and skills development for children and youth." },
            { hi: "स्वास्थ्य एवं चिकित्सा सहायता", en: "Health & Medical Support", hiDesc: "स्वास्थ्य एवं नेत्र जाँच शिविर, चिकित्सा जागरूकता और जरूरतमंदों को सहायता व रेफरल।", enDesc: "Health and eye-screening camps, awareness, assistance and referrals for people in need." },
            { hi: "सामाजिक कल्याण एवं सशक्तिकरण", en: "Social Welfare & Empowerment", hiDesc: "बुजुर्गों, विधवाओं, दिव्यांगजनों, जरूरतमंद परिवारों, महिलाओं, बच्चों और युवाओं के लिए सहायता एवं सशक्तिकरण।", enDesc: "Support and empowerment for senior citizens, widows, persons with disabilities, families in need, women, children and youth." },
            { hi: "पर्यावरण एवं स्वच्छ समाज", en: "Environment & Clean Communities", hiDesc: "पौधारोपण, जल संरक्षण, स्वच्छता और पर्यावरण जागरूकता।", enDesc: "Tree planting, water conservation, cleanliness and environmental awareness." }
          ].map((m, i) => (
            <div key={m.en} className="p-6 rounded-xl bg-white border border-stone-200 shadow-sm space-y-2">
              <span className="text-xs font-extrabold text-[#C84B31]">MISSION 0{i + 1}</span>
              <h3 className="text-lg font-extrabold text-stone-900">{lang === "hi" ? m.hi : m.en}</h3>
              <p className="text-sm text-stone-600 leading-relaxed">{lang === "hi" ? m.hiDesc : m.enDesc}</p>
            </div>
          ))}
        </div>
        <div className="text-center pt-7"><Link href="/about#mission" className="text-xs font-bold text-[#2D6A4F] hover:underline">{lang === "hi" ? "मिशन, विजन और संस्था का परिचय देखें →" : "Explore our mission, vision and organization →"}</Link></div>
      </section>
      {/* 4. Problems We Solve */}
      <section className="bg-white border-y border-stone-200 py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="mb-10">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#2D6A4F]">
              Ground Focus Areas
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-900 mt-1">
              {lang === "hi" ? "समस्याएँ जिनका हम समाधान करते हैं (Problems We Solve)" : "Problems We Solve"}
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="p-6 rounded-xl bg-[#FAF9F6] border border-stone-200 space-y-2.5">
              <h3 className="text-lg font-extrabold text-[#C84B31]">
                Animal Welfare & Emergency Rescue
              </h3>
              <ul className="text-xs text-stone-700 space-y-1 font-medium">
                <li>• Roadside Injury First-Aid & Veterinary Coordination</li>
                <li>• Night-Time Reflective Collar Belt Safety Drive</li>
              </ul>
              <Link href="/our-work#animal" className="inline-block pt-2 text-xs font-bold text-stone-900 hover:underline">
                विस्तार देखें →
              </Link>
            </div>
            <div className="p-6 rounded-xl bg-[#FAF9F6] border border-stone-200 space-y-2.5">
              <h3 className="text-lg font-extrabold text-[#2D6A4F]">
                Cow Protection & Shelter Care
              </h3>
              <ul className="text-xs text-stone-700 space-y-1 font-medium">
                <li>• Gau Jeevan Ashray Development (Chandpura, Padariya Tula)</li>
                <li>• Fodder & Rehabilitation Support for Abandoned Cattle</li>
              </ul>
              <Link href="/our-work#cow" className="inline-block pt-2 text-xs font-bold text-stone-900 hover:underline">
                विस्तार देखें →
              </Link>
            </div>
            <div className="p-6 rounded-xl bg-[#FAF9F6] border border-stone-200 space-y-2.5">
              <h3 className="text-lg font-extrabold text-amber-800">
                Community Health & Eye Mission
              </h3>
              <ul className="text-xs text-stone-700 space-y-1 font-medium">
                <li>• Free Rural Eye Screening Camps (with Partner Hospitals)</li>
                <li>• Primary Health Check-ups & JeevSathi Health Cards</li>
              </ul>
              <Link href="/health-mission" className="inline-block pt-2 text-xs font-bold text-stone-900 hover:underline">
                शिविर विवरण देखें →
              </Link>
            </div>
            <div className="p-6 rounded-xl bg-[#FAF9F6] border border-stone-200 space-y-2.5">
              <h3 className="text-lg font-extrabold text-stone-900">
                Education & Digital Literacy
              </h3>
              <ul className="text-xs text-stone-700 space-y-1 font-medium">
                <li>• Free Computer Awareness & Skill Batches</li>
                <li>• CCC, ADCA & Interview Preparation (Vishuna Computer Institute)</li>
              </ul>
              <Link href="/education" className="inline-block pt-2 text-xs font-bold text-stone-900 hover:underline">
                शिक्षा पोर्टल →
              </Link>
            </div>
            <div className="p-6 rounded-xl bg-[#FAF9F6] border border-stone-200 space-y-2.5">
              <h3 className="text-lg font-extrabold text-stone-900">
                Rural Development & Livelihood
              </h3>
              <ul className="text-xs text-stone-700 space-y-1 font-medium">
                <li>• Youth & Women Skill Empowerment in Lakhimpur Kheri</li>
                <li>• Village Cleanliness & Environmental Awareness</li>
              </ul>
              <Link href="/our-work#rural" className="inline-block pt-2 text-xs font-bold text-stone-900 hover:underline">
                विस्तार देखें →
              </Link>
            </div>
            <div className="p-6 rounded-xl bg-[#FAF9F6] border border-stone-200 space-y-2.5">
              <h3 className="text-lg font-extrabold text-[#C84B31]">
                JeevSathi Integrated Network
              </h3>
              <ul className="text-xs text-stone-700 space-y-1 font-medium">
                <li>• Volunteer & Rescuer Rapid Response Coordination</li>
                <li>• Transparent Rural Healthcare & Camp Tracking</li>
              </ul>
              <Link href="/our-work#jeevsathi" className="inline-block pt-2 text-xs font-bold text-stone-900 hover:underline">
                JeevSathi प्रोजेक्ट →
              </Link>
            </div>
          </div>
        </div>
      </section>
      {/* 5. Verified Institutional Footprint */}
      <section className="bg-[#232724] text-white py-14 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-2">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
                Verified Governance & Ground Presence
              </span>
              <h2 className="text-2xl font-extrabold mt-1">
                {lang === "hi"
                  ? "प्रमाणित वैधानिक आधार एवं कार्यक्षेत्र (Zero-Fabrication Record)"
                  : "Verified Legal Foundation & Ground Presence"}
              </h2>
            </div>
            <Link href="/transparency" className="text-xs font-bold text-amber-300 hover:underline">
              सभी प्रमाणपत्र सत्यापित करें →
            </Link>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 border-t border-stone-700 pt-8">
            <div>
              <p className="text-2xl sm:text-3xl font-extrabold text-[#C84B31]">Section 8</p>
              <p className="text-xs text-stone-300 mt-1">
                Registered Non-Profit Company (30 April 2025)
              </p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-extrabold text-amber-300">12A & 80G</p>
              <p className="text-xs text-stone-300 mt-1">
                Income Tax Certified ({FOUNDATION_CONFIG.legal.reg80G})
              </p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-extrabold text-emerald-400">6 Pillars</p>
              <p className="text-xs text-stone-300 mt-1">
                Animal Welfare, Cattle Care, Education, Health, Rural Dev, JeevSathi
              </p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-extrabold text-white">Lakhimpur Kheri</p>
              <p className="text-xs text-stone-300 mt-1">
                Padariya Tula, Bijuwa, Palia & Nighasan Rural Operations (U.P.)
              </p>
            </div>
          </div>
        </div>
      </section>
      {/* 6. Contribute Campaigns Grid */}
      <section className="max-w-7xl mx-auto py-16 px-4">
        <div className="mb-8">
          <span className="text-xs font-extrabold uppercase tracking-widest text-[#C84B31]">
            Contribute • Direct Action Campaigns
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-900 mt-1">
            {lang === "hi" ? "अभियान जिनसे आप सीधे जुड़ सकते हैं" : "Active Campaigns You Can Support"}
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-xl border border-stone-200 shadow-sm p-6 flex flex-col justify-between space-y-5">
            <div className="space-y-2">
              <span className="text-xs font-extrabold uppercase text-[#C84B31]">
                Rakshak Collar Drive
              </span>
              <h3 className="text-xl font-extrabold text-stone-900">
                {lang === "hi" ? "गोवंश सड़क सुरक्षा अभियान" : "Cattle Road Safety Drive"}
              </h3>
              <p className="text-sm text-stone-600 leading-relaxed">
                रात के अंधेरे में वाहनों की टक्कर से बेसहारा गोवंश को बचाने के लिए उनके गले में चमकने वाली रिफ्लेक्टिव कॉलर बेल्ट पहनाने का अभियान।
              </p>
            </div>
            <Link
              href="/donate?purpose=Reflective%20Collar%20Belt%20Drive"
              className="inline-block w-full text-center py-2.5 bg-[#C84B31] hover:bg-[#a93b24] text-white text-xs font-extrabold rounded uppercase tracking-wider transition"
            >
              Contribute Now
            </Link>
          </div>
          <div className="bg-white rounded-xl border border-stone-200 shadow-sm p-6 flex flex-col justify-between space-y-5">
            <div className="space-y-2">
              <span className="text-xs font-extrabold uppercase text-[#2D6A4F]">
                Gau Jeevan Ashray
              </span>
              <h3 className="text-xl font-extrabold text-stone-900">
                {lang === "hi" ? "गौ जीवन आश्रय एवं उपचार" : "Gau Jeevan Ashray & Medical Care"}
              </h3>
              <p className="text-sm text-stone-600 leading-relaxed">
                चाँदपुरा (पड़रिया तुला) में घायल और निराश्रित गोवंश के सुरक्षित उपचार, चारा, पानी और आश्रय स्थल निर्माण को सशक्त बनाएँ।
              </p>
            </div>
            <Link
              href="/donate?purpose=Animal%20Rescue%20Support"
              className="inline-block w-full text-center py-2.5 bg-[#2D6A4F] hover:bg-[#22523c] text-white text-xs font-extrabold rounded uppercase tracking-wider transition"
            >
              Contribute
            </Link>
          </div>
          <div className="bg-white rounded-xl border border-stone-200 shadow-sm p-6 flex flex-col justify-between space-y-5">
            <div className="space-y-2">
              <span className="text-xs font-extrabold uppercase text-amber-700">
                Shiksha & Swasthya
              </span>
              <h3 className="text-xl font-extrabold text-stone-900">
                {lang === "hi" ? "कंप्यूटर शिक्षा एवं नेत्र शिविर" : "Digital Literacy & Eye Camps"}
              </h3>
              <p className="text-sm text-stone-600 leading-relaxed">
                ग्रामीण विद्यार्थियों को निःशुल्क कंप्यूटर प्रशिक्षण तथा गाँव-गाँव निःशुल्क नेत्र व स्वास्थ्य जाँच शिविरों के आयोजन में सहयोग करें।
              </p>
            </div>
            <Link
              href="/donate?purpose=Education%20Support"
              className="inline-block w-full text-center py-2.5 bg-stone-900 hover:bg-stone-700 text-white text-xs font-extrabold rounded uppercase tracking-wider transition"
            >
              Contribute
            </Link>
          </div>
        </div>
      </section>
      {/* Live Uploaded Ground Work Section */}
      {featuredWorks.length > 0 && (
        <section className="max-w-7xl mx-auto pb-16 px-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-2">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#C84B31]">
                Verified Ground Work • Live Updates
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-900 mt-1">
                {lang === "hi" ? "हमारे वास्तविक ज़मीनी कार्य (फ़ोटो व विवरण)" : "Verified Ground Work Gallery"}
              </h2>
            </div>
            <Link href="/gallery-news" className="text-xs font-bold text-[#2D6A4F] hover:underline">
              सभी कार्य एवं समाचार देखें →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredWorks.map((act) => (
              <div key={act.id} className="bg-white rounded-xl border border-stone-200 shadow-sm overflow-hidden flex flex-col">
                {act.photo_url && (
                  <img src={act.photo_url} alt={act.title} className="h-52 w-full object-cover" />
                )}
                <div className="p-5 space-y-2">
                  <div className="flex justify-between text-[11px]">
                    <span className="bg-[#2D6A4F]/10 text-[#2D6A4F] font-bold px-2 py-0.5 rounded">{act.category}</span>
                    <span className="font-mono font-bold text-stone-600">📅 {act.activity_date}</span>
                  </div>
                  <h3 className="font-extrabold text-base text-stone-900">{act.title}</h3>
                  <p className="text-xs font-semibold text-[#C84B31]">📍 {act.location}</p>
                  <p className="text-xs text-stone-600 line-clamp-3">{act.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
      {/* 7. Knowing Sinux India Foundation + Latest Updates */}
      <section className="bg-white border-t border-stone-200 py-16 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 bg-[#FAF9F6] p-7 rounded-xl border border-stone-200 space-y-4">
            <span className="text-xs font-extrabold uppercase text-[#C84B31]">
              Knowing Sinux India Foundation
            </span>
            <h2 className="text-2xl font-extrabold text-stone-900">
              {lang === "hi"
                ? "सम्मान, पारदर्शिता और वास्तविक ग्राउंड वर्क"
                : "Dignity, Transparency & Ground Reality"}
            </h2>
            <p className="text-sm text-stone-700 leading-relaxed">
              संस्थापक <strong>{FOUNDATION_CONFIG.founder}</strong> के नेतृत्व में Sinux India Foundation का मूल सिद्धांत है कि सेवा कार्य कभी भी दिखावे या अतिशयोक्ति पर आधारित न हों। हमारा प्रत्येक कार्य दस्तावेज़ों, स्थानों और वास्तविक परिणामों के साथ प्रमाणित रहता है।
            </p>
            <div className="pt-1 flex flex-wrap gap-3">
              <Link
                href="/about"
                className="px-4 py-2 bg-stone-900 text-white text-xs font-bold rounded"
              >
                Discover More →
              </Link>
              <Link
                href="/transparency"
                className="px-4 py-2 border border-stone-400 text-xs font-bold rounded hover:bg-white"
              >
                Recognition & Legal Docs
              </Link>
            </div>
          </div>
          <div className="lg:col-span-7 space-y-4">
            <h2 className="text-2xl font-extrabold text-stone-900 border-l-4 border-[#2D6A4F] pl-3">
              {lang === "hi" ? "नवीनतम अपडेट्स (Latest Updates)" : "Latest Updates"}
            </h2>
            <div className="divide-y divide-stone-200 border border-stone-200 rounded-xl bg-white px-6">
              <div className="py-4">
                <span className="text-[11px] font-mono text-[#C84B31] font-bold">
                  JeevSathi Health Mission
                </span>
                <h3 className="text-sm font-extrabold text-stone-900 mt-0.5">
                  पलिया, बिजुआ और निघासन क्षेत्रों में निःशुल्क नेत्र एवं स्वास्थ्य जाँच शिविर संपन्न
                </h3>
                <p className="text-xs text-stone-600 mt-1">
                  ग्राम गोविंद नगर (पलिया), रामलझिना (बिजुआ - FOCUS नेत्रालय सहयोग) और छेदुई पतिया (निघासन) के शिविरों का विवरण /health-mission पर उपलब्ध है।
                </p>
              </div>
              <div className="py-4">
                <span className="text-[11px] font-mono text-[#2D6A4F] font-bold">
                  Digital Transparency & 80G
                </span>
                <h3 className="text-sm font-extrabold text-stone-900 mt-0.5">
                  सीधे UPI (0101785538@indus) और 80G रसीद सत्यापन पोर्टल सक्रिय
                </h3>
                <p className="text-xs text-stone-600 mt-1">
                  दानकर्ता बिना किसी गेटवे कटौती के सीधे संस्था को सहयोग भेजकर अपनी 80G रसीद प्राप्त कर सकते हैं।
                </p>
              </div>
              <div className="py-4">
                <span className="text-[11px] font-mono text-stone-600 font-bold">
                  Vishuna Computer Institute • Padariya Tula
                </span>
                <h3 className="text-sm font-extrabold text-stone-900 mt-0.5">
                  ग्रामीण विद्यार्थियों के लिए CCC एवं ADCA कंप्यूटर प्रशिक्षण बैच पंजीकरण जारी
                </h3>
                <p className="text-xs text-stone-600 mt-1">
                  इच्छुक विद्यार्थी /education पोर्टल पर ऑनलाइन पंजीकरण कर सकते हैं।
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* 8. Write to us */}
      <section className="bg-[#FAF9F6] border-t border-stone-200 py-16 px-4">
        <div className="max-w-4xl mx-auto bg-white p-6 sm:p-8 rounded-xl border border-stone-200 shadow-sm">
          <div className="mb-6">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#C84B31]">
              Get In Touch
            </span>
            <h2 className="text-2xl font-extrabold text-stone-900 mt-1">
              {lang === "hi" ? "हमें लिखें (Write to us)" : "Write to us"}
            </h2>
            <p className="text-xs text-stone-500 mt-1">
              अपना उद्देश्य चुनें और सीधे हमारी टीम से जुड़ें।
            </p>
          </div>
          {writeSent ? (
            <div className="py-8 text-center space-y-3">
              <div className="text-3xl">✅</div>
              <h3 className="font-bold text-lg text-[#2D6A4F]">
                आपका संदेश ({writeCategory}) दर्ज कर लिया गया है!
              </h3>
              <p className="text-xs text-stone-600">
                त्वरित संवाद के लिए आप सीधे {FOUNDATION_CONFIG.contact.phone} पर कॉल या WhatsApp कर सकते हैं।
              </p>
              <button
                onClick={() => {
                  setWriteSent(false);
                  setWriteName("");
                  setWritePhone("");
                  setWriteMsg("");
                }}
                className="px-4 py-2 bg-stone-900 text-white text-xs font-bold rounded"
              >
                अन्य संदेश भेजें
              </button>
            </div>
          ) : (
            <form onSubmit={handleWriteSubmit} className="space-y-4 text-sm">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">
                    विषय चुनें / Category *
                  </label>
                  <select
                    className="w-full border border-stone-300 rounded-md p-2.5 font-semibold"
                    value={writeCategory}
                    onChange={(e) => setWriteCategory(e.target.value)}
                  >
                    <option value="Internship/Volunteering">Internship / Volunteering</option>
                    <option value="Material Contributions">
                      Material Contributions (चारा, दवाइयाँ, कंप्यूटर)
                    </option>
                    <option value="CSR / Institutional Collaboration">
                      Institutional / CSR Collaboration
                    </option>
                    <option value="Health Camp Request">Organize Health / Eye Camp</option>
                    <option value="Others">Others</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">
                    आपका नाम / Name *
                  </label>
                  <input
                    required
                    type="text"
                    className="w-full border border-stone-300 rounded-md p-2.5"
                    value={writeName}
                    onChange={(e) => setWriteName(e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">
                    मोबाइल नंबर / Phone *
                  </label>
                  <input
                    required
                    type="tel"
                    className="w-full border border-stone-300 rounded-md p-2.5"
                    value={writePhone}
                    onChange={(e) => setWritePhone(e.target.value)}
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">
                  संक्षिप्त विवरण / Message *
                </label>
                <textarea
                  required
                  rows={3}
                  className="w-full border border-stone-300 rounded-md p-2.5"
                  value={writeMsg}
                  onChange={(e) => setWriteMsg(e.target.value)}
                />
              </div>
              <button
                type="submit"
                className="px-6 py-3 bg-[#C84B31] hover:bg-[#a93b24] text-white text-xs font-extrabold uppercase tracking-wider rounded-md transition"
              >
                Send Message →
              </button>
            </form>
          )}
        </div>
      </section>
      {/* Quick Direct UPI Modal */}
      {showDonate && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-white max-w-md w-full rounded-xl p-6 shadow-2xl space-y-4">
            <div className="flex justify-between items-center border-b pb-3">
              <h3 className="font-bold text-lg text-[#C84B31]">Direct UPI Donation (80G)</h3>
              <button onClick={() => setShowDonate(false)} className="font-bold text-lg">
                ✕
              </button>
            </div>
            <p className="text-sm text-stone-600">
              बिना किसी गेटवे शुल्क के सीधे संस्था के आधिकारिक UPI खाते में सहयोग करें:
            </p>
            <div className="bg-[#FAF9F6] p-4 rounded-lg border text-center">
              <p className="text-xs text-stone-500">Official UPI ID</p>
              <p className="font-mono font-bold text-lg text-stone-900 mt-1">
                {FOUNDATION_CONFIG.contact.upiId}
              </p>
              <button
                onClick={handleCopyUPI}
                className="mt-2 px-3 py-1 bg-stone-800 text-white text-xs rounded"
              >
                {copied ? "✓ Copied" : "Copy UPI ID"}
              </button>
            </div>
            <div className="flex justify-between items-center pt-2">
              <Link
                href="/donate"
                className="px-4 py-2 bg-[#2D6A4F] text-white text-xs font-bold rounded"
              >
                QR कोड व 80G रसीद फॉर्म खोलें →
              </Link>
              <button
                onClick={() => setShowDonate(false)}
                className="text-xs text-stone-500 hover:underline"
              >
                बंद करें
              </button>
            </div>
          </div>
        </div>
      )}
      {/* 9. Official Multi-Column Legal & Navigation Footer */}
      <div className="mt-auto">
        <Footer />
      </div>
    </div>
  );
}
