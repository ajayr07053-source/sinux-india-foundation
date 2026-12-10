"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { createClient } from "@/lib/supabase/client";
import { FOUNDATION_CONFIG } from "@/config/foundation";
export default function AboutPage() {
  const supabase = createClient();
  const [lang, setLang] = useState<"hi" | "en">("hi");
  const [team, setTeam] = useState<any[]>([]);
  const { legal, contact } = FOUNDATION_CONFIG;
  useEffect(() => {
    const fetchTeam = async () => {
      const { data } = await supabase
        .from("leadership_team")
        .select("*")
        .eq("is_active", true)
        .order("display_order", { ascending: true });
      if (data) setTeam(data);
    };
    fetchTeam();
  }, []);
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-stone-900">
      <Navbar
        lang={lang}
        setLang={setLang}
        onOpenDonate={() => (window.location.href = "/donate")}
        onOpenRescue={() => (window.location.href = "/rescue")}
      />
      {/* Header Banner */}
      <section className="bg-[#232724] text-white py-14 px-4 border-b-4 border-[#C84B31]">
        <div className="max-w-5xl mx-auto">
          <p className="text-xs font-bold uppercase tracking-widest text-amber-400">
            {lang === "hi" ? "विभाग A • संस्था की जानकारी" : "Department A • About Us"}
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold mt-2">
            {lang === "hi"
              ? "Sinux India Foundation — परिचय एवं कानूनी पारदर्शिता"
              : "About Sinux India Foundation — Identity & Legal Transparency"}
          </h1>
          <p className="text-stone-300 mt-3 max-w-3xl text-sm sm:text-base">
            {lang === "hi"
              ? "पड़रिया तुला (लखीमपुर खीरी, उत्तर प्रदेश) से संचालित एक पंजीकृत Section 8 गैर-लाभकारी संस्था, जो बेसहारा गोवंश सेवा, निःशुल्क शिक्षा और ग्रामीण स्वास्थ्य के लिए कार्यरत है।"
              : "A registered Section 8 non-profit organization operating from Padariya Tula (Lakhimpur Kheri, U.P.), dedicated to stray cattle welfare, free education, and rural healthcare."}
          </p>
        </div>
      </section>
      <main className="max-w-5xl mx-auto py-12 px-4 space-y-12">
        {/* 1. Founder & Leadership (Live from Admin Dashboard) */}
        <section id="founder" className="bg-white p-6 sm:p-8 rounded-xl border border-stone-200 shadow-sm space-y-6">
          <div>
            <span className="text-xs font-bold text-[#C84B31] uppercase">
              Founder, Board & Leadership Team
            </span>
            <h2 className="text-2xl font-extrabold mt-1">
              {lang === "hi" ? "संस्थापक, पदाधिकारी एवं नेतृत्व टीम" : "Founder & Leadership Team"}
            </h2>
          </div>
          {team.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {team.map((member) => (
                <div
                  key={member.id}
                  className="bg-[#FAF9F6] rounded-xl border border-stone-200 overflow-hidden flex flex-col"
                >
                  <div className="h-56 w-full bg-stone-200 flex items-center justify-center overflow-hidden">
                    {member.photo_url ? (
                      <img
                        src={member.photo_url}
                        alt={member.full_name}
                        className="w-full h-full object-cover object-top"
                      />
                    ) : (
                      <span className="text-4xl font-extrabold text-stone-400">
                        {member.full_name?.charAt(0)}
                      </span>
                    )}
                  </div>
                  <div className="p-5 space-y-1.5 flex-1">
                    <span className="inline-block bg-[#C84B31]/10 text-[#C84B31] text-[11px] font-bold px-2.5 py-0.5 rounded">
                      {member.designation}
                    </span>
                    <h3 className="text-lg font-extrabold text-stone-900">{member.full_name}</h3>
                    {member.bio && (
                      <p className="text-xs text-stone-600 leading-relaxed pt-1">{member.bio}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div>
              <h3 className="text-xl font-extrabold">
                {FOUNDATION_CONFIG.founder} — {FOUNDATION_CONFIG.founderTitle}
              </h3>
              <p className="text-stone-700 mt-2 text-sm sm:text-base leading-relaxed">
                {lang === "hi"
                  ? "अजय कश्यप (Ajay Kashyap) Sinux India Foundation के संस्थापक एवं अध्यक्ष हैं। ज़मीनी स्तर पर बेसहारा और घायल गोवंश की चिकित्सा, रात के समय सड़क दुर्घटनाओं से बचाव, ग्रामीण युवाओं के लिए निःशुल्क कंप्यूटर प्रशिक्षण (Vishuna Computer Institute के सहयोग से) तथा JeevSathi Health Mission के माध्यम से ग्रामीण स्वास्थ्य एवं नेत्र शिविरों का नेतृत्व कर रहे हैं।"
                  : "Ajay Kashyap is the Founder & President of Sinux India Foundation, leading grassroots initiatives in roadside cattle medical care, night-time reflective collar safety drives, free rural digital education, and community health & eye check-up camps under the JeevSathi Health Mission."}
              </p>
            </div>
          )}
        </section>
        {/* 2. Official Vision, Five Missions & Values */}
        <section id="mission" className="space-y-6">
          <div className="bg-[#232724] text-white p-6 sm:p-8 rounded-xl">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-400">{lang === "hi" ? "हमारी दृष्टि (Vision)" : "Our Vision"}</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold mt-2 leading-snug">{lang === "hi" ? "हर जीवन की रक्षा, हर बच्चे का भविष्य और हर समाज का सशक्तिकरण।" : "Protecting every life, nurturing every child's future and empowering every community."}</h2>
          </div>
          <div>
            <h2 className="text-2xl font-extrabold mb-4">{lang === "hi" ? "हमारे पाँच प्रमुख मिशन" : "Our Five Core Missions"}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { hi: "1. गौसेवा एवं पशु कल्याण", en: "1. Cow & Animal Welfare", hiDesc: "घायल पशुओं के उपचार में सहायता, सड़क सुरक्षा, चारा-पानी सहयोग तथा भविष्य में आश्रय एवं पशु चिकित्सा सुविधाओं के विकास के प्रयास।", enDesc: "Treatment support, road safety, fodder and water assistance, and efforts toward future shelter and veterinary facilities." },
                { hi: "2. शिक्षा एवं डिजिटल साक्षरता", en: "2. Education & Digital Literacy", hiDesc: "बच्चों और युवाओं के लिए शिक्षा, कंप्यूटर प्रशिक्षण, डिजिटल जागरूकता और कौशल विकास।", enDesc: "Education, computer training, digital awareness and skills development for children and youth." },
                { hi: "3. स्वास्थ्य एवं चिकित्सा सहायता", en: "3. Health & Medical Support", hiDesc: "स्वास्थ्य एवं नेत्र जाँच शिविर, चिकित्सा जागरूकता और जरूरतमंदों को सहायता व रेफरल।", enDesc: "Health and eye-screening camps, awareness, assistance and referrals for people in need." },
                { hi: "4. सामाजिक कल्याण एवं सशक्तिकरण", en: "4. Social Welfare & Empowerment", hiDesc: "बुजुर्गों, विधवाओं, दिव्यांगजनों, जरूरतमंद परिवारों, महिलाओं, बच्चों और युवाओं के लिए सहायता, सम्मान और सशक्तिकरण के प्रयास।", enDesc: "Support, dignity and empowerment for senior citizens, widows, persons with disabilities, families in need, women, children and youth." },
                { hi: "5. पर्यावरण एवं स्वच्छ समाज", en: "5. Environment & Clean Communities", hiDesc: "पौधारोपण, जल संरक्षण, स्वच्छता और पर्यावरण जागरूकता।", enDesc: "Tree planting, water conservation, cleanliness and environmental awareness." }
              ].map((m) => (
                <div key={m.en} className="bg-white p-6 rounded-xl border border-stone-200">
                  <h3 className="font-extrabold text-lg text-[#2D6A4F]">{lang === "hi" ? m.hi : m.en}</h3>
                  <p className="text-sm text-stone-700 mt-2 leading-relaxed">{lang === "hi" ? m.hiDesc : m.enDesc}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-white p-6 rounded-xl border border-stone-200">
            <h3 className="font-extrabold text-lg text-amber-700">{lang === "hi" ? "हमारे सिद्धांत (Core Values)" : "Our Core Values"}</h3>
            <p className="text-sm text-stone-700 mt-2 leading-relaxed">{lang === "hi" ? "पूर्ण पारदर्शिता, केवल सत्यापित तथ्यों पर आधारित जानकारी, गरिमा, समानता, अहिंसा, जवाबदेही और संसाधनों का जिम्मेदार उपयोग।" : "Transparency, verified information, dignity, equality, non-harm, accountability and responsible use of resources."}</p>
          </div>
          <p className="text-xs text-stone-500 leading-relaxed">{lang === "hi" ? "नोट: वर्तमान गतिविधियों और प्रस्तावित भविष्य की परियोजनाओं को अलग-अलग दर्शाया जाएगा। किसी योजना का उल्लेख उसके वर्तमान संचालन का दावा नहीं है।" : "Note: Ongoing activities and proposed future projects are identified separately. Mention of a plan does not imply it is currently operational."}</p>
        </section>
        {/* 3. Our Journey */}
        <section id="journey" className="bg-white p-6 sm:p-8 rounded-xl border border-stone-200 shadow-sm">
          <span className="text-xs font-bold text-[#2D6A4F] uppercase">Milestones</span>
          <h2 className="text-2xl font-extrabold mt-1">
            {lang === "hi" ? "हमारी यात्रा (Our Journey)" : "Our Journey"}
          </h2>
          <div className="mt-4 space-y-4 border-l-2 border-[#C84B31] pl-4 text-sm">
            <div>
              <span className="font-bold text-[#C84B31]">30 April 2025</span>
              <p className="text-stone-700">
                {lang === "hi"
                  ? "भारत सरकार के कॉर्पोरेट कार्य मंत्रालय (MCA) के अंतर्गत Section 8 Non-Profit Company (CIN: U85500UP2025NPL222746) के रूप में आधिकारिक पंजीकरण।"
                  : "Official incorporation as a Section 8 Non-Profit Company under the Ministry of Corporate Affairs (CIN: U85500UP2025NPL222746)."}
              </p>
            </div>
            <div>
              <span className="font-bold text-[#C84B31]">2025 – 2026</span>
              <p className="text-stone-700">
                {lang === "hi"
                  ? "आयकर अधिनियम के अंतर्गत 12A एवं 80G प्रमाणन प्राप्त हुआ तथा नीति आयोग के NGO Darpan (UP/2025/0621967) पर पंजीकरण पूर्ण हुआ।"
                  : "Obtained 12A & 80G tax-exemption registrations and completed NITI Aayog NGO Darpan enrollment (UP/2025/0621967)."}
              </p>
            </div>
            <div>
              <span className="font-bold text-[#C84B31]">Ground Operations (Lakhimpur Kheri)</span>
              <p className="text-stone-700">
                {lang === "hi"
                  ? "पड़रिया तुला, बिजुआ, पलिया और निघासन क्षेत्रों में JeevSathi Health Mission के तहत निःशुल्क नेत्र एवं स्वास्थ्य शिविर, गोवंश हेतु रिफ्लेक्टिव कॉलर बेल्ट अभियान और गौ जीवन आश्रय की शुरुआत।"
                  : "Executed free eye and medical camps under JeevSathi Health Mission, reflective collar safety drives for stray cattle, and initiated Gau Jeevan Ashray."}
              </p>
            </div>
          </div>
        </section>
        {/* 4. Official Registration & Legal Details Table */}
        <section id="legal" className="bg-white p-6 sm:p-8 rounded-xl border border-stone-200 shadow-sm">
          <span className="text-xs font-bold text-[#C84B31] uppercase">Verified Compliance</span>
          <h2 className="text-2xl font-extrabold mt-1">
            {lang === "hi" ? "पंजीकरण एवं कानूनी विवरण" : "Registration & Legal Details"}
          </h2>
          <div className="mt-5 overflow-x-auto">
            <table className="w-full text-sm text-left border border-stone-200">
              <tbody className="divide-y divide-stone-200">
                <tr className="bg-[#FAF9F6]">
                  <th className="p-3 font-semibold text-stone-700 w-1/3">Organization Name</th>
                  <td className="p-3 font-bold text-stone-900">{FOUNDATION_CONFIG.name}</td>
                </tr>
                <tr>
                  <th className="p-3 font-semibold text-stone-700">Legal Structure</th>
                  <td className="p-3">{legal.registrationType} (Registered: {legal.registrationDate})</td>
                </tr>
                <tr className="bg-[#FAF9F6]">
                  <th className="p-3 font-semibold text-stone-700">Corporate Identity Number (CIN)</th>
                  <td className="p-3 font-mono font-semibold">{legal.cin}</td>
                </tr>
                <tr>
                  <th className="p-3 font-semibold text-stone-700">Permanent Account Number (PAN)</th>
                  <td className="p-3 font-mono font-semibold">{legal.pan}</td>
                </tr>
                <tr className="bg-[#FAF9F6]">
                  <th className="p-3 font-semibold text-stone-700">12A Registration Number</th>
                  <td className="p-3 font-mono font-semibold">{legal.reg12A}</td>
                </tr>
                <tr>
                  <th className="p-3 font-semibold text-stone-700">80G Registration Number</th>
                  <td className="p-3 font-mono font-semibold text-[#2D6A4F]">{legal.reg80G}</td>
                </tr>
                <tr className="bg-[#FAF9F6]">
                  <th className="p-3 font-semibold text-stone-700">NGO Darpan Unique ID</th>
                  <td className="p-3 font-mono font-semibold">{legal.ngoDarpan}</td>
                </tr>
                <tr>
                  <th className="p-3 font-semibold text-stone-700">CSR-1 Status</th>
                  <td className="p-3 font-medium text-amber-800">{legal.csr1}</td>
                </tr>
                <tr className="bg-[#FAF9F6]">
                  <th className="p-3 font-semibold text-stone-700">Registered Office</th>
                  <td className="p-3">{FOUNDATION_CONFIG.address}</td>
                </tr>
                <tr>
                  <th className="p-3 font-semibold text-stone-700">Official Contact & Email</th>
                  <td className="p-3">{contact.phone} | {contact.email}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/transparency"
              className="px-4 py-2 bg-stone-900 text-white text-xs font-bold rounded hover:bg-stone-700"
            >
              प्रमाणपत्र देखें (View Certificates) →
            </Link>
            <Link
              href="/contact"
              className="px-4 py-2 border border-stone-400 text-stone-800 text-xs font-bold rounded hover:bg-stone-100"
            >
              संपर्क करें (Contact Us)
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
