"use client";

import React, { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { FOUNDATION_CONFIG } from "@/config/foundation";

const pillars = [
  { icon: "🐄", title: "Gau Seva", subtitle: "गौसेवा और पशु कल्याण", tone: "bg-blue-50 text-blue-800" },
  { icon: "📚", title: "Education", subtitle: "शिक्षा और विकास", tone: "bg-emerald-50 text-emerald-700" },
  { icon: "✚", title: "Health Mission", subtitle: "स्वास्थ्य सेवा", tone: "bg-orange-50 text-orange-600" },
  { icon: "🤝", title: "Society Service", subtitle: "समाज सेवा", tone: "bg-green-50 text-green-700" },
];

export default function LoginPage() {
  const supabase = useMemo(() => createClient(), []);
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [logoFailed, setLogoFailed] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;
    setLoading(true);
    setErrorMsg(null);
    const { data, error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });
    if (error || !data.user) {
      setLoading(false);
      setErrorMsg("लॉगिन नहीं हो पाया। कृपया अपना आधिकारिक ईमेल और पासवर्ड जाँचें। समस्या बनी रहे तो सिस्टम एडमिन से संपर्क करें।");
      return;
    }
    router.push("/admin");
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#f4f7fb] text-[#122b4d]">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-2 bg-gradient-to-r from-orange-500 via-white to-green-600" />
      <div className="pointer-events-none absolute -left-32 top-56 h-80 w-80 rounded-full bg-emerald-100/60 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-32 h-96 w-96 rounded-full bg-orange-100/60 blur-3xl" />

      <div className="relative mx-auto flex min-h-screen w-full max-w-[1440px] flex-col px-4 pb-5 pt-8 sm:px-7 lg:px-10">
        <header className="mb-7 flex flex-col items-center text-center">
          <div className="flex items-center gap-3 sm:gap-4">
            <div className="flex h-[66px] w-[66px] items-center justify-center overflow-hidden rounded-2xl border border-blue-100 bg-white p-2 shadow-sm sm:h-[78px] sm:w-[78px]">
              {!logoFailed ? (
                <img src="/images/sif-logo.png" alt="Sinux India Foundation logo" className="h-full w-full object-contain" onError={() => setLogoFailed(true)} />
              ) : (
                <span className="text-2xl font-black tracking-tight text-[#0c3970]">SIF</span>
              )}
            </div>
            <div className="text-left">
              <h1 className="text-[25px] font-extrabold leading-tight tracking-tight text-[#0b3972] sm:text-4xl">Sinux India</h1>
              <p className="text-[19px] font-bold leading-tight text-[#0b3972] sm:text-[27px]">Foundation</p>
              <p className="mt-1 inline-block rounded-full bg-emerald-600 px-3 py-1 text-[10px] font-semibold text-white sm:text-xs">सेवा | शिक्षा | सशक्तिकरण | गौसेवा</p>
            </div>
          </div>
          <div className="mt-5 h-[3px] w-44 rounded-full bg-gradient-to-r from-orange-500 via-white to-green-600 shadow-sm" />
        </header>

        <div className="grid flex-1 items-center gap-7 lg:grid-cols-[minmax(190px,1fr)_minmax(420px,590px)_minmax(190px,1fr)] lg:gap-9">
          <aside className="hidden flex-col items-center justify-center text-center lg:flex">
            <div className="flex h-48 w-48 items-center justify-center rounded-full border-[10px] border-white bg-gradient-to-br from-emerald-50 to-orange-50 text-[112px] shadow-[0_20px_55px_-28px_rgba(14,55,103,0.4)]">🐄</div>
            <p className="mt-6 max-w-[250px] font-serif text-3xl font-bold italic leading-tight text-[#0c3970]">गौसेवा ही सच्ची सेवा है...</p>
            <div className="mt-4 h-1 w-24 rounded-full bg-orange-500" />
            <p className="mt-4 max-w-[250px] text-sm leading-6 text-slate-500">करुणा, सेवा और सहयोग के संकल्प के साथ।</p>
          </aside>

          <section className="w-full rounded-[26px] border border-white bg-white/95 p-5 shadow-[0_24px_75px_-35px_rgba(12,47,88,0.38)] sm:p-8">
            <div className="rounded-2xl bg-gradient-to-r from-[#082f61] to-[#124d8b] px-4 py-5 text-center text-white shadow-md">
              <div className="mx-auto mb-2 flex h-11 w-11 items-center justify-center rounded-full border border-white/40 bg-white/10 text-2xl">♙</div>
              <p className="text-xl font-bold tracking-tight sm:text-2xl">SIF Enterprise Portal</p>
              <p className="mt-1 text-sm text-blue-100 sm:text-base">Admin / Staff / Volunteer Login</p>
            </div>

            <div className="mb-6 mt-7">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#17804d]">SECURE DIGITAL OFFICE</p>
              <h2 className="mt-2 text-2xl font-extrabold text-[#102f55] sm:text-[28px]">स्वागत है</h2>
              <p className="mt-1 text-sm leading-6 text-slate-500">डिजिटल कार्यालय में प्रवेश के लिए अपना अधिकृत ईमेल और पासवर्ड दर्ज करें।</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-5">
              {errorMsg && <div role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm leading-6 text-red-700">{errorMsg}</div>}
              <div>
                <label htmlFor="sif-email" className="mb-2 block text-sm font-bold text-slate-700">आधिकारिक ईमेल <span className="font-medium text-slate-400">/ Email</span></label>
                <div className="flex h-12 items-center rounded-xl border border-slate-200 bg-slate-50 px-3 transition focus-within:border-blue-500 focus-within:bg-white focus-within:ring-4 focus-within:ring-blue-100">
                  <span className="mr-3 text-xl text-[#174b85]" aria-hidden="true">✉</span>
                  <input id="sif-email" required autoComplete="username" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@example.com" className="h-full min-w-0 flex-1 bg-transparent text-[15px] text-slate-800 outline-none placeholder:text-slate-400" />
                </div>
              </div>
              <div>
                <label htmlFor="sif-password" className="mb-2 block text-sm font-bold text-slate-700">पासवर्ड <span className="font-medium text-slate-400">/ Password</span></label>
                <div className="flex h-12 items-center rounded-xl border border-slate-200 bg-slate-50 px-3 transition focus-within:border-blue-500 focus-within:bg-white focus-within:ring-4 focus-within:ring-blue-100">
                  <span className="mr-3 text-xl text-[#174b85]" aria-hidden="true">▣</span>
                  <input id="sif-password" required autoComplete="current-password" type={showPass ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="अपना पासवर्ड दर्ज करें" className="h-full min-w-0 flex-1 bg-transparent text-[15px] text-slate-800 outline-none placeholder:text-slate-400" />
                  <button type="button" onClick={() => setShowPass((value) => !value)} className="ml-2 rounded-lg px-2 py-1 text-xs font-bold text-[#15508d] hover:bg-blue-50" aria-label={showPass ? "पासवर्ड छिपाएँ" : "पासवर्ड दिखाएँ"}>{showPass ? "छिपाएँ" : "दिखाएँ"}</button>
                </div>
              </div>
              <button type="submit" disabled={loading} className="flex h-13 min-h-12 w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-[#07366e] to-[#14569a] px-4 py-3.5 text-base font-bold text-white shadow-lg shadow-blue-900/15 transition hover:-translate-y-0.5 hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-blue-200 disabled:cursor-not-allowed disabled:opacity-60">
                <span aria-hidden="true" className="text-xl">➜</span>{loading ? "लॉगिन सत्यापित हो रहा है..." : "डैशबोर्ड में लॉगिन करें"}
              </button>
            </form>

            <div className="mt-6 flex items-center justify-center gap-2 border-t border-slate-100 pt-5 text-xs font-medium text-slate-500">
              <span className="text-base text-emerald-600" aria-hidden="true">⛨</span>
              केवल अधिकृत Admin और Staff के लिए
            </div>
            <div className="mt-4 text-center">
              <Link href="/" className="text-sm font-bold text-[#124d8b] transition hover:text-emerald-700">← मुख्य वेबसाइट पर वापस जाएँ</Link>
            </div>
          </section>

          <aside className="hidden flex-col justify-center gap-4 lg:flex">
            {pillars.map((item) => (
              <div key={item.title} className="flex items-center gap-4 rounded-2xl border border-white/80 bg-white/75 p-3 shadow-sm backdrop-blur">
                <div className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-full text-2xl shadow-inner ${item.tone}`}>{item.icon}</div>
                <div><p className="font-bold text-[#123c70]">{item.title}</p><p className="mt-0.5 text-xs text-slate-500">{item.subtitle}</p></div>
              </div>
            ))}
          </aside>
        </div>

        <footer className="mt-8 overflow-hidden rounded-2xl bg-[#082f61] px-4 py-4 text-white shadow-lg sm:px-6">
          <div className="flex flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
            <div><p className="font-bold">Sinux India Foundation</p><p className="mt-0.5 text-[11px] text-blue-100">CIN: {FOUNDATION_CONFIG.legal.cin}</p></div>
            <a href={`mailto:${FOUNDATION_CONFIG.contact.email}`} className="text-xs text-blue-100 hover:text-white">{FOUNDATION_CONFIG.contact.email}</a>
            <a href={`tel:${FOUNDATION_CONFIG.contact.phone}`} className="text-xs text-blue-100 hover:text-white">{FOUNDATION_CONFIG.contact.phone}</a>
            <a href={FOUNDATION_CONFIG.website} className="text-xs text-blue-100 hover:text-white">www.sinuxindiafoundation.org</a>
          </div>
          <div className="mt-3 border-t border-white/20 pt-3 text-center text-xs italic text-blue-100">Together for a Compassionate and Progressive India 🇮🇳</div>
        </footer>
      </div>
    </main>
  );
}
