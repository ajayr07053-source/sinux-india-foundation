"use client";
import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { createClient } from "@/lib/supabase/client";
import { FOUNDATION_CONFIG } from "@/config/foundation";
export default function DonatePage() {
  const supabase = createClient();
  const [lang, setLang] = useState<"hi" | "en">("hi");
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({
    donor_name: "",
    donor_phone: "",
    donor_email: "",
    donor_pan: "",
    donor_address: "",
    amount: "500",
    purpose: "Animal Rescue Support",
    donation_type: "One-Time",
    utr_transaction_id: "",
  });
  const upiId = FOUNDATION_CONFIG.contact.upiId;
  const numericAmount = parseFloat(form.amount) > 0 ? parseFloat(form.amount) : 0;
  const upiDeepLink = `upi://pay?pa=${encodeURIComponent(upiId)}&pn=${encodeURIComponent(
    FOUNDATION_CONFIG.name
  )}${numericAmount > 0 ? `&am=${numericAmount}` : ""}&cu=INR&tn=${encodeURIComponent(
    form.purpose
  )}`;
  // डायनेमिक UPI QR URL
  const qrImageUrl = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${encodeURIComponent(
    upiDeepLink
  )}`;
  const handleCopyUPI = () => {
    navigator.clipboard.writeText(upiId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (numericAmount <= 0) {
      alert("कृपया मान्य दान राशि (₹) दर्ज करें।");
      return;
    }
    setLoading(true);
    const { error } = await supabase.from("donations").insert([
      {
        donor_name: form.donor_name,
        donor_phone: form.donor_phone,
        donor_email: form.donor_email || null,
        donor_pan: form.donor_pan ? form.donor_pan.toUpperCase() : null,
        donor_address: form.donor_address || null,
        amount: numericAmount,
        purpose: form.purpose,
        donation_type: form.donation_type,
        payment_mode: "UPI_DIRECT",
        upi_id_used: upiId,
        utr_transaction_id: form.utr_transaction_id.trim(),
        payment_status: "Pending Verification",
      },
    ]);
    setLoading(false);
    if (error) {
      alert(
        `त्रुटि: ${error.message}\nकृपया जाँचें कि यह UTR नंबर पहले से दर्ज तो नहीं है।`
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
        onOpenDonate={() => window.scrollTo({ top: 200, behavior: "smooth" })}
        onOpenRescue={() => (window.location.href = "/rescue")}
      />
      {/* Header Banner */}
      <section className="bg-[#C84B31] text-white py-12 px-4 border-b-4 border-[#1F2421]">
        <div className="max-w-6xl mx-auto">
          <span className="inline-block bg-[#1F2421] text-amber-300 text-xs font-bold px-3 py-1 rounded uppercase tracking-wider">
            {lang === "hi"
              ? "विभाग G • पारदर्शी सहयोग एवं 80G कर छूट"
              : "Department G • Transparent Giving & 80G Tax Exemption"}
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold mt-2">
            {lang === "hi"
              ? "आपका छोटा सा सहयोग किसी का जीवन बदल सकता है"
              : "Your Contribution Directly Powers Ground Action"}
          </h1>
          <p className="text-amber-50 mt-2 max-w-3xl text-sm sm:text-base">
            {lang === "hi"
              ? "बिना किसी पेमेंट गेटवे शुल्क के सीधे Sinux India Foundation के आधिकारिक UPI खाते में दान करें। आयकर अधिनियम की धारा 80G के अंतर्गत कर छूट उपलब्ध है।"
              : "Contribute directly to Sinux India Foundation's official UPI account with zero gateway fees. Eligible for tax exemption under Section 80G."}
          </p>
        </div>
      </section>
      <main className="max-w-6xl mx-auto py-12 px-4 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left 5 Columns: Direct UPI QR & Official Details */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white p-6 rounded-xl border border-stone-200 shadow-sm text-center space-y-4">
            <div className="inline-block bg-green-100 text-[#2D6A4F] text-xs font-bold px-3 py-1 rounded-full">
              Official Foundation UPI (0% Fee)
            </div>
            <h2 className="text-lg font-extrabold text-stone-900">
              {FOUNDATION_CONFIG.name}
            </h2>
            {/* Dynamic QR Code */}
            <div className="bg-[#FAF9F6] p-4 rounded-xl border border-stone-300 inline-block mx-auto">
              <img
                src={qrImageUrl}
                alt="Sinux India Foundation Official UPI QR"
                width={200}
                height={200}
                className="mx-auto rounded"
              />
              {numericAmount > 0 && (
                <p className="text-xs font-bold text-[#2D6A4F] mt-2">
                  QR राशि सेट है: ₹{numericAmount.toLocaleString("en-IN")}
                </p>
              )}
            </div>
            {/* Copyable UPI ID */}
            <div className="bg-stone-100 p-3 rounded-lg border border-stone-200">
              <p className="text-[11px] uppercase font-bold text-stone-500">
                Official UPI ID (केवल यही ID मान्य है)
              </p>
              <div className="mt-1 flex items-center justify-center gap-2">
                <code className="font-mono font-extrabold text-base text-stone-900">
                  {upiId}
                </code>
                <button
                  type="button"
                  onClick={handleCopyUPI}
                  className="px-3 py-1 bg-stone-900 hover:bg-stone-700 text-white text-xs font-bold rounded transition"
                >
                  {copied ? "✓ Copied" : "Copy"}
                </button>
              </div>
            </div>
            {/* Mobile Direct Pay Button */}
            <a
              href={upiDeepLink}
              className="block w-full py-2.5 bg-[#2D6A4F] hover:bg-[#22523c] text-white text-xs font-bold rounded-md transition"
            >
              मोबाइल UPI App से सीधे भुगतान करें →
            </a>
            <p className="text-[11px] text-stone-500 leading-relaxed">
              किसी भी UPI ऐप (PhonePe, Google Pay, Paytm, BHIM) से स्कैन करके भुगतान करें और दाईं ओर दिए गए फॉर्म में अपना 12-अंकों का UTR नंबर दर्ज करें।
            </p>
          </div>
          {/* 80G & Legal Compliance Box */}
          <div className="bg-white p-5 rounded-xl border border-stone-200 shadow-sm space-y-2 text-xs">
            <h3 className="font-extrabold text-sm text-stone-900 border-b pb-2">
              80G एवं पंजीकरण विवरण (Tax Exemption)
            </h3>
            <p>
              <strong>12A Reg No:</strong>{" "}
              <span className="font-mono">{FOUNDATION_CONFIG.legal.reg12A}</span>
            </p>
            <p>
              <strong>80G Reg No:</strong>{" "}
              <span className="font-mono text-[#2D6A4F] font-bold">
                {FOUNDATION_CONFIG.legal.reg80G}
              </span>
            </p>
            <p>
              <strong>PAN:</strong>{" "}
              <span className="font-mono">{FOUNDATION_CONFIG.legal.pan}</span>
            </p>
            <p className="text-stone-500 pt-1">
              * 80G रसीद प्राप्त करने के लिए फॉर्म में अपना सही PAN नंबर और ईमेल/मोबाइल अवश्य भरें।
            </p>
          </div>
        </div>
        {/* Right 7 Columns: UTR & Donor Record Submission Form */}
        <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-xl border border-stone-200 shadow-sm">
          {submitted ? (
            <div className="py-10 text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-green-100 text-[#2D6A4F] flex items-center justify-center text-3xl mx-auto font-bold">
                ✓
              </div>
              <h2 className="text-2xl font-extrabold text-[#2D6A4F]">
                {lang === "hi"
                  ? "आपका दान विवरण सुरक्षित कर लिया गया है!"
                  : "Donation Record Submitted Successfully!"}
              </h2>
              <div className="bg-[#FAF9F6] border border-stone-300 p-4 rounded-lg max-w-md mx-auto text-left text-xs space-y-1.5">
                <p>
                  <strong>Donor Name:</strong> {form.donor_name}
                </p>
                <p>
                  <strong>Amount:</strong> ₹{numericAmount.toLocaleString("en-IN")} ({form.donation_type})
                </p>
                <p>
                  <strong>Purpose:</strong> {form.purpose}
                </p>
                <p>
                  <strong>UTR / Ref No:</strong>{" "}
                  <span className="font-mono font-bold">{form.utr_transaction_id}</span>
                </p>
                <p>
                  <strong>Status:</strong>{" "}
                  <span className="text-amber-700 font-bold">Pending Bank Verification</span>
                </p>
              </div>
              <p className="text-sm text-stone-600 max-w-md mx-auto">
                संस्था के खाते में UTR नंबर सत्यापित होते ही आपकी आधिकारिक 80G रसीद जारी कर दी जाएगी। सहायता हेतु संपर्क:{" "}
                <strong>{FOUNDATION_CONFIG.contact.phone}</strong>
              </p>
              <button
                onClick={() => {
                  setSubmitted(false);
                  setForm({ ...form, utr_transaction_id: "" });
                }}
                className="px-5 py-2.5 bg-stone-900 text-white text-xs font-bold rounded-md"
              >
                एक और सहयोग दर्ज करें
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5 text-sm">
              <div className="border-b pb-3">
                <h2 className="text-xl font-extrabold text-stone-900">
                  {lang === "hi"
                    ? "चरण 2: भुगतान के बाद रसीद विवरण भरें"
                    : "Step 2: Submit Payment & Receipt Details"}
                </h2>
                <p className="text-xs text-stone-500 mt-1">
                  दानकर्ता की निजी जानकारी सार्वजनिक नहीं की जाती है।
                </p>
              </div>
              {/* Quick Amount Chips */}
              <div>
                <label className="block text-xs font-bold text-stone-700 mb-2">
                  सहयोग राशि चुनें या लिखें (₹) *
                </label>
                <div className="flex flex-wrap gap-2 mb-2">
                  {["105", "210", "500", "1071", "2500", "5000"].map((amt) => (
                    <button
                      key={amt}
                      type="button"
                      onClick={() => setForm({ ...form, amount: amt })}
                      className={`px-3 py-1.5 rounded text-xs font-bold border transition ${
                        form.amount === amt
                          ? "bg-[#C84B31] text-white border-[#C84B31]"
                          : "bg-[#FAF9F6] text-stone-800 border-stone-300 hover:bg-stone-200"
                      }`}
                    >
                      ₹{amt}
                    </button>
                  ))}
                </div>
                <input
                  required
                  type="number"
                  min="1"
                  placeholder="अन्य राशि (₹)"
                  className="w-full border border-stone-300 rounded-md p-2.5 font-bold"
                  value={form.amount}
                  onChange={(e) => setForm({ ...form, amount: e.target.value })}
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">
                    सहयोग का उद्देश्य / Purpose *
                  </label>
                  <select
                    className="w-full border border-stone-300 rounded-md p-2.5"
                    value={form.purpose}
                    onChange={(e) => setForm({ ...form, purpose: e.target.value })}
                  >
                    <option value="Animal Rescue Support">Animal Rescue & Cow Care</option>
                    <option value="Reflective Collar Belt Drive">
                      Reflective Collar Belt Drive (₹21/belt)
                    </option>
                    <option value="Education Support">Free Computer Education</option>
                    <option value="Health Camp Support">Health & Eye Check-up Camps</option>
                    <option value="General Welfare">General Rural Welfare</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">
                    दान का प्रकार / Frequency
                  </label>
                  <select
                    className="w-full border border-stone-300 rounded-md p-2.5"
                    value={form.donation_type}
                    onChange={(e) => setForm({ ...form, donation_type: e.target.value })}
                  >
                    <option value="One-Time">एक बार (One-Time)</option>
                    <option value="Monthly">मासिक संकल्प (Monthly Support)</option>
                  </select>
                </div>
              </div>
              <div className="bg-amber-50 border border-amber-200 p-3.5 rounded-lg">
                <label className="block text-xs font-bold text-amber-950 mb-1">
                  12-Digit UPI UTR / Transaction Reference ID *
                </label>
                <input
                  required
                  type="text"
                  placeholder="उदा. 612345678901 (UPI ऐप में दिखेगा)"
                  className="w-full border border-amber-400 bg-white rounded-md p-2.5 font-mono"
                  value={form.utr_transaction_id}
                  onChange={(e) => setForm({ ...form, utr_transaction_id: e.target.value })}
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">
                    दानकर्ता का पूरा नाम / Donor Name *
                  </label>
                  <input
                    required
                    type="text"
                    className="w-full border border-stone-300 rounded-md p-2.5"
                    value={form.donor_name}
                    onChange={(e) => setForm({ ...form, donor_name: e.target.value })}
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
                    value={form.donor_phone}
                    onChange={(e) => setForm({ ...form, donor_phone: e.target.value })}
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">
                    PAN Number (80G रसीद हेतु अनिवार्य)
                  </label>
                  <input
                    type="text"
                    maxLength={10}
                    placeholder="ABCDE1234F"
                    className="w-full border border-stone-300 rounded-md p-2.5 uppercase font-mono"
                    value={form.donor_pan}
                    onChange={(e) => setForm({ ...form, donor_pan: e.target.value.toUpperCase() })}
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">
                    ईमेल / Email (रसीद भेजने हेतु)
                  </label>
                  <input
                    type="email"
                    className="w-full border border-stone-300 rounded-md p-2.5"
                    value={form.donor_email}
                    onChange={(e) => setForm({ ...form, donor_email: e.target.value })}
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">
                  पता / Address (80G रसीद हेतु)
                </label>
                <input
                  type="text"
                  placeholder="शहर, राज्य, पिनकोड"
                  className="w-full border border-stone-300 rounded-md p-2.5"
                  value={form.donor_address}
                  onChange={(e) => setForm({ ...form, donor_address: e.target.value })}
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 bg-[#2D6A4F] hover:bg-[#22523c] text-white font-bold rounded-md shadow transition"
              >
                {loading
                  ? "विवरण सुरक्षित किया जा रहा है..."
                  : lang === "hi"
                  ? "भुगतान विवरण सबमिट करें एवं रसीद हेतु अनुरोध करें"
                  : "Submit Donation Record"}
              </button>
            </form>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
