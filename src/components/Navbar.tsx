"use client";
import React, { useState } from "react";
import Link from "next/link";
import { FOUNDATION_CONFIG, NAV_DEPARTMENTS } from "@/config/foundation";
export default function Navbar({
  lang,
  setLang,
  onOpenDonate,
  onOpenRescue,
}: {
  lang: "hi" | "en";
  setLang: (l: "hi" | "en") => void;
  onOpenDonate: () => void;
  onOpenRescue: () => void;
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 bg-[#FAF9F6] border-b border-stone-200 shadow-sm">
      <div className="bg-[#1F2421] text-stone-200 text-xs py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-2">
          <div className="flex flex-wrap items-center gap-3">
            <span>Section 8 NGO | CIN: {FOUNDATION_CONFIG.legal.cin}</span>
            <span className="hidden sm:inline">|</span>
            <span className="text-amber-300 font-medium">
              12A & 80G Certified ({FOUNDATION_CONFIG.legal.reg80G})
            </span>
          </div>
          <div className="flex items-center gap-4">
            <a href={`tel:${FOUNDATION_CONFIG.contact.phone}`} className="hover:text-white">
              SOS / Helpline: {FOUNDATION_CONFIG.contact.phone}
            </a>
            <button
              onClick={() => setLang(lang === "hi" ? "en" : "hi")}
              className="bg-stone-700 hover:bg-stone-600 text-white px-2.5 py-0.5 rounded font-semibold transition"
            >
              {lang === "hi" ? "English" : "हिंदी"}
            </button>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 py-2.5 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <img
            src="/images/sif-logo.png"
            alt="Sinux India Foundation Logo"
            className="h-12 w-auto object-contain"
          />
          <div className="hidden sm:block">
            <span className="block font-extrabold text-stone-900 text-base leading-tight">
              {FOUNDATION_CONFIG.name}
            </span>
            <span className="block text-[11px] text-[#2D6A4F] font-semibold">
              Seva • Shiksha • Sashaktikaran • Gausewa
            </span>
          </div>
        </Link>
        <nav className="hidden xl:flex items-center gap-1">
          {NAV_DEPARTMENTS.map((dept) => (
            <div key={dept.key} className="relative group">
              <button className="px-2.5 py-2 text-sm font-semibold text-stone-800 hover:text-[#C84B31] transition">
                {lang === "hi" ? dept.labelHi : dept.labelEn}
              </button>
              <div className="absolute left-0 top-full hidden group-hover:block w-60 bg-white border border-stone-200 rounded-lg shadow-xl py-2 z-50">
                {dept.items.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="block px-4 py-2 text-xs font-medium text-stone-700 hover:bg-[#FAF9F6] hover:text-[#C84B31]"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </nav>
        <div className="hidden md:flex items-center gap-2.5">
          <button
            onClick={onOpenRescue}
            className="px-3.5 py-2 text-xs font-bold border-2 border-[#2D6A4F] text-[#2D6A4F] hover:bg-[#2D6A4F] hover:text-white rounded-md transition"
          >
            {lang === "hi" ? "घायल पशु रिपोर्ट करें" : "Report Animal"}
          </button>
          <button
            onClick={onOpenDonate}
            className="px-4 py-2 text-xs font-bold bg-[#C84B31] hover:bg-[#a93b24] text-white rounded-md shadow transition"
          >
            Donate Now
          </button>
        </div>
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="xl:hidden p-2 text-stone-800 border border-stone-300 rounded"
        >
          ☰
        </button>
      </div>
      {mobileOpen && (
        <div className="xl:hidden bg-white border-t border-stone-200 px-4 py-4 space-y-3 max-h-[80vh] overflow-y-auto">
          {NAV_DEPARTMENTS.map((dept) => (
            <div key={dept.key} className="border-b border-stone-100 pb-2">
              <p className="font-bold text-sm text-[#C84B31]">
                {lang === "hi" ? dept.labelHi : dept.labelEn}
              </p>
              <div className="grid grid-cols-1 gap-1 mt-1 pl-2">
                {dept.items.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="text-xs text-stone-700 py-1"
                  >
                    • {item.label}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </header>
  );
}
