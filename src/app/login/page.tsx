"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { FOUNDATION_CONFIG } from "@/config/foundation";
export default function LoginPage() {
  const supabase = createClient();
  const router = useRouter();
  const [email, setEmail] = useState<string>(FOUNDATION_CONFIG.contact.email);
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg(null);
    const { data, error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });
    if (error || !data.user) {
      setLoading(false);
      setErrorMsg(
        "लॉगिन विफल: कृपया Supabase Authentication में सेट किया गया सही पासवर्ड दर्ज करें।"
      );
      return;
    }
    router.push("/admin");
  };
  return (
    <div className="min-h-screen bg-[#1F2421] flex flex-col justify-center items-center p-4">
      <div className="bg-white max-w-md w-full rounded-xl shadow-2xl overflow-hidden border border-stone-200">
        {/* Top Brand Header with Official SIF Logo */}
        <div className="bg-[#C84B31] text-white p-6 text-center">
          <div className="bg-white p-2.5 rounded-xl inline-block shadow-md">
            <img
              src="/images/sif-logo.png"
              alt="Sinux India Foundation Logo"
              className="h-16 w-auto object-contain mx-auto"
            />
          </div>
          <h1 className="text-xl font-extrabold mt-3">{FOUNDATION_CONFIG.name}</h1>
          <p className="text-xs text-amber-100 mt-1">
            Enterprise Portal • Admin / Staff / Volunteer Login
          </p>
        </div>
        <form onSubmit={handleLogin} className="p-6 space-y-4 text-sm">
          {errorMsg && (
            <div className="bg-red-50 border border-red-300 text-red-800 text-xs p-3 rounded">
              {errorMsg}
            </div>
          )}
          <div>
            <label className="block text-xs font-bold text-stone-700 mb-1">
              आधिकारिक ईमेल / Email *
            </label>
            <input
              required
              type="email"
              className="w-full border border-stone-300 rounded-md p-2.5 font-medium text-stone-900"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-stone-700 mb-1">
              पासवर्ड / Password *
            </label>
            <div className="relative">
              <input
                required
                type={showPass ? "text" : "password"}
                placeholder="अपना Admin पासवर्ड दर्ज करें"
                className="w-full border border-stone-300 rounded-md p-2.5 pr-16"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <button
                type="button"
                onClick={() => setShowPass(!showPass)}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs font-bold text-stone-600 hover:text-stone-900"
              >
                {showPass ? "Hide" : "Show"}
              </button>
            </div>
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-[#2D6A4F] hover:bg-[#22523c] text-white font-bold rounded-md transition"
          >
            {loading ? "सत्यापित हो रहा है..." : "डैशबोर्ड में लॉगिन करें →"}
          </button>
          <div className="pt-2 text-center">
            <Link href="/" className="text-xs text-stone-500 hover:text-stone-900">
              ← मुख्य वेबसाइट पर वापस जाएँ
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
