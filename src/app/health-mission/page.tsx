"use client";
import React, { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { FOUNDATION_CONFIG } from "@/config/foundation";
const VERIFIED_CAMPS = [
  {
    code: "JHM CAMP-6",
    titleHi: "निःशुल्क नेत्र एवं सामान्य स्वास्थ्य जाँच शिविर — गोविंद नगर",
    titleEn: "Free Eye & General Health Check-up Camp — Govind Nagar",
    location: "ग्राम गोविंद नगर, पलिया, लखीमपुर खीरी (उ.प्र.)",
    date: "September 2026",
    type: "Eye Check-up & General Health",
    status: "Completed",
  },
  {
    code: "FOCUS-BIJUWA",
    titleHi: "निःशुल्क नेत्र परीक्षण शिविर (FOCUS नेत्रालय के सहयोग से)",
    titleEn: "Free Eye Check-up Camp (In Collaboration with FOCUS Netralaya)",
    location: "रामलझिना, बिजुआ, लखीमपुर खीरी (उ.प्र.)",
    date: "24 September 2026",
    type: "Eye Screening Camp",
    status: "Completed",
  },
  {
    code: "JHM CAMP-7",
    titleHi: "निःशुल्क नेत्र एवं स्वास्थ्य परीक्षण शिविर — छेदुई पतिया",
    titleEn: "Free Eye & Medical Camp — Chhedui Patiyan",
    location: "ग्राम छेदुई पतिया, निघासन, लखीमपुर खीरी (उ.प्र.)",
    date: "September 2026",
    type: "Eye Check-up & General Health",
    status: "Completed",
  },
];
export default function HealthMissionPage() {
  const [lang, setLang] = useState<"hi" | "en">("hi");
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-stone-900">
      <Navbar
        lang={lang}
        setLang={setLang}
        onOpenDonate={() => (window.location.href = "/donate?purpose=health")}
        onOpenRescue={() => (window.location.href = "/rescue")}
      />
      {/* Header Banner */}
      <section className="bg-[#232724] text-white py-14 px-4 border-b-4 border-[#C84B31]">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-3 mb-2">
            <img
              src="/images/jeevsathi-logo.jpg"
              alt="JeevSathi Logo"
              className="h-14 w-auto bg-white p-1.5 rounded-lg object-contain"
            />
            <span className="inline-block bg-[#C84B31] text-white text-xs font-bold px-3 py-1 rounded uppercase tracking-wider">
              {lang === "hi"
                ? "विभाग E • JeevSathi Health Mission"
                : "Department E • JeevSathi Health Mission"}
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold mt-2">
            {lang === "hi"
              ? "ग्रामीण स्वास्थ्य मिशन एवं निःशुल्क नेत्र शिविर"
              : "Community Health Mission & Free Eye Check-up Camps"}
          </h1>
          <p className="text-stone-300 mt-3 max-w-3xl text-sm sm:text-base">
            {lang === "hi"
              ? "Sinux India Foundation द्वारा JeevSathi Health Mission के अंतर्गत लखीमपुर खीरी के दूरस्थ ग्रामीण क्षेत्रों में निःशुल्क नेत्र परीक्षण, प्राथमिक स्वास्थ्य जाँच और स्वास्थ्य जागरूकता शिविर आयोजित किए जाते हैं।"
              : "Under the JeevSathi Health Mission, Sinux India Foundation organizes free eye screenings, primary medical check-ups, and health awareness camps in rural Lakhimpur Kheri."}
          </p>
        </div>
      </section>
      <main className="max-w-6xl mx-auto py-12 px-4 space-y-12">
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-xl border border-stone-200 shadow-sm">
            <h3 className="font-extrabold text-lg text-[#C84B31]">
              {lang === "hi" ? "निःशुल्क नेत्र जाँच शिविर" : "Free Eye Check-up Camps"}
            </h3>
            <p className="text-sm text-stone-600 mt-2 leading-relaxed">
              सहयोगी नेत्र चिकित्सालयों (जैसे FOCUS नेत्रालय) के विशेषज्ञ डॉक्टरों द्वारा ग्रामीण बुजुर्गों और नागरिकों की निःशुल्क दृष्टि जाँच एवं परामर्श।
            </p>
          </div>
          <div className="bg-white p-6 rounded-xl border border-stone-200 shadow-sm">
            <h3 className="font-extrabold text-lg text-[#2D6A4F]">
              {lang === "hi" ? "प्राथमिक स्वास्थ्य परीक्षण" : "General Health Check-ups"}
            </h3>
            <p className="text-sm text-stone-600 mt-2 leading-relaxed">
              रक्तचाप (BP), शुगर (Blood Sugar), सामान्य मौसमी बीमारियों की जाँच और चिकित्सकीय परामर्श की सुविधा।
            </p>
          </div>
          <div className="bg-white p-6 rounded-xl border border-stone-200 shadow-sm">
            <h3 className="font-extrabold text-lg text-amber-700">
              {lang === "hi" ? "JeevSathi हेल्थ कार्ड पंजीकरण" : "JeevSathi Health Card Registration"}
            </h3>
            <p className="text-sm text-stone-600 mt-2 leading-relaxed">
              ग्रामीण परिवारों को स्वास्थ्य शिविरों और सहयोगी चिकित्सा सेवाओं से जोड़ने के लिए JeevSathi स्वास्थ्य पहचान कार्ड पंजीकरण।
            </p>
          </div>
        </section>
        <section id="camps">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-2">
            <h2 className="text-2xl font-extrabold text-stone-900 border-l-4 border-[#2D6A4F] pl-3">
              {lang === "hi"
                ? "आयोजित स्वास्थ्य एवं नेत्र शिविर (Verified Camp Log)"
                : "Completed Health & Eye Camps (Verified Log)"}
            </h2>
            <span className="text-xs text-stone-500">
              * केवल प्रमाणित स्थान एवं तिथियाँ ही सूचीबद्ध हैं।
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {VERIFIED_CAMPS.map((camp) => (
              <div
                key={camp.code}
                className="bg-white p-6 rounded-xl border border-stone-200 shadow-sm space-y-3"
              >
                <div className="flex justify-between items-center">
                  <span className="text-xs font-mono font-bold bg-stone-900 text-white px-2.5 py-0.5 rounded">
                    {camp.code}
                  </span>
                  <span className="text-xs font-bold bg-green-100 text-[#2D6A4F] px-2.5 py-0.5 rounded-full">
                    {camp.status}
                  </span>
                </div>
                <h3 className="font-extrabold text-base text-stone-900">
                  {lang === "hi" ? camp.titleHi : camp.titleEn}
                </h3>
                <div className="text-xs text-stone-600 space-y-1 pt-1 border-t">
                  <p><strong>स्थान:</strong> {camp.location}</p>
                  <p><strong>अवधि:</strong> {camp.date}</p>
                  <p><strong>श्रेणी:</strong> {camp.type}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
        <section
          id="partners"
          className="bg-white p-6 sm:p-8 rounded-xl border border-stone-200 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-6"
        >
          <div className="space-y-2 max-w-2xl">
            <span className="text-xs font-bold text-[#C84B31] uppercase">
              Medical Partners & Village Coordinators
            </span>
            <h2 className="text-xl sm:text-2xl font-extrabold">
              अपने गाँव में निःशुल्क स्वास्थ्य या नेत्र शिविर आयोजित कराएँ
            </h2>
            <p className="text-sm text-stone-600">
              ग्राम प्रधान, सामाजिक कार्यकर्ता, चिकित्सक या अस्पताल JeevSathi Health Mission के साथ मिलकर ग्रामीण स्वास्थ्य शिविर आयोजित करने के लिए संपर्क कर सकते हैं।
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href="/contact"
              className="px-5 py-2.5 bg-[#2D6A4F] hover:bg-[#22523c] text-white text-xs font-bold rounded-md transition"
            >
              शिविर हेतु संपर्क करें →
            </Link>
            <a
              href={`tel:${FOUNDATION_CONFIG.contact.phone}`}
              className="px-5 py-2.5 border border-stone-300 text-xs font-bold rounded-md hover:bg-stone-100"
            >
              कॉल: {FOUNDATION_CONFIG.contact.phone}
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
