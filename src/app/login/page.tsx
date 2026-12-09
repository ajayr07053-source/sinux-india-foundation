"use client";

import React, { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { FOUNDATION_CONFIG } from "@/config/foundation";

export default function LoginPage() {
  const supabase = useMemo(() => createClient(), []);
  const router = useRouter();
  const [email, setEmail] = useState<string>(FOUNDATION_CONFIG.contact.email);
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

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
      setErrorMsg(
        "लॉगिन नहीं हो पाया। कृपया अपना आधिकारिक ईमेल और सही पासवर्ड जाँचें। यदि समस्या बनी रहे, तो संस्था के सिस्टम एडमिन से संपर्क करें।"
      );
      return;
    }
    router.push("/admin");
  };

  return (
    <main className="relative isolate flex min-h-screen items-center justify-center overflow-hidden bg-[#f3f5f1] px-4 py-10 text-[#1d2923] sm:px-6">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-28 -top-32 h-80 w-80 rounded-full bg-[#dce9df] blur-3xl" />
        <div className="absolute -bottom-40 -right-24 h-96 w-96 rounded-full bg-[#f2dfd5] blur-3xl" />
        <div className="absolute inset-0 opacity-[0.22]" style={{ backgroundImage: "radial-gradient(#8ba493 0.7px, transparent 0.7px)", backgroundSize: "22px 22px" }} />
      </div>

      <div className="w-full max-w-[980px] overflow-hidden rounded-[28px] border border-white/80 bg-white shadow-[0_28px_90px_-35px_rgba(24,54,39,0.28)]">
        <div className="grid min-h-[590px] md:grid-cols-[0.92fr_1.08fr]">
          <section className="relative hidden flex-col justify-between overflow-hidden bg-[#183b2c] p-9 text-white md:flex lg:p-12">
            <div aria-hidden="true" className="absolute -right-24 -top-20 h-72 w-72 rounded-full border border-white/10" />
            <div aria-hidden="true" className="absolute -bottom-28 -left-24 h-80 w-80 rounded-full border border-white/10" />
            <div className="relative">
              <div className="mb-8 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-white p-2 shadow-lg">
                <img src="/images/sif-logo.png" alt="Sinux India Foundation" className="h-full w-full object-contain" />
              </div>
              <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#c9dfcf]">SIN​​UX INDIA FOUNDATION</p>
              <h1 className="mt-5 max-w-sm text-4xl font-black leading-[1.13] tracking-tight lg:text-[42px]">
                सेवा से बदलाव,<br />साथ मिलकर विकास।
              </h1>
              <p className="mt-5 max-w-sm text-sm leading-7 text-[#d5e3d8]">
                संस्था के अधिकृत कार्यों, दस्तावेज़ों और दैनिक गतिविधियों के प्रबंधन के लिए सुरक्षित डिजिटल कार्यालय।
              </p>
            </div>
            <div className="relative space-y-4">
              <div className="h-px w-full bg-white/15" />
              <p className="text-xs font-semibold tracking-wide text-[#d5e3d8]">सेवा&nbsp; | &nbsp;शिक्षा&nbsp; | &nbsp;सशक्तिकरण&nbsp; | &nbsp;गौसेवा</p>
              <p className="text-[11px] text-white/55">Private access for authorised Admin, Staff and Volunteers</p>
            </div>
          </section>

          <section className="flex flex-col justify-center px-6 py-9 sm:px-10 sm:py-12 lg:px-14">
            <div className="mb-8 text-center md:hidden">
              <div className="mx-auto mb-4 flex h-[82px] w-[82px] items-center justify-center rounded-2xl border border-stone-100 bg-white p-2 shadow-[0_8px_25px_-12px_rgba(24,54,39,0.35)]">
                <img src="/images/sif-logo.png" alt="Sinux India Foundation Logo" className="h-full w-full object-contain" />
              </div>
              <p className="text-[10px] font-extrabold tracking-[0.2em] text-[#2d6a4f]">SIN​​UX INDIA FOUNDATION</p>
              <h1 className="mt-1 text-2xl font-black tracking-tight">{FOUNDATION_CONFIG.name}</h1>
              <p className="mt-2 text-xs text-stone-500">सेवा | शिक्षा | सशक्तिकरण | गौसेवा</p>
            </div>

            <div className="mb-8">
              <div className="mb-3 hidden h-1 w-12 rounded-full bg-[#c84b31] md:block" />
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#2d6a4f]">WELCOME TO SIF</p>
              <h2 className="mt-2 text-[28px] font-black tracking-tight text-[#1c2b22] sm:text-3xl">अपने खाते में लॉगिन करें</h2>
              <p className="mt-2 text-sm leading-6 text-stone-500">Enterprise Portal · Admin / Staff / Volunteer Login</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-5">
              {errorMsg && (
                <div role="alert" className="flex gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm leading-6 text-red-800">
                  <span className="mt-0.5 shrink-0" aria-hidden="true">!</span>
                  <p>{errorMsg}</p>
                </div>
              )}

              <div>
                <label htmlFor="sif-email" className="mb-2 block text-xs font-bold tracking-wide text-stone-700">
                  आधिकारिक ईमेल <span className="font-medium text-stone-400">/ EMAIL</span> <span className="text-[#c84b31]">*</span>
                </label>
                <div className="relative">
                  <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-stone-400" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" className="h-[18px] w-[18px]" stroke="currentColor" strokeWidth="1.7"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m4 7 8 6 8-6"/></svg>
                  </span>
                  <input
                    id="sif-email"
                    required
                    autoComplete="username"
                    type="email"
                    className="h-12 w-full rounded-xl border border-stone-200 bg-[#fbfcfa] pl-11 pr-4 text-sm font-medium text-stone-900 outline-none transition placeholder:text-stone-400 hover:border-stone-300 focus:border-[#2d6a4f] focus:bg-white focus:ring-4 focus:ring-[#2d6a4f]/10"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>

              <div>
                <div className="mb-2 flex items-center justify-between gap-3">
                  <label htmlFor="sif-password" className="block text-xs font-bold tracking-wide text-stone-700">
                    पासवर्ड <span className="font-medium text-stone-400">/ PASSWORD</span> <span className="text-[#c84b31]">*</span>
                  </label>
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-stone-400">Private account</span>
                </div>
                <div className="relative">
                  <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-stone-400" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" className="h-[18px] w-[18px]" stroke="currentColor" strokeWidth="1.7"><rect x="4" y="10" width="16" height="11" rx="2.5"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/><path d="M12 14v3"/></svg>
                  </span>
                  <input
                    id="sif-password"
                    required
                    autoComplete="current-password"
                    type={showPass ? "text" : "password"}
                    placeholder="अपना Admin पासवर्ड दर्ज करें"
                    className="h-12 w-full rounded-xl border border-stone-200 bg-[#fbfcfa] pl-11 pr-20 text-sm text-stone-900 outline-none transition placeholder:text-stone-400 hover:border-stone-300 focus:border-[#2d6a4f] focus:bg-white focus:ring-4 focus:ring-[#2d6a4f]/10"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass((value) => !value)}
                    aria-label={showPass ? "पासवर्ड छिपाएँ" : "पासवर्ड दिखाएँ"}
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md px-2 py-1 text-xs font-bold text-[#2d6a4f] transition hover:bg-[#eaf1eb]"
                  >
                    {showPass ? "Hide" : "Show"}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="flex h-[50px] w-full items-center justify-center gap-2 rounded-xl bg-[#2d6a4f] px-5 text-sm font-extrabold text-white shadow-[0_9px_20px_-10px_rgba(45,106,79,0.8)] transition hover:-translate-y-0.5 hover:bg-[#24583f] hover:shadow-[0_13px_24px_-12px_rgba(45,106,79,0.8)] focus:outline-none focus:ring-4 focus:ring-[#2d6a4f]/20 disabled:cursor-not-allowed disabled:opacity-65"
              >
                {loading ? (
                  <><span className="h-4 w-4 animate-spin rounded-full border-2 border-white/35 border-t-white" /> सत्यापित हो रहा है...</>
                ) : (
                  <>डैशबोर्ड में लॉगिन करें <span aria-hidden="true">→</span></>
                )}
              </button>
            </form>

            <div className="mt-7 flex items-center gap-3 text-[11px] leading-5 text-stone-400">
              <span className="h-px flex-1 bg-stone-100" />
              <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                <svg viewBox="0 0 20 20" fill="none" className="h-3.5 w-3.5 text-[#2d6a4f]" stroke="currentColor" strokeWidth="1.5"><path d="M10 2.5 16 5v4.4c0 3.7-2.5 6.4-6 8.1-3.5-1.7-6-4.4-6-8.1V5l6-2.5Z"/><path d="m7.5 9.8 1.7 1.7 3.4-3.5"/></svg>
                केवल अधिकृत उपयोगकर्ताओं के लिए
              </span>
              <span className="h-px flex-1 bg-stone-100" />
            </div>

            <Link href="/" className="mt-7 inline-flex items-center justify-center gap-2 text-xs font-bold text-stone-500 transition hover:text-[#2d6a4f]">
              <span aria-hidden="true">←</span> मुख्य वेबसाइट पर वापस जाएँ
            </Link>
            <p className="mt-7 text-center text-[10px] text-stone-400">© {new Date().getFullYear()} Sinux India Foundation. All rights reserved.</p>
          </section>
        </div>
      </div>
    </main>
  );
}
