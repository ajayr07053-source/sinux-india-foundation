"use client";
import React, { useMemo, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { FOUNDATION_CONFIG } from "@/config/foundation";
import { createClient } from "@/lib/supabase/client";
export default function ContactPage() {
  const supabase = useMemo(() => createClient(), []);
  const [lang, setLang] = useState<"hi" | "en">("hi");
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [form, setForm] = useState({
    name: "",
    phone: "",
    subject: "General Inquiry",
    message: "",
  });
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg("");
    const { error } = await supabase.from("contact_enquiries").insert({
      name: form.name.trim(), phone: form.phone.trim(),
      subject: form.subject, message: form.message.trim(),
    });
    setSubmitting(false);
    if (error) {
      setErrorMsg("संदेश अभी जमा नहीं हो पाया। कृपया कुछ देर बाद दोबारा प्रयास करें या फोन/WhatsApp करें।");
      return;
    }
    setSent(true);
  };
  // बिना किसी API शुल्क के लाइव Google Maps Embed URL
  const mapEmbedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(
    FOUNDATION_CONFIG.address
  )}&t=&z=14&ie=UTF8&iwloc=&output=embed`;
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-stone-900">
      <Navbar
        lang={lang}
        setLang={setLang}
        onOpenDonate={() => (window.location.href = "/donate")}
        onOpenRescue={() => (window.location.href = "/rescue")}
      />
      {/* Header */}
      <section className="bg-[#232724] text-white py-14 px-4 border-b-4 border-[#C84B31]">
        <div className="max-w-6xl mx-auto">
          <p className="text-xs font-bold uppercase tracking-widest text-amber-400">
            {lang === "hi" ? "संपर्क सूत्र • Contact Us" : "Get In Touch • Contact Us"}
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold mt-2">
            {lang === "hi"
              ? "Sinux India Foundation से जुड़ें"
              : "Connect with Sinux India Foundation"}
          </h1>
          <p className="text-stone-300 mt-2 text-sm sm:text-base max-w-2xl">
            {lang === "hi"
              ? "पशु सहायता, स्वास्थ्य शिविर, शिक्षा सहयोग या CSR साझेदारी के लिए सीधे संपर्क करें।"
              : "Reach out directly for animal rescue coordination, health camps, educational support, or CSR partnerships."}
          </p>
        </div>
      </section>
      <main className="max-w-6xl mx-auto py-12 px-4 space-y-10">
        {/* Top Grid: Official Details + Inquiry Form */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Left: Official Contact Details & Social Media Card */}
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-xl border border-stone-200 shadow-sm space-y-4">
              <h2 className="text-xl font-extrabold text-stone-900 border-b pb-2">
                {lang === "hi" ? "आधिकारिक कार्यालय एवं संपर्क" : "Official Office & Helplines"}
              </h2>
              <div>
                <p className="text-xs font-bold uppercase text-[#C84B31]">Registered Office</p>
                <p className="text-sm text-stone-800 mt-1">{FOUNDATION_CONFIG.address}</p>
              </div>
              <div>
                <p className="text-xs font-bold uppercase text-[#2D6A4F]">Helpline & Rescue SOS</p>
                <p className="text-base font-bold text-stone-900 mt-1">
                  <a href={`tel:${FOUNDATION_CONFIG.contact.phone}`} className="hover:underline">
                    +91 {FOUNDATION_CONFIG.contact.phone}
                  </a>
                </p>
              </div>
              <div>
                <p className="text-xs font-bold uppercase text-stone-500">Official Email</p>
                <p className="text-sm font-mono text-stone-900 mt-1">
                  <a href={`mailto:${FOUNDATION_CONFIG.contact.email}`} className="hover:underline">
                    {FOUNDATION_CONFIG.contact.email}
                  </a>
                </p>
              </div>
              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href={`https://wa.me/${FOUNDATION_CONFIG.contact.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 bg-[#2D6A4F] hover:bg-[#22523c] text-white text-xs font-bold rounded-md transition"
                >
                  WhatsApp पर संदेश भेजें →
                </a>
                <a
                  href={`tel:${FOUNDATION_CONFIG.contact.phone}`}
                  className="px-4 py-2 border border-stone-400 text-stone-800 text-xs font-bold rounded-md hover:bg-stone-100 transition"
                >
                  सीधे कॉल करें
                </a>
              </div>
            </div>
            {/* Social Media Card */}
            <div className="bg-white p-6 rounded-xl border border-stone-200 shadow-sm space-y-3">
              <span className="text-xs font-bold uppercase text-[#C84B31]">
                Official Digital Channels
              </span>
              <h3 className="text-lg font-extrabold text-stone-900">
                {lang === "hi"
                  ? "सोशल मीडिया पर हमारे कार्य देखें"
                  : "Follow Our Ground Work on Social Media"}
              </h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                रेस्क्यू अभियानों, गोवंश सेवा और ग्रामीण स्वास्थ्य शिविरों के नियमित अपडेट के लिए हमारे आधिकारिक चैनलों से जुड़ें:
              </p>
              <div className="grid grid-cols-3 gap-3 pt-1 text-center text-xs font-bold">
                <a
                  href={FOUNDATION_CONFIG.social.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2.5 px-3 rounded-lg bg-red-600 hover:bg-red-700 text-white shadow-sm transition"
                >
                  ▶ YouTube
                </a>
                <a
                  href={FOUNDATION_CONFIG.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2.5 px-3 rounded-lg bg-pink-600 hover:bg-pink-700 text-white shadow-sm transition"
                >
                  📸 Instagram
                </a>
                <a
                  href={FOUNDATION_CONFIG.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2.5 px-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white shadow-sm transition"
                >
                  📘 Facebook
                </a>
              </div>
            </div>
            <div className="bg-amber-50 border border-amber-200 p-4 rounded-xl text-xs text-amber-900 space-y-1">
              <p className="font-bold">घायल पशु की आपातकालीन सूचना के लिए:</p>
              <p>
                कृपया फोन या WhatsApp पर पशु की फोटो और सटीक लोकेशन साझा करें ताकि नज़दीकी स्वयंसेवक तुरंत पहुँच सकें।
              </p>
            </div>
          </div>
          {/* Right: Quick Inquiry Form */}
          <div className="bg-white p-6 rounded-xl border border-stone-200 shadow-sm">
            <h2 className="text-xl font-extrabold text-stone-900 mb-4">
              {lang === "hi" ? "संदेश भेजें (Send Message)" : "Send a Message"}
            </h2>
            {sent ? (
              <div className="py-10 text-center space-y-3">
                <div className="text-3xl">📩</div>
                <h3 className="font-bold text-lg text-[#2D6A4F]">
                  {lang === "hi" ? "आपका संदेश प्राप्त हो गया है!" : "Your message has been noted!"}
                </h3>
                <p className="text-sm text-stone-600">
                  तत्काल सहायता के लिए आप {FOUNDATION_CONFIG.contact.phone} पर भी संपर्क कर सकते हैं।
                </p>
                <button
                  onClick={() => {
                    setSent(false);
                    setForm({ name: "", phone: "", subject: "General Inquiry", message: "" });
                  }}
                  className="px-4 py-2 bg-stone-800 text-white text-xs font-bold rounded"
                >
                  नया संदेश लिखें
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-sm">
                {errorMsg && <p role="alert" className="rounded-md border border-red-200 bg-red-50 p-3 text-xs text-red-800">{errorMsg}</p>}
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">
                    पूरा नाम / Full Name *
                  </label>
                  <input
                    required
                    type="text"
                    className="w-full border border-stone-300 rounded-md p-2.5"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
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
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">
                    विषय / Subject
                  </label>
                  <select
                    className="w-full border border-stone-300 rounded-md p-2.5"
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  >
                    <option value="General Inquiry">सामान्य पूछताछ (General Inquiry)</option>
                    <option value="Volunteer Joining">स्वयंसेवक बनना चाहते हैं (Volunteer)</option>
                    <option value="CSR Partnership">CSR साझेदारी (Corporate Partnership)</option>
                    <option value="Health Camp">स्वास्थ्य / नेत्र शिविर आयोजन</option>
                    <option value="Education">कंप्यूटर शिक्षा सहयोग</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">
                    संदेश / Message *
                  </label>
                  <textarea
                    required
                    rows={4}
                    className="w-full border border-stone-300 rounded-md p-2.5"
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                  />
                </div>
                <button
                  type="submit"
                  disabled={submitting}
                className="w-full py-3 bg-[#C84B31] hover:bg-[#a93b24] text-white font-bold rounded-md transition disabled:opacity-60"
                >
                  {submitting ? (lang === "hi" ? "जमा हो रहा है..." : "Submitting...") : (lang === "hi" ? "संदेश सबमिट करें" : "Submit Message")}
                </button>
              </form>
            )}
          </div>
        </div>
        {/* Bottom Full-Width Live Google Map Section */}
        <section className="bg-white p-6 rounded-xl border border-stone-200 shadow-sm space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <span className="text-xs font-bold uppercase text-[#2D6A4F]">
                Office Location Map
              </span>
              <h2 className="text-xl font-extrabold text-stone-900">
                {lang === "hi"
                  ? "पड़रिया तुला, लखीमपुर खीरी कार्यालय मानचित्र"
                  : "Padariya Tula, Lakhimpur Kheri Office Map"}
              </h2>
              <p className="text-xs text-stone-600 mt-0.5">{FOUNDATION_CONFIG.address}</p>
            </div>
            <a
              href={FOUNDATION_CONFIG.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 px-4 py-2.5 bg-stone-900 hover:bg-stone-700 text-white text-xs font-bold rounded-md transition"
            >
              📍 Google Maps में खोलें (Get Directions) →
            </a>
          </div>
          <div className="w-full h-80 sm:h-96 rounded-lg overflow-hidden border border-stone-300">
            <iframe
              title="Sinux India Foundation Office Location"
              src={mapEmbedUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
