"use client";
import React, { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { createClient } from "@/lib/supabase/client";
import { FOUNDATION_CONFIG } from "@/config/foundation";
const PROPOSED_CSR_MODELS = [
  {
    code: "CSR-MOD-01",
    tag: "Proposed Project Model • Animal Welfare",
    titleHi: "Animal Rescue Support & Road Safety Initiative",
    titleEn: "Animal Rescue Support & Road Safety Initiative",
    summaryHi:
      "घायल और बीमार पशुओं की पहचान, प्राथमिक उपचार, रेस्क्यू समन्वय तथा रात के समय सड़क दुर्घटना रोकने हेतु रिफ्लेक्टिव कॉलर बेल्ट अभियान।",
    summaryEn:
      "Identification, roadside first-aid, rescue coordination for injured stray cattle, and reflective collar belt safety drives.",
    budgetNote: "प्रोजेक्ट बजट एवं अवधि: Admin व कॉर्पोरेट साझेदार के प्रस्ताव में निर्धारित होगी।",
    outcomesHi: "चोटिल पशुओं को समय पर चिकित्सा सहायता और हाईवे/ग्रामीण मार्गों पर दुर्घटना जोखिम में कमी।",
  },
  {
    code: "CSR-MOD-02",
    tag: "Proposed Project Model • Rural Education",
    titleHi: "Rural Digital Literacy & Youth Skill Lab",
    titleEn: "Rural Digital Literacy & Youth Skill Lab",
    summaryHi:
      "लखीमपुर खीरी के ग्रामीण विद्यार्थियों और बालिकाओं के लिए निःशुल्क कंप्यूटर प्रशिक्षण (CCC/ADCA), डिजिटल साक्षरता और रोजगार उन्मुख कार्यशालाएँ।",
    summaryEn:
      "Free computer training (CCC/ADCA), digital literacy, and employability workshops for rural youth and girls.",
    budgetNote: "प्रोजेक्ट बजट एवं अवधि: बैच क्षमता व उपकरण आवश्यकता के अनुसार प्रस्तावित।",
    outcomesHi: "ग्रामीण युवाओं में व्यावहारिक कंप्यूटर दक्षता और स्थानीय/ऑनलाइन रोजगार के लिए तैयारी।",
  },
  {
    code: "CSR-MOD-03",
    tag: "Proposed Project Model • Community Health",
    titleHi: "JeevSathi Rural Eye & Health Screening Camps",
    titleEn: "JeevSathi Rural Eye & Health Screening Camps",
    summaryHi:
      "ग्रामीण व दुर्गम क्षेत्रों में सहयोगी चिकित्सालयों के साथ निःशुल्क नेत्र परीक्षण, सामान्य स्वास्थ्य जाँच और स्वास्थ्य जागरूकता शिविरों का संचालन।",
    summaryEn:
      "Organizing free eye screening and primary medical check-up camps in underserved villages with partner hospitals.",
    budgetNote: "प्रोजेक्ट बजट एवं अवधि: शिविरों की संख्या और चिकित्सा सहयोग के आधार पर तय।",
    outcomesHi: "समय पर दृष्टि दोष की पहचान और ग्रामीण परिवारों को निःशुल्क प्राथमिक स्वास्थ्य परामर्श।",
  },
];
export default function CSRPortalPage() {
  const supabase = createClient();
  const [lang, setLang] = useState<"hi" | "en">("hi");
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    company_name: "",
    contact_person: "",
    corporate_email: "",
    phone: "",
    message: "",
  });
  const handleEnquiry = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const { error } = await supabase.from("csr_enquiries").insert([
      {
        company_name: form.company_name,
        contact_person: form.contact_person,
        corporate_email: form.corporate_email,
        phone: form.phone,
        message: form.message,
      },
    ]);
    setLoading(false);
    if (error) {
      alert(
        `त्रुटि: ${error.message}\nकृपया सुनिश्चित करें कि Supabase में csr_enquiries टेबल बन चुकी है।`
      );
      return;
    }
    setSubmitted(true);
  };
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-stone-900">
      <Navbar
        lang={lang}
        setLang={setLang}
        onOpenDonate={() => (window.location.href = "/donate")}
        onOpenRescue={() => (window.location.href = "/rescue")}
      />
      {/* Header Banner */}
      <section className="bg-[#1F2421] text-white py-14 px-4 border-b-4 border-[#C84B31]">
        <div className="max-w-6xl mx-auto">
          <span className="inline-block bg-[#C84B31] text-white text-xs font-bold px-3 py-1 rounded uppercase tracking-wider">
            {lang === "hi"
              ? "विभाग F • CSR एवं कॉर्पोरेट साझेदारी पोर्टल"
              : "Department F • CSR & Corporate Partnership Portal"}
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold mt-2">
            {lang === "hi"
              ? "पारदर्शी और प्रभावशाली ग्रामीण विकास के लिए कॉर्पोरेट साझेदारी"
              : "Corporate Partnerships for Verifiable Grassroots Impact"}
          </h1>
          <p className="text-stone-300 mt-3 max-w-3xl text-sm sm:text-base">
            {lang === "hi"
              ? "Sinux India Foundation एक पंजीकृत Section 8 गैर-लाभकारी संस्था (12A एवं 80G प्रमाणित) है, जो लखीमपुर खीरी (उ.प्र.) में पशु कल्याण, निःशुल्क कंप्यूटर शिक्षा और ग्रामीण स्वास्थ्य के क्षेत्र में कार्यरत है।"
              : "Sinux India Foundation is a registered Section 8 non-profit (12A & 80G certified) executing accountable grassroots initiatives in animal welfare, rural education, and community health."}
          </p>
        </div>
      </section>
      <main className="max-w-6xl mx-auto py-12 px-4 space-y-12">
        {/* CSR Compliance Snapshot */}
        <section id="documents" className="bg-white p-6 sm:p-8 rounded-xl border border-stone-200 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b pb-4">
            <div>
              <span className="text-xs font-bold text-[#2D6A4F] uppercase">
                Due Diligence & Legal Readiness
              </span>
              <h2 className="text-xl sm:text-2xl font-extrabold text-stone-900 mt-1">
                संस्था की कानूनी स्थिति एवं CSR दस्तावेज़
              </h2>
            </div>
            <Link
              href="/transparency"
              className="text-xs font-bold text-[#C84B31] hover:underline"
            >
              सभी प्रमाणपत्र एवं पारदर्शिता पेज देखें →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-5 text-xs">
            <div className="bg-[#FAF9F6] p-4 rounded-lg border border-stone-200">
              <p className="text-stone-500 font-semibold">Entity & Incorporation</p>
              <p className="font-bold text-stone-900 mt-1">Section 8 Company (30 Apr 2025)</p>
              <p className="font-mono text-[11px] text-stone-600 mt-0.5">
                CIN: {FOUNDATION_CONFIG.legal.cin}
              </p>
            </div>
            <div className="bg-[#FAF9F6] p-4 rounded-lg border border-stone-200">
              <p className="text-stone-500 font-semibold">12A & 80G Tax Status</p>
              <p className="font-bold text-[#2D6A4F] mt-1">Active & Certified</p>
              <p className="font-mono text-[11px] text-stone-600 mt-0.5">
                80G: {FOUNDATION_CONFIG.legal.reg80G}
              </p>
            </div>
            <div className="bg-[#FAF9F6] p-4 rounded-lg border border-stone-200">
              <p className="text-stone-500 font-semibold">NITI Aayog NGO Darpan</p>
              <p className="font-bold text-stone-900 mt-1">Registered Entity</p>
              <p className="font-mono text-[11px] text-stone-600 mt-0.5">
                ID: {FOUNDATION_CONFIG.legal.ngoDarpan}
              </p>
            </div>
            <div className="bg-amber-50 p-4 rounded-lg border border-amber-300">
              <p className="text-amber-900 font-semibold">MCA CSR-1 Status</p>
              <p className="font-bold text-amber-950 mt-1">{FOUNDATION_CONFIG.legal.csr1}</p>
              <p className="text-[11px] text-amber-800 mt-0.5">
                नंबर प्राप्त होते ही पोर्टल पर अपडेट होगा।
              </p>
            </div>
          </div>
        </section>
        {/* Proposed Project Models (Strictly marked as Proposed Design Examples) */}
        <section id="projects" className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <h2 className="text-2xl font-extrabold text-stone-900 border-l-4 border-[#C84B31] pl-3">
                {lang === "hi"
                  ? "प्रस्तावित CSR प्रोजेक्ट मॉडल (Proposed Project Templates)"
                  : "Proposed CSR Project Models"}
              </h2>
              <p className="text-xs text-stone-500 mt-1 pl-4">
                नोट: नीचे दिए गए प्रोजेक्ट मॉडल कॉर्पोरेट साझेदारी की रूपरेखा हैं; वास्तविक बजट और लक्ष्य संयुक्त प्रस्ताव में निर्धारित किए जाते हैं।
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PROPOSED_CSR_MODELS.map((proj) => (
              <div
                key={proj.code}
                className="bg-white p-6 rounded-xl border border-stone-200 shadow-sm flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2">
                  <span className="inline-block bg-stone-100 text-stone-700 text-[11px] font-bold px-2.5 py-0.5 rounded">
                    {proj.tag}
                  </span>
                  <h3 className="text-lg font-extrabold text-stone-900">
                    {lang === "hi" ? proj.titleHi : proj.titleEn}
                  </h3>
                  <p className="text-sm text-stone-600 leading-relaxed">
                    {lang === "hi" ? proj.summaryHi : proj.summaryEn}
                  </p>
                </div>
                <div className="pt-3 border-t border-stone-100 text-xs space-y-1.5 text-stone-700">
                  <p>
                    <strong>बजट एवं अवधि:</strong> {proj.budgetNote}
                  </p>
                  <p>
                    <strong>अपेक्षित परिणाम:</strong> {proj.outcomesHi}
                  </p>
                  <p className="text-[#2D6A4F] font-semibold">
                    • प्रगति रिपोर्ट: फोटो, स्थान और प्रमाणित खर्च विवरण सहित
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
        {/* Corporate Partner Enquiry Form (Connected to Supabase) */}
        <section id="enquiry" className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-xl border border-stone-200 shadow-sm">
            {submitted ? (
              <div className="py-10 text-center space-y-3">
                <div className="text-4xl">🤝</div>
                <h3 className="text-2xl font-extrabold text-[#2D6A4F]">
                  {lang === "hi"
                    ? "CSR साझेदारी अनुरोध प्राप्त हुआ!"
                    : "Corporate Partnership Enquiry Received!"}
                </h3>
                <p className="text-sm text-stone-600 max-w-md mx-auto">
                  धन्यवाद! हमारी टीम आपके संगठन से शीघ्र संपर्क करेगी और विस्तृत प्रोजेक्ट प्रस्ताव व दस्तावेज़ साझा करेगी।
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setForm({
                      company_name: "",
                      contact_person: "",
                      corporate_email: "",
                      phone: "",
                      message: "",
                    });
                  }}
                  className="px-5 py-2 bg-stone-900 text-white text-xs font-bold rounded-md"
                >
                  नया अनुरोध भेजें
                </button>
              </div>
            ) : (
              <form onSubmit={handleEnquiry} className="space-y-4 text-sm">
                <h2 className="text-xl font-extrabold text-stone-900 border-b pb-3">
                  {lang === "hi"
                    ? "कॉर्पोरेट पार्टनर पूछताछ फॉर्म (Corporate Partner Enquiry)"
                    : "Corporate Partner Enquiry Form"}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-stone-700 mb-1">
                      कंपनी / संस्था का नाम *
                    </label>
                    <input
                      required
                      type="text"
                      className="w-full border border-stone-300 rounded-md p-2.5"
                      value={form.company_name}
                      onChange={(e) => setForm({ ...form, company_name: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-stone-700 mb-1">
                      संपर्क व्यक्ति का नाम एवं पद *
                    </label>
                    <input
                      required
                      type="text"
                      className="w-full border border-stone-300 rounded-md p-2.5"
                      value={form.contact_person}
                      onChange={(e) => setForm({ ...form, contact_person: e.target.value })}
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-stone-700 mb-1">
                      आधिकारिक ईमेल / Corporate Email *
                    </label>
                    <input
                      required
                      type="email"
                      className="w-full border border-stone-300 rounded-md p-2.5"
                      value={form.corporate_email}
                      onChange={(e) => setForm({ ...form, corporate_email: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-stone-700 mb-1">
                      मोबाइल / फ़ोन नंबर *
                    </label>
                    <input
                      required
                      type="tel"
                      className="w-full border border-stone-300 rounded-md p-2.5"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">
                    रुचि का क्षेत्र एवं संदेश (Project Interest & Message) *
                  </label>
                  <textarea
                    required
                    rows={4}
                    placeholder="आप किस प्रोजेक्ट (पशु कल्याण, शिक्षा, या स्वास्थ्य शिविर) में साझेदारी करना चाहते हैं..."
                    className="w-full border border-stone-300 rounded-md p-2.5"
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 bg-[#C84B31] hover:bg-[#a93b24] text-white font-bold rounded-md transition"
                >
                  {loading ? "भेजा जा रहा है..." : "CSR साझेदारी पूछताछ सबमिट करें"}
                </button>
              </form>
            )}
          </div>
          {/* Right 5 Columns: Direct Leadership Contact */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white p-6 rounded-xl border border-stone-200 shadow-sm space-y-3">
              <span className="text-xs font-bold text-[#C84B31] uppercase">Direct Coordination</span>
              <h3 className="text-lg font-extrabold">CSR एवं संस्थागत संवाद</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                प्रस्ताव दस्तावेज़, स्थल निरीक्षण (Field Visit — पड़रिया तुला, लखीमपुर खीरी) या बजट चर्चा के लिए सीधे संस्थापक से संपर्क करें:
              </p>
              <div className="text-xs space-y-1 pt-2 border-t">
                <p>
                  <strong>Founder & President:</strong> {FOUNDATION_CONFIG.founder}
                </p>
                <p>
                  <strong>Phone:</strong> +91 {FOUNDATION_CONFIG.contact.phone}
                </p>
                <p>
                  <strong>Email:</strong> {FOUNDATION_CONFIG.contact.email}
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
