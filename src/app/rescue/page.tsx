"use client";
import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { createClient } from "@/lib/supabase/client";
import { FOUNDATION_CONFIG } from "@/config/foundation";
export default function RescuePortalPage() {
  const supabase = createClient();
  const [lang, setLang] = useState<"hi" | "en">("hi");
  const [loading, setLoading] = useState(false);
  const [gpsLoading, setGpsLoading] = useState(false);
  const [ticketCode, setTicketCode] = useState<string | null>(null);
  const [mediaFile, setMediaFile] = useState<File | null>(null);
  const [form, setForm] = useState({
    reporter_name: "",
    reporter_phone: "",
    animal_type: "Cow / गोवंश",
    injury_description: "",
    location_text: "",
    latitude: null as number | null,
    longitude: null as number | null,
  });
  const handleGetLocation = () => {
    if (!navigator.geolocation) {
      alert("आपके ब्राउज़र में GPS लोकेशन समर्थित नहीं है। कृपया पता लिखें।");
      return;
    }
    setGpsLoading(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setForm((prev) => ({
          ...prev,
          latitude: pos.coords.latitude,
          longitude: pos.coords.longitude,
          location_text:
            prev.location_text ||
            `GPS: ${pos.coords.latitude.toFixed(5)}, ${pos.coords.longitude.toFixed(5)}`,
        }));
        setGpsLoading(false);
      },
      () => {
        setGpsLoading(false);
        alert("लोकेशन अनुमति अस्वीकृत हुई। कृपया नीचे गाँव/सड़क का सटीक पता लिखें।");
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };
  const generateTicketCode = () => {
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    return `SIF-SOS-${randomNum}`;
  };
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const generatedCode = generateTicketCode();
    const uploadedUrls: string[] = [];
    if (mediaFile) {
      const fileExt = mediaFile.name.split(".").pop();
      const filePath = `${generatedCode}-${Date.now()}.${fileExt}`;
      const { data: uploadData, error: uploadError } = await supabase.storage
        .from("rescue-media")
        .upload(filePath, mediaFile);
      if (!uploadError && uploadData) {
        const { data: publicUrlData } = supabase.storage
          .from("rescue-media")
          .getPublicUrl(filePath);
        if (publicUrlData?.publicUrl) {
          uploadedUrls.push(publicUrlData.publicUrl);
        }
      }
    }
    const { error } = await supabase.from("rescue_requests").insert([
      {
        ticket_code: generatedCode,
        reporter_name: form.reporter_name,
        reporter_phone: form.reporter_phone,
        animal_type: form.animal_type,
        injury_description: form.injury_description,
        location_text: form.location_text,
        latitude: form.latitude,
        longitude: form.longitude,
        media_urls: uploadedUrls,
        status: "Pending",
      },
    ]);
    setLoading(false);
    if (error) {
      alert(`डेटाबेस त्रुटि: ${error.message}`);
      return;
    }
    setTicketCode(generatedCode);
  };
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-stone-900">
      <Navbar
        lang={lang}
        setLang={setLang}
        onOpenDonate={() => (window.location.href = "/donate")}
        onOpenRescue={() => window.scrollTo({ top: 200, behavior: "smooth" })}
      />
      {/* Emergency SOS Banner */}
      <section className="bg-[#2D6A4F] text-white py-12 px-4 border-b-4 border-[#C84B31]">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <img
                src="/images/jeevsathi-logo.jpg"
                alt="JeevSathi Logo"
                className="h-14 w-auto bg-white p-1.5 rounded-lg object-contain"
              />
              <span className="inline-block bg-[#C84B31] text-white text-xs font-bold px-3 py-1 rounded uppercase tracking-wider">
                {lang === "hi"
                  ? "विभाग C • JeevSathi Animal Rescue Portal"
                  : "Department C • JeevSathi Animal Rescue Portal"}
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold mt-2">
              {lang === "hi"
                ? "घायल या बीमार पशु की सूचना दें (Animal SOS)"
                : "Report an Injured or Sick Animal (SOS)"}
            </h1>
            <p className="text-stone-100 mt-2 text-sm sm:text-base max-w-2xl">
              {lang === "hi"
                ? "आपकी एक सूचना किसी बेजुबान की जान बचा सकती है। आपका मोबाइल नंबर और सटीक लोकेशन केवल हमारी अधिकृत रेस्क्यू टीम को ही दिखेगी।"
                : "Your report can save a life. Your phone number and exact location are protected and visible only to authorized rescue responders."}
            </p>
          </div>
          <div className="bg-[#1F2421] p-4 rounded-xl border border-stone-600 text-center shrink-0">
            <p className="text-xs text-amber-300 font-bold uppercase">Emergency Helpline</p>
            <a
              href={`tel:${FOUNDATION_CONFIG.contact.phone}`}
              className="block text-2xl font-extrabold text-white mt-1 hover:underline"
            >
              {FOUNDATION_CONFIG.contact.phone}
            </a>
            <p className="text-[11px] text-stone-400 mt-1">Padariya Tula & Lakhimpur Kheri</p>
          </div>
        </div>
      </section>
      <main className="max-w-5xl mx-auto py-12 px-4 grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left & Center: SOS Form */}
        <div className="lg:col-span-2 bg-white p-6 sm:p-8 rounded-xl border border-stone-200 shadow-sm">
          {ticketCode ? (
            <div className="py-8 text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-green-100 text-[#2D6A4F] flex items-center justify-center text-3xl mx-auto font-bold">
                ✓
              </div>
              <h2 className="text-2xl font-extrabold text-[#2D6A4F]">
                {lang === "hi" ? "रेस्क्यू अनुरोध दर्ज हो गया है!" : "Rescue Request Submitted!"}
              </h2>
              <div className="bg-[#FAF9F6] border-2 border-dashed border-[#C84B31] p-4 rounded-lg max-w-sm mx-auto">
                <p className="text-xs font-bold text-stone-500 uppercase">Your Rescue Ticket Number</p>
                <p className="text-2xl font-mono font-extrabold text-stone-900 mt-1">{ticketCode}</p>
              </div>
              <p className="text-sm text-stone-600 max-w-md mx-auto">
                कृपया इस टिकट नंबर को सुरक्षित रखें। अत्यंत गंभीर स्थिति में तुरंत हेल्पलाइन{" "}
                <strong>{FOUNDATION_CONFIG.contact.phone}</strong> पर कॉल करें या WhatsApp पर फोटो भेजें।
              </p>
              <div className="pt-3 flex flex-wrap justify-center gap-3">
                <a
                  href={`https://wa.me/${FOUNDATION_CONFIG.contact.whatsapp}?text=Rescue%20Ticket:%20${ticketCode}%20Location:%20${encodeURIComponent(form.location_text)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 bg-[#2D6A4F] text-white text-xs font-bold rounded-md"
                >
                  WhatsApp पर तुरंत अलर्ट भेजें →
                </a>
                <button
                  onClick={() => {
                    setTicketCode(null);
                    setMediaFile(null);
                    setForm({
                      reporter_name: "",
                      reporter_phone: "",
                      animal_type: "Cow / गोवंश",
                      injury_description: "",
                      location_text: "",
                      latitude: null,
                      longitude: null,
                    });
                  }}
                  className="px-5 py-2.5 border border-stone-300 text-xs font-bold rounded-md"
                >
                  नई रिपोर्ट दर्ज करें
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5 text-sm">
              <h2 className="text-xl font-extrabold text-stone-900 border-b pb-3">
                {lang === "hi" ? "घायल पशु का विवरण भरें" : "Submit Injured Animal Details"}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">
                    आपका नाम / Reporter Name *
                  </label>
                  <input
                    required
                    type="text"
                    placeholder="उदा. राहुल वर्मा"
                    className="w-full border border-stone-300 rounded-md p-2.5"
                    value={form.reporter_name}
                    onChange={(e) => setForm({ ...form, reporter_name: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">
                    मोबाइल नंबर / Phone (गोपनीय रहेगा) *
                  </label>
                  <input
                    required
                    type="tel"
                    placeholder="10-अंकों का मोबाइल नंबर"
                    className="w-full border border-stone-300 rounded-md p-2.5"
                    value={form.reporter_phone}
                    onChange={(e) => setForm({ ...form, reporter_phone: e.target.value })}
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">
                    पशु का प्रकार / Animal Type *
                  </label>
                  <select
                    className="w-full border border-stone-300 rounded-md p-2.5"
                    value={form.animal_type}
                    onChange={(e) => setForm({ ...form, animal_type: e.target.value })}
                  >
                    <option value="Cow / गोवंश">Cow / Bull / Calf (गोवंश)</option>
                    <option value="Stray Dog / श्वान">Stray Dog (श्वान)</option>
                    <option value="Bird / पक्षी">Bird / Wildlife (पक्षी)</option>
                    <option value="Other / अन्य">Other Animal (अन्य)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">
                    फोटो या छोटा वीडियो अपलोड करें (वैकल्पिक)
                  </label>
                  <input
                    type="file"
                    accept="image/*,video/*"
                    className="w-full border border-stone-300 rounded-md p-2 text-xs"
                    onChange={(e) => setMediaFile(e.target.files?.[0] || null)}
                  />
                </div>
              </div>
              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="block text-xs font-bold text-stone-700">
                    सटीक स्थान / Location & Landmark *
                  </label>
                  <button
                    type="button"
                    onClick={handleGetLocation}
                    disabled={gpsLoading}
                    className="text-xs bg-stone-900 hover:bg-stone-700 text-white px-2.5 py-1 rounded font-semibold transition"
                  >
                    {gpsLoading
                      ? "लोकेशन ली जा रही है..."
                      : form.latitude
                      ? "✓ GPS लोकेशन जुड़ गई"
                      : "📍 मेरी GPS लोकेशन लें"}
                  </button>
                </div>
                <input
                  required
                  type="text"
                  placeholder="गाँव, सड़क का नाम, नज़दीकी स्कूल या मंदिर..."
                  className="w-full border border-stone-300 rounded-md p-2.5"
                  value={form.location_text}
                  onChange={(e) => setForm({ ...form, location_text: e.target.value })}
                />
                {form.latitude && form.longitude && (
                  <p className="text-[11px] text-[#2D6A4F] font-mono mt-1">
                    Coordinates: {form.latitude.toFixed(6)}, {form.longitude.toFixed(6)}
                  </p>
                )}
              </div>
              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">
                  चोट या बीमारी की स्थिति / Injury Description *
                </label>
                <textarea
                  required
                  rows={3}
                  placeholder="पशु को कहाँ चोट लगी है, क्या वह चलने में असमर्थ है, खून बह रहा है आदि..."
                  className="w-full border border-stone-300 rounded-md p-2.5"
                  value={form.injury_description}
                  onChange={(e) => setForm({ ...form, injury_description: e.target.value })}
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 bg-[#C84B31] hover:bg-[#a93b24] text-white font-bold rounded-md shadow transition"
              >
                {loading
                  ? "SOS रिपोर्ट भेजी जा रही है..."
                  : lang === "hi"
                  ? "आपातकालीन रेस्क्यू अनुरोध सबमिट करें"
                  : "Submit Emergency Rescue Request"}
              </button>
            </form>
          )}
        </div>
        {/* Right: Volunteer & Veterinary Directory Info */}
        <div className="space-y-6">
          <div id="volunteers" className="bg-white p-6 rounded-xl border border-stone-200 shadow-sm space-y-3">
            <span className="text-xs font-bold text-[#C84B31] uppercase">Join Ground Team</span>
            <h3 className="text-lg font-extrabold">गो-सेवक एवं वॉलंटियर नेटवर्क</h3>
            <p className="text-xs text-stone-600 leading-relaxed">
              यदि आप लखीमपुर खीरी, पड़रिया तुला, बिजुआ, पलिया या निघासन क्षेत्र में घायल पशुओं की प्राथमिक सहायता या परिवहन में सहयोग कर सकते हैं, तो हमारी टीम से जुड़ें।
            </p>
            <a
              href="/contact"
              className="inline-block w-full text-center py-2.5 bg-[#2D6A4F] text-white text-xs font-bold rounded-md hover:bg-[#22523c] transition"
            >
              वॉलंटियर के रूप में जुड़ें →
            </a>
          </div>
          <div id="vet" className="bg-white p-6 rounded-xl border border-stone-200 shadow-sm space-y-2">
            <span className="text-xs font-bold text-stone-500 uppercase">Safety & Privacy</span>
            <h3 className="text-base font-extrabold">डेटा गोपनीयता नीति</h3>
            <ul className="text-xs text-stone-600 space-y-1.5">
              <li>• रिपोर्टर का मोबाइल नंबर पब्लिक वेबसाइट पर कभी नहीं दिखाया जाता।</li>
              <li>• केवल सत्यापित Admin और असाइन किए गए Rescuer ही लोकेशन देख सकते हैं।</li>
            </ul>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
