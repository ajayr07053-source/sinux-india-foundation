"use client";

import React, { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { FOUNDATION_CONFIG } from "@/config/foundation";

export default function LoginPage() {
  const supabase = useMemo(() => createClient(), []);
  const router = useRouter();
  const [email, setEmail] = useState(FOUNDATION_CONFIG.contact.email);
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
      setErrorMsg("लॉगिन नहीं हो पाया। कृपया अपना आधिकारिक ईमेल और सही पासवर्ड जाँचें। यदि समस्या बनी रहे, तो संस्था के सिस्टम एडमिन से संपर्क करें।");
      return;
    }
    router.push("/admin");
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f5f7f5] px-4 py-10 text-[#17231c] sm:px-6">
      <div className="w-full max-w-[440px]">
        <div className="mb-7 flex flex-col items-center text-center">
          <div className="flex h-[76px] w-[76px] items-center justify-center overflow-hidden rounded-2xl border border-[#e6ece7] bg-white p-2 shadow-sm">
            {!logoFailed ? (
              <img
                src="/images/sif-logo.png"
                alt="Sinux India Foundation"
                className="h-full w-full object-contain"
                onError={() => setLogoFailed(true)}
              />
            ) : (
              <span className="text-2xl font-black tracking-tight text-[#24583f]">SIF</span>
            )}
          </div>
          <h1 className="mt-4 text-xl font-bold tracking-tight text-[#183b2c] sm:text-2xl">
            {FOUNDATION_CONFIG.name}
          </h1>
          <p className="mt-1 text-sm text-[#68766d]">सेवा | शिक्षा | सशक्तिकरण | गौसेवा</p>
        </div>

        <section className="rounded-2xl border border-[#e5ebe6] bg-white px-6 py-7 shadow-[0_16px_45px_-28px_rgba(24,59,44,0.28)] sm:px-9 sm:py-9">
          <div className="mb-7">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#397253]">SECURE STAFF PORTAL</p>
            <h2 className="mt-2 text-[26px] font-bold tracking-tight text-[#1b2b21]">लॉगिन करें</h2>
            <p className="mt-1.5 text-sm leading-6 text-[#718077]">डिजिटल कार्यालय में प्रवेश के लिए अपना अधिकृत ईमेल और पासवर्ड दर्ज करें।</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            {errorMsg && (
              <div role="alert" className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-3 text-sm leading-6 text-red-700">
                {errorMsg}
              </div>
            )}

            <div>
              <label htmlFor="sif-email" className="mb-2 block text-sm font-semibold text-[#34443a]">
                आधिकारिक ईमेल <span className="text-[#87948b]">/ Email</span>
              </label>
              <input
                id="sif-email"
                required
                autoComplete="username"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-12 w-full rounded-lg border border-[#dce5de] bg-white px-3.5 text-[15px] text-[#1d2b22] outline-none transition placeholder:text-[#9aa69e] hover:border-[#b8c9bd] focus:border-[#397253] focus:ring-4 focus:ring-[#397253]/10"
              />
            </div>

            <div>
              <label htmlFor="sif-password" className="mb-2 block text-sm font-semibold text-[#34443a]">
                पासवर्ड <span className="text-[#87948b]">/ Password</span>
              </label>
              <div className="relative">
                <input
                  id="sif-password"
                  required
                  autoComplete="current-password"
                  type={showPass ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="अपना पासवर्ड दर्ज करें"
                  className="h-12 w-full rounded-lg border border-[#dce5de] bg-white px-3.5 pr-20 text-[15px] text-[#1d2b22] outline-none transition placeholder:text-[#9aa69e] hover:border-[#b8c9bd] focus:border-[#397253] focus:ring-4 focus:ring-[#397253]/10"
                />
                <button
                  type="button"
                  onClick={() => setShowPass((value) => !value)}
                  aria-label={showPass ? "पासवर्ड छिपाएँ" : "पासवर्ड दिखाएँ"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded px-2 py-1 text-xs font-semibold text-[#397253] hover:bg-[#f0f5f1]"
                >
                  {showPass ? "छिपाएँ" : "दिखाएँ"}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="flex h-12 w-full items-center justify-center rounded-lg bg-[#24583f] px-4 text-sm font-semibold text-white transition hover:bg-[#1c4933] focus:outline-none focus:ring-4 focus:ring-[#24583f]/20 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "लॉगिन सत्यापित हो रहा है..." : "डैशबोर्ड में लॉगिन करें"}
            </button>
          </form>

          <div className="mt-6 flex items-center justify-center gap-2 border-t border-[#edf1ed] pt-5 text-xs text-[#7a887f]">
            <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4 text-[#397253]" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path d="M10 2.5 16 5v4.4c0 3.7-2.5 6.4-6 8.1-3.5-1.7-6-4.4-6-8.1V5l6-2.5Z" />
              <path d="m7.5 9.8 1.7 1.7 3.4-3.5" />
            </svg>
            केवल अधिकृत Admin और Staff के लिए
          </div>
        </section>

        <div className="mt-6 text-center">
          <Link href="/" className="text-sm font-medium text-[#53665a] transition hover:text-[#24583f]">
            ← मुख्य वेबसाइट पर वापस जाएँ
          </Link>
          <p className="mt-5 text-[11px] text-[#9aa69e]">© {new Date().getFullYear()} Sinux India Foundation</p>
        </div>
      </div>
    </main>
  );
}
