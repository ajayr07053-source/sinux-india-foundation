"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { createClient } from "@/lib/supabase/client";
import { FOUNDATION_CONFIG } from "@/config/foundation";
export default function TransparencyPage() {
  const supabase = createClient();
  const [lang, setLang] = useState<"hi" | "en">("hi");
  const [activities, setActivities] = useState<any[]>([]);
  const [selectedCat, setSelectedCat] = useState("All");
  const { legal, contact } = FOUNDATION_CONFIG;
  useEffect(() => {
    const loadActivities = async () => {
      const { data } = await supabase
        .from("ground_activities")
        .select("*")
        .order("activity_date", { ascending: false });
      if (data) setActivities(data);
    };
    loadActivities();
  }, []);
  const filteredActivities =
    selectedCat === "All"
      ? activities
      : activities.filter((item) => item.category === selectedCat);
  const CERTIFICATES = [
    {
      title: "Certificate of Incorporation (Section 8 Company)",
      authority: "Ministry of Corporate Affairs (Govt. of India)",
      regNo: legal.cin,
      status: "Verified & Active",
    },
    {
      title: "Income Tax Section 12A Registration",
      authority: "Income Tax Department, Govt. of India",
      regNo: legal.reg12A,
      status: "Verified & Active",
    },
    {
      title: "Income Tax Section 80G Tax Exemption Certificate",
      authority: "Income Tax Department, Govt. of India",
      regNo: legal.reg80G,
      status: "Verified & Active",
    },
    {
      title: "NITI Aayog NGO Darpan Enrollment",
      authority: "NITI Aayog, Govt. of India",
      regNo: legal.ngoDarpan,
      status: "Verified & Active",
    },
    {
      title: "Permanent Account Number (PAN)",
      authority: "Income Tax Department",
      regNo: legal.pan,
      status: "Verified & Active",
    },
    {
      title: "MCA Form CSR-1 Registration",
      authority: "Ministry of Corporate Affairs",
      regNo: legal.csr1,
      status: "Awaiting Approval Number",
    },
  ];
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-stone-900">
      <Navbar
        lang={lang}
        setLang={setLang}
        onOpenDonate={() => (window.location.href = "/donate")}
        onOpenRescue={() => (window.location.href = "/rescue")}
      />
      <section className="bg-[#232724] text-white py-14 px-4 border-b-4 border-[#2D6A4F]">
        <div className="max-w-6xl mx-auto">
          <span className="inline-block bg-[#2D6A4F] text-white text-xs font-bold px-3 py-1 rounded uppercase tracking-wider">
            {lang === "hi"
              ? "विभाग H • पारदर्शिता, प्रमाणपत्र एवं कार्य अभिलेख"
              : "Department H • Transparency, Certificates & Ground Log"}
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold mt-2">
            {lang === "hi"
              ? "सार्वजनिक पारदर्शिता, वैधानिक प्रमाणपत्र एवं कार्य गैलरी"
              : "Public Transparency, Statutory Records & Verified Ground Work"}
          </h1>
          <p className="text-stone-300 mt-3 max-w-3xl text-sm sm:text-base">
            {lang === "hi"
              ? "कब, कहाँ और क्या कार्य किया गया — प्रत्येक गतिविधि की वास्तविक फोटो, तारीख और स्थान का प्रमाणित अभिलेख।"
              : "A date-wise, location-verified photographic record of every grassroots initiative executed by Sinux India Foundation."}
          </p>
        </div>
      </section>
      <main className="max-w-6xl mx-auto py-12 px-4 space-y-14">
        {/* 1. Verified Ground Work Photo & Date-Wise Timeline */}
        <section id="gallery" className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase text-[#C84B31]">
                Verified Ground Work & Activity Timeline
              </span>
              <h2 className="text-2xl font-extrabold text-stone-900 mt-1">
                {lang === "hi"
                  ? "कब क्या काम हुआ — वास्तविक फोटो एवं विवरण"
                  : "Chronological Ground Work Gallery"}
              </h2>
            </div>
            {/* Category Filter */}
            <select
              value={selectedCat}
              onChange={(e) => setSelectedCat(e.target.value)}
              className="border border-stone-300 bg-white rounded-md px-3 py-2 text-xs font-bold"
            >
              <option value="All">सभी कार्य (All Categories)</option>
              <option value="Animal Rescue & Cow Care">Animal Rescue & Cow Care</option>
              <option value="Reflective Collar Drive">Reflective Collar Drive</option>
              <option value="Health & Eye Camp">Health & Eye Camp</option>
              <option value="Free Computer Education">Free Computer Education</option>
              <option value="Rural Development">Rural Development</option>
              <option value="JeevSathi Project">JeevSathi Project</option>
            </select>
          </div>
          {filteredActivities.length === 0 ? (
            <div className="bg-white p-8 rounded-xl border border-stone-200 text-center space-y-2">
              <p className="text-sm font-bold text-stone-700">
                इस श्रेणी में अभी कोई कार्य रिपोर्ट प्रकाशित नहीं हुई है।
              </p>
              <p className="text-xs text-stone-500">
                Admin Dashboard (/admin) से फोटो, तारीख और स्थान अपलोड होते ही वह यहाँ स्वतः दिखाई देगी।
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredActivities.map((act) => (
                <article
                  key={act.id}
                  className="bg-white rounded-xl border border-stone-200 shadow-sm overflow-hidden flex flex-col"
                >
                  {act.photo_url && (
                    <div className="h-52 w-full bg-stone-100 overflow-hidden">
                      <img
                        src={act.photo_url}
                        alt={act.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                  <div className="p-5 space-y-2.5 flex-1 flex flex-col justify-between">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2 text-[11px]">
                        <span className="bg-[#2D6A4F]/10 text-[#2D6A4F] font-bold px-2.5 py-0.5 rounded">
                          {act.category}
                        </span>
                        <span className="font-mono font-bold text-stone-600">
                          📅 {act.activity_date}
                        </span>
                      </div>
                      <h3 className="font-extrabold text-base text-stone-900 leading-snug">
                        {act.title}
                      </h3>
                      <p className="text-xs font-semibold text-[#C84B31]">📍 {act.location}</p>
                      <p className="text-xs text-stone-600 leading-relaxed">{act.description}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
        {/* 2. Statutory Registration Certificates */}
        <section id="certs" className="space-y-5">
          <h2 className="text-2xl font-extrabold text-stone-900 border-l-4 border-[#C84B31] pl-3">
            {lang === "hi"
              ? "वैधानिक पंजीकरण एवं कर-छूट प्रमाणपत्र"
              : "Statutory Registrations & Tax-Exemption Certificates"}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {CERTIFICATES.map((cert) => (
              <div
                key={cert.title}
                className="bg-white p-5 rounded-xl border border-stone-200 shadow-sm flex flex-col justify-between space-y-3"
              >
                <div>
                  <span
                    className={`inline-block text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                      cert.status.includes("Verified")
                        ? "bg-green-100 text-[#2D6A4F]"
                        : "bg-amber-100 text-amber-900"
                    }`}
                  >
                    {cert.status}
                  </span>
                  <h3 className="font-extrabold text-base text-stone-900 mt-2">{cert.title}</h3>
                  <p className="text-xs text-stone-500 mt-1">{cert.authority}</p>
                </div>
                <div className="bg-[#FAF9F6] p-3 rounded border border-stone-200 text-xs">
                  <p className="text-stone-500">Registration / Reference No:</p>
                  <p className="font-mono font-bold text-stone-900 mt-0.5 break-all">{cert.regNo}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
        {/* 3. Annual & Financial Accountability */}
        <section id="reports" className="bg-white p-6 sm:p-8 rounded-xl border border-stone-200 shadow-sm space-y-3">
          <span className="text-xs font-bold text-[#2D6A4F] uppercase">Financial Accountability</span>
          <h2 className="text-xl font-extrabold text-stone-900">
            वार्षिक रिपोर्ट, वित्तीय विवरण एवं ऑडिट रिपोर्ट
          </h2>
          <p className="text-sm text-stone-700 leading-relaxed">
            संस्था का निगमन <strong>{legal.registrationDate}</strong> को हुआ है। हमारी Zero-Fabrication नीति के अनुसार चार्टर्ड अकाउंटेंट (CA) द्वारा प्रमाणित प्रथम वित्तीय वर्ष की ऑडिट रिपोर्ट एवं वार्षिक रिपोर्ट पूर्ण होते ही यहाँ PDF रूप में प्रकाशित की जाएगी। सत्यापन हेतु संपर्क:{" "}
            <span className="font-mono font-semibold">{contact.email}</span>
          </p>
        </section>
      </main>
      <Footer />
    </div>
  );
}
