"use client";
import React, { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { createClient } from "@/lib/supabase/client";
import { FOUNDATION_CONFIG } from "@/config/foundation";
export default function GalleryMediaNewsPage() {
  const supabase = createClient();
  const [lang, setLang] = useState<"hi" | "en">("hi");
  const [activeTab, setActiveTab] = useState<"gallery" | "news">("gallery");
  const [activities, setActivities] = useState<any[]>([]);
  const [newsList, setNewsList] = useState<any[]>([]);
  useEffect(() => {
    const loadData = async () => {
      const [actRes, newsRes] = await Promise.all([
        supabase.from("ground_activities").select("*").order("activity_date", { ascending: false }),
        supabase.from("media_news").select("*").order("published_date", { ascending: false }),
      ]);
      if (actRes.data) setActivities(actRes.data);
      if (newsRes.data) setNewsList(newsRes.data);
    };
    loadData();
  }, []);
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-stone-900">
      <Navbar
        lang={lang}
        setLang={setLang}
        onOpenDonate={() => (window.location.href = "/donate")}
        onOpenRescue={() => (window.location.href = "/rescue")}
      />
      {/* Header Banner */}
      <section className="bg-[#1F2421] text-white py-14 px-4 border-b-4 border-[#C84B31]">
        <div className="max-w-6xl mx-auto">
          <span className="inline-block bg-[#C84B31] text-white text-xs font-bold px-3 py-1 rounded uppercase tracking-wider">
            {lang === "hi"
              ? "गैलरी, मीडिया एवं समाचार • Gallery, Media & News"
              : "Gallery, Media & News Center"}
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold mt-2">
            {lang === "hi"
              ? "वास्तविक कार्य गैलरी, प्रेस कवरेज एवं ताज़ा समाचार"
              : "Ground Work Gallery, Press Coverage & News Updates"}
          </h1>
          <p className="text-stone-300 mt-3 max-w-3xl text-sm sm:text-base">
            {lang === "hi"
              ? "Sinux India Foundation के ज़मीनी अभियानों की वास्तविक तस्वीरें, समाचार पत्रों की रिपोर्ट और आधिकारिक घोषणाएँ।"
              : "Verified photographic documentation, newspaper clippings, and official press releases from our grassroots initiatives."}
          </p>
        </div>
      </section>
      <main className="max-w-6xl mx-auto py-10 px-4 space-y-8 flex-1 w-full">
        {/* Switch Tabs: Photo Gallery vs News & Media */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-stone-300 pb-4">
          <div className="flex gap-2">
            <button
              onClick={() => setActiveTab("gallery")}
              className={`px-5 py-2.5 rounded-md text-xs font-extrabold transition ${
                activeTab === "gallery"
                  ? "bg-[#C84B31] text-white shadow"
                  : "bg-white text-stone-700 border border-stone-300 hover:bg-stone-100"
              }`}
            >
              📸 फोटो गैलरी / Ground Gallery ({activities.length})
            </button>
            <button
              onClick={() => setActiveTab("news")}
              className={`px-5 py-2.5 rounded-md text-xs font-extrabold transition ${
                activeTab === "news"
                  ? "bg-[#2D6A4F] text-white shadow"
                  : "bg-white text-stone-700 border border-stone-300 hover:bg-stone-100"
              }`}
            >
              📰 समाचार एवं प्रेस / News & Media ({newsList.length})
            </button>
          </div>
          <div className="flex gap-2 text-xs font-bold">
            <a
              href={FOUNDATION_CONFIG.social.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 bg-red-600 text-white rounded"
            >
              ▶ YouTube Videos
            </a>
            <a
              href={FOUNDATION_CONFIG.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 bg-pink-600 text-white rounded"
            >
              📸 Instagram Reels
            </a>
          </div>
        </div>
        {/* TAB 1: PHOTO GALLERY */}
        {activeTab === "gallery" && (
          <div>
            {activities.length === 0 ? (
              <div className="bg-white p-10 rounded-xl border border-stone-200 text-center space-y-2">
                <p className="font-bold text-stone-700">अभी कोई गैलरी फोटो अपलोड नहीं की गई है।</p>
                <p className="text-xs text-stone-500">
                  Admin Dashboard (/admin) से फोटो अपलोड होते ही वह यहाँ दिखाई देगी।
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {activities.map((act) => (
                  <article
                    key={act.id}
                    className="bg-white rounded-xl border border-stone-200 shadow-sm overflow-hidden flex flex-col"
                  >
                    {act.photo_url && (
                      <img
                        src={act.photo_url}
                        alt={act.title}
                        className="h-56 w-full object-cover"
                      />
                    )}
                    <div className="p-5 space-y-2">
                      <div className="flex justify-between text-[11px]">
                        <span className="bg-[#2D6A4F]/10 text-[#2D6A4F] font-bold px-2 py-0.5 rounded">
                          {act.category}
                        </span>
                        <span className="font-mono font-bold text-stone-600">
                          📅 {act.activity_date}
                        </span>
                      </div>
                      <h2 className="font-extrabold text-base text-stone-900">{act.title}</h2>
                      <p className="text-xs font-semibold text-[#C84B31]">📍 {act.location}</p>
                      <p className="text-xs text-stone-600 leading-relaxed">{act.description}</p>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        )}
        {/* TAB 2: NEWS & MEDIA COVERAGE */}
        {activeTab === "news" && (
          <div>
            {newsList.length === 0 ? (
              <div className="bg-white p-10 rounded-xl border border-stone-200 text-center space-y-2">
                <p className="font-bold text-stone-700">अभी कोई समाचार या प्रेस कटिंग अपलोड नहीं है।</p>
                <p className="text-xs text-stone-500">
                  Admin Dashboard (/admin) के '📰 News & Media' टैब से अखबार की कटिंग या समाचार जोड़ें।
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {newsList.map((news) => (
                  <article
                    key={news.id}
                    className="bg-white rounded-xl border border-stone-200 shadow-sm overflow-hidden flex flex-col"
                  >
                    {news.image_url && (
                      <img
                        src={news.image_url}
                        alt={news.headline}
                        className="h-60 w-full object-cover border-b"
                      />
                    )}
                    <div className="p-5 space-y-2.5 flex-1 flex flex-col justify-between">
                      <div className="space-y-2">
                        <div className="flex justify-between items-center text-[11px]">
                          <span className="bg-amber-100 text-amber-900 font-bold px-2.5 py-0.5 rounded">
                            {news.media_type} {news.source_name ? `• ${news.source_name}` : ""}
                          </span>
                          <span className="font-mono font-bold text-stone-600">
                            📅 {news.published_date}
                          </span>
                        </div>
                        <h2 className="font-extrabold text-lg text-stone-900 leading-snug">
                          {news.headline}
                        </h2>
                        <p className="text-xs text-stone-600 leading-relaxed">{news.summary}</p>
                      </div>
                      {news.external_link && (
                        <div className="pt-2">
                          <a
                            href={news.external_link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-xs font-bold text-[#C84B31] hover:underline"
                          >
                            पूरा समाचार / वीडियो लिंक खोलें →
                          </a>
                        </div>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
