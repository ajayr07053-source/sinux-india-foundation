"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

type Language = "hi" | "en";
type Section = "overview" | "opportunities" | "organizations" | "proposals" | "approvals" | "integrations";

const copy = {
  hi: {
    eyebrow: "SINUX INDIA FOUNDATION",
    title: "AI Fundraising Manager",
    subtitle: "CSR, grants, donors और proposals का एक सुरक्षित कार्यक्षेत्र",
    overview: "डैशबोर्ड",
    opportunities: "CSR / Grant अवसर",
    organizations: "संस्थाएँ व संपर्क",
    proposals: "प्रस्ताव स्टूडियो",
    approvals: "अनुमोदन केंद्र",
    integrations: "कनेक्शन",
    welcome: "Fundraising कार्यक्षेत्र में आपका स्वागत है",
    intro: "यहाँ से CSR अवसरों की जाँच, प्रस्तावों का मसौदा, संपर्क इतिहास और अनुमोदन नियंत्रित किए जा सकेंगे।",
    pipeline: "अवसर पाइपलाइन",
    proposalsCount: "प्रस्ताव",
    followups: "आगामी फॉलो-अप",
    pending: "लंबित अनुमोदन",
    noLiveData: "अभी लाइव डेटा कनेक्ट नहीं है",
    noLiveDataBody: "CiviCRM और डेटा स्रोत कॉन्फ़िगर होने के बाद वास्तविक रिकॉर्ड यहाँ दिखाई देंगे। अभी कोई संख्या या रिकॉर्ड गढ़कर नहीं दिखाया जा रहा है।",
    next: "अगले चरण",
    nextBody: "CiviCRM सर्वर सेटअप → सुरक्षित API कनेक्शन → CSR Research → Proposal drafts → Approval workflow",
    safety: "सुरक्षा नियम",
    safetyBody: "AI केवल शोध और ड्राफ्ट तैयार करेगा। ईमेल भेजना, आवेदन जमा करना या वित्तीय रिकॉर्ड बदलना आपकी स्पष्ट मंजूरी के बाद ही होगा।",
    status: "कनेक्शन स्थिति",
    planned: "सेटअप बाकी",
    crm: "CiviCRM",
    crmBody: "Nonprofit contacts, organizations, contributions और activities का मुख्य रिकॉर्ड।",
    ai: "AI Research & Drafting",
    aiBody: "स्रोत सहित CSR अवसर खोजने और bilingual प्रस्ताव ड्राफ्ट बनाने की सुविधा।",
    email: "Email Desk",
    emailBody: "पहले पुराने outreach की जाँच; फिर समीक्षा के लिए ईमेल ड्राफ्ट।",
    auth: "लॉगिन सत्यापित हो रहा है…",
    signout: "लॉगआउट",
    website: "मुख्य वेबसाइट",
    protected: "यह पेज केवल लॉगिन किए हुए उपयोगकर्ताओं के लिए है।",
    emptyOpp: "अभी कोई सत्यापित CSR / Grant अवसर दर्ज नहीं है।",
    emptyOrg: "CiviCRM से संस्थाओं और संपर्कों का डेटा आने पर सूची यहाँ दिखेगी।",
    emptyProp: "AI से बनाए गए प्रस्ताव पहले ड्राफ्ट के रूप में यहाँ रखे जाएँगे।",
    emptyApproval: "फिलहाल कोई बाहरी कार्रवाई अनुमोदन के लिए लंबित नहीं है।",
    sourceRule: "हर अवसर के साथ आधिकारिक स्रोत और अंतिम सत्यापन तारीख दर्ज करना आवश्यक होगा।",
  },
  en: {
    eyebrow: "SINUX INDIA FOUNDATION",
    title: "AI Fundraising Manager",
    subtitle: "A secure workspace for CSR, grants, donors and proposals",
    overview: "Overview",
    opportunities: "CSR / Grant Opportunities",
    organizations: "Organizations & Contacts",
    proposals: "Proposal Studio",
    approvals: "Approval Center",
    integrations: "Integrations",
    welcome: "Welcome to your fundraising workspace",
    intro: "Review CSR opportunities, prepare proposal drafts, track relationships and control approvals from one place.",
    pipeline: "Opportunity pipeline",
    proposalsCount: "Proposals",
    followups: "Upcoming follow-ups",
    pending: "Pending approvals",
    noLiveData: "Live data is not connected yet",
    noLiveDataBody: "Real records will appear here after CiviCRM and data sources are configured. No figures or records are fabricated for this preview.",
    next: "Implementation path",
    nextBody: "CiviCRM hosting → secure API connection → CSR research → proposal drafts → approval workflow",
    safety: "Approval and safety policy",
    safetyBody: "AI may research and prepare drafts. Sending emails, submitting applications or changing financial records requires your explicit approval.",
    status: "Connection status",
    planned: "Setup required",
    crm: "CiviCRM",
    crmBody: "System of record for nonprofit contacts, organizations, contributions and activities.",
    ai: "AI Research & Drafting",
    aiBody: "Source-backed CSR discovery and bilingual proposal drafting.",
    email: "Email Desk",
    emailBody: "Check previous outreach first, then prepare email drafts for review.",
    auth: "Verifying login…",
    signout: "Sign out",
    website: "Main website",
    protected: "This page is available only to signed-in users.",
    emptyOpp: "No verified CSR / grant opportunities have been added yet.",
    emptyOrg: "Organizations and contacts will appear here after the CiviCRM connection is configured.",
    emptyProp: "AI-generated proposals will be stored here as drafts first.",
    emptyApproval: "There are no external actions waiting for approval right now.",
    sourceRule: "Every opportunity must include an official source and last-verified date.",
  },
} as const;

const sections: Section[] = ["overview", "opportunities", "organizations", "proposals", "approvals", "integrations"];

export default function FundraisingManagerPage() {
  const router = useRouter();
  const supabase = useMemo(() => createClient(), []);
  const [language, setLanguage] = useState<Language>("hi");
  const [section, setSection] = useState<Section>("overview");
  const [userEmail, setUserEmail] = useState("");
  const [authLoading, setAuthLoading] = useState(true);

  const t = copy[language];

  useEffect(() => {
    let active = true;
    const verify = async () => {
      const { data, error } = await supabase.auth.getUser();
      if (!active) return;
      if (error || !data.user) {
        router.replace("/login");
        return;
      }
      setUserEmail(data.user.email ?? "");
      setAuthLoading(false);
    };
    void verify();
    return () => {
      active = false;
    };
  }, [router, supabase]);

  const signOut = async () => {
    await supabase.auth.signOut();
    router.replace("/login");
  };

  if (authLoading) {
    return (
      <main className="min-h-screen grid place-items-center bg-[#f7f7f2] text-stone-700">
        <p className="font-semibold">{t.auth}</p>
      </main>
    );
  }

  const labels: Record<Section, string> = {
    overview: t.overview,
    opportunities: t.opportunities,
    organizations: t.organizations,
    proposals: t.proposals,
    approvals: t.approvals,
    integrations: t.integrations,
  };

  return (
    <main className="min-h-screen bg-[#f5f6f2] text-[#202923]">
      <header className="bg-[#17251f] text-white border-b-4 border-[#d46b45]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-5">
          <div>
            <p className="text-xs font-bold tracking-[0.18em] text-[#e9b99f]">{t.eyebrow}</p>
            <h1 className="mt-1 text-2xl font-black sm:text-3xl">{t.title}</h1>
            <p className="mt-1 text-sm text-stone-300">{t.subtitle}</p>
          </div>
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <button onClick={() => setLanguage(language === "hi" ? "en" : "hi")} className="rounded-lg border border-white/30 px-3 py-2 font-bold hover:bg-white/10">
              {language === "hi" ? "English" : "हिंदी"}
            </button>
            <Link href="/admin" className="rounded-lg bg-white/10 px-3 py-2 font-semibold hover:bg-white/20">{t.website === "Main website" ? "Admin" : "Admin Dashboard"}</Link>
            <Link href="/" className="rounded-lg bg-white/10 px-3 py-2 font-semibold hover:bg-white/20">{t.website}</Link>
            <button onClick={signOut} className="rounded-lg bg-[#a63d2b] px-3 py-2 font-bold hover:bg-[#8e3224]">{t.signout}</button>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-6 lg:grid-cols-[250px_1fr]">
        <aside className="h-fit rounded-2xl border border-stone-200 bg-white p-3 shadow-sm">
          <p className="px-3 py-2 text-[11px] font-bold uppercase tracking-wider text-stone-400">{language === "hi" ? "कार्य मेन्यू" : "Workspace"}</p>
          <nav className="grid gap-1">
            {sections.map((item) => (
              <button key={item} onClick={() => setSection(item)} className={`rounded-xl px-3 py-3 text-left text-sm font-bold transition ${section === item ? "bg-[#eaf1eb] text-[#24583d]" : "text-stone-600 hover:bg-stone-50"}`}>
                {labels[item]}
              </button>
            ))}
          </nav>
          <div className="mt-4 border-t border-stone-100 px-3 pt-4">
            <p className="text-[11px] text-stone-400">{language === "hi" ? "लॉगिन उपयोगकर्ता" : "Signed in as"}</p>
            <p className="mt-1 break-all text-xs font-semibold text-stone-700">{userEmail}</p>
          </div>
        </aside>

        <section className="min-w-0 space-y-5">
          {section === "overview" && (
            <>
              <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-stone-200">
                <p className="text-xs font-bold uppercase tracking-wider text-[#b85a39]">{language === "hi" ? "कार्य प्रबंधन" : "Fundraising operations"}</p>
                <h2 className="mt-2 text-2xl font-extrabold">{t.welcome}</h2>
                <p className="mt-2 max-w-3xl text-sm leading-6 text-stone-600">{t.intro}</p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {[
                  [t.pipeline, "—"],
                  [t.proposalsCount, "—"],
                  [t.followups, "—"],
                  [t.pending, "—"],
                ].map(([label, value]) => (
                  <div key={label} className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
                    <p className="text-xs font-semibold text-stone-500">{label}</p>
                    <p className="mt-2 text-3xl font-black text-stone-800">{value}</p>
                    <p className="mt-1 text-[11px] text-stone-400">{language === "hi" ? "लाइव डेटा कनेक्शन के बाद" : "Available after live data connection"}</p>
                  </div>
                ))}
              </div>
              <div className="grid gap-4 xl:grid-cols-2">
                <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5">
                  <h3 className="font-extrabold text-amber-950">{t.noLiveData}</h3>
                  <p className="mt-2 text-sm leading-6 text-amber-900">{t.noLiveDataBody}</p>
                </div>
                <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
                  <h3 className="font-extrabold text-emerald-950">{t.safety}</h3>
                  <p className="mt-2 text-sm leading-6 text-emerald-900">{t.safetyBody}</p>
                </div>
              </div>
              <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
                <h3 className="font-extrabold">{t.next}</h3>
                <p className="mt-2 text-sm leading-6 text-stone-600">{t.nextBody}</p>
              </div>
            </>
          )}

          {section === "opportunities" && <OpportunityResearchPanel language={language} /> }
          {section === "organizations" && <EmptyPanel title={t.organizations} body={t.emptyOrg} />}
          {section === "proposals" && <EmptyPanel title={t.proposals} body={t.emptyProp} note={language === "hi" ? "प्रस्ताव भेजने से पहले संस्था की तथ्य-जाँच और आपकी मंजूरी अनिवार्य होगी।" : "Fact-checking and your approval will be required before any proposal is sent."} />}
          {section === "approvals" && <EmptyPanel title={t.approvals} body={t.emptyApproval} note={t.safetyBody} />}
          {section === "integrations" && (
            <div className="space-y-4">
              <h2 className="text-xl font-extrabold">{t.integrations}</h2>
              {[
                [t.crm, t.crmBody],
                [t.ai, t.aiBody],
                [t.email, t.emailBody],
              ].map(([name, description]) => (
                <div key={name} className="flex flex-col justify-between gap-3 rounded-2xl border border-stone-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center">
                  <div>
                    <h3 className="font-extrabold">{name}</h3>
                    <p className="mt-1 text-sm text-stone-600">{description}</p>
                  </div>
                  <span className="w-fit rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-800">{t.planned}</span>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
      <footer className="mx-auto max-w-7xl px-4 pb-8 text-center text-[11px] text-stone-400">
        {language === "hi" ? "सुरक्षित आंतरिक कार्यक्षेत्र • कोई बाहरी कार्रवाई स्वतः नहीं की जाती" : "Secure internal workspace • no external action is taken automatically"}
      </footer>
    </main>
  );
}

function EmptyPanel({ title, body, note }: { title: string; body: string; note?: string }) {
  return (
    <div className="rounded-2xl border border-stone-200 bg-white p-7 shadow-sm">
      <h2 className="text-xl font-extrabold">{title}</h2>
      <p className="mt-3 text-sm leading-6 text-stone-600">{body}</p>
      {note && <p className="mt-4 rounded-xl bg-stone-50 p-4 text-xs leading-5 text-stone-500">{note}</p>}
    </div>
  );
}


function OpportunityResearchPanel({ language }: { language: Language }) {
  const hi = language === "hi";
  const focusAreas = hi
    ? [
        ["पशु कल्याण और आपातकालीन उपचार", "घायल/बीमार पशुओं की सहायता, उपचार तक पहुँच और पशु एम्बुलेंस जैसी वास्तविक जरूरतें।"],
        ["पशु रिफ्लेक्टिव बेल्ट व सड़क सुरक्षा", "गन्ना-ट्रक मार्गों पर पशुओं की दृश्यता बढ़ाने और दुर्घटना रोकथाम के लिए बेल्ट वितरण/जागरूकता।"],
        ["निःशुल्क डिजिटल शिक्षा", "गरीब बच्चों के लिए कंप्यूटर शिक्षा, डिजिटल साक्षरता और कौशल विकास।"],
        ["स्वच्छता व सामुदायिक स्वास्थ्य शिविर", "स्थानीय स्वच्छता, स्वास्थ्य-जागरूकता और समुदाय-आधारित शिविर।"],
        ["भविष्य का पशु आश्रय", "केवल भविष्य की योजना के रूप में; वर्तमान में संचालित गौशाला/भूमि होने का दावा नहीं।"],
      ]
    : [
        ["Animal welfare & emergency care", "Support for injured/sick animals, access to treatment and needs such as animal ambulances."],
        ["Reflective cattle belts & road safety", "Visibility and accident-prevention work on sugarcane-truck routes."],
        ["Free digital education", "Computer education, digital literacy and skills for children from low-income families."],
        ["Cleanliness & community health camps", "Local cleanliness, health awareness and community-led camps."],
        ["Future animal shelter", "A future plan only; do not claim an operating gaushala or land today."],
      ];
  const checks = hi
    ? ["आधिकारिक कंपनी/फाउंडेशन वेबसाइट या सरकारी पोर्टल", "CSR नीति / वार्षिक रिपोर्ट / आधिकारिक आवेदन दिशानिर्देश", "उत्तर प्रदेश या लक्षित जिले में कार्य की पात्रता", "NGO की कानूनी/वित्तीय पात्रता और आवश्यक दस्तावेज", "अंतिम तिथि, आवेदन माध्यम और संपर्क का प्रमाण"]
    : ["Official company/foundation website or government portal", "CSR policy, annual report or official application guidelines", "Eligibility for Uttar Pradesh or the target district", "NGO legal/financial eligibility and required documents", "Evidence for deadline, application route and contact"];
  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
        <p className="text-xs font-bold uppercase tracking-wider text-[#b85a39]">{hi ? "शोध कार्यक्षेत्र" : "Research workspace"}</p>
        <h2 className="mt-2 text-xl font-extrabold">{hi ? "CSR कंपनी और Grant अवसर खोजें" : "Research CSR companies & grant opportunities"}</h2>
        <p className="mt-2 text-sm leading-6 text-stone-600">{hi ? "यह स्क्रीन शोध की रूपरेखा है। अभी कोई कंपनी, खुली grant, राशि या deadline सत्यापित करके दर्ज नहीं की गई है।" : "This is the research framework. No company, open grant, amount or deadline has been verified or entered yet."}</p>
        <div className="mt-4 rounded-xl bg-amber-50 p-4 text-sm leading-6 text-amber-900">
          <strong>{hi ? "सत्यापन नियम: " : "Verification rule: "}</strong>
          {hi ? "किसी अवसर को Verified तभी माना जाएगा जब आधिकारिक स्रोत, जाँच की तारीख और SIF पात्रता समीक्षा दर्ज हो। AI का अनुमान पात्रता का प्रमाण नहीं है।" : "Mark an opportunity Verified only after recording an official source, review date and SIF eligibility assessment. An AI estimate is not proof of eligibility."}
        </div>
      </div>
      <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-extrabold">{hi ? "प्रारंभिक रिसर्च लीड्स" : "Initial research leads"}</h3>
          <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-800">{hi ? "समीक्षा आवश्यक" : "Needs review"}</span>
        </div>
        <div className="mt-4 grid gap-3">
          <article className="rounded-xl border border-stone-100 p-4">
            <p className="text-sm font-bold">Balrampur Chini Mills Limited</p>
            <p className="mt-1 text-xs leading-5 text-stone-600">{hi ? "FY 2025-26 की आधिकारिक CSR योजना में उत्तर प्रदेश के लिए पशु कल्याण, शिक्षा, स्वास्थ्य और ग्रामीण विकास शामिल हैं। यह थीमैटिक मेल है, खुला आवेदन नहीं।" : "Its official FY 2025-26 CSR plan includes animal welfare, education, healthcare and rural development in Uttar Pradesh. This is thematic alignment, not an open application."}</p>
            <a className="mt-2 inline-block text-xs font-bold text-emerald-800 underline" href="https://chini.com/wp-content/uploads/2025/05/List-of-CSR-Projects-Approved-by-Board-of-Directors-for-FY-2025-26.pdf" target="_blank" rel="noreferrer">{hi ? "आधिकारिक CSR योजना देखें" : "View official CSR plan"}</a>
          </article>
          <article className="rounded-xl border border-stone-100 p-4">
            <p className="text-sm font-bold">HDFC Bank — Parivartan</p>
            <p className="mt-1 text-xs leading-5 text-stone-600">{hi ? "शिक्षा, कौशल, ग्रामीण विकास और स्वास्थ्य प्रमुख क्षेत्र हैं; वर्तमान आवेदन विंडो सत्यापित नहीं हुई।" : "Education, skilling, rural development and healthcare are focus areas; no current application window was verified."}</p>
            <a className="mt-2 inline-block text-xs font-bold text-emerald-800 underline" href="https://v.hdfcbank.com/content/dam/hdfc-aem-microsites/csr/pdfs/state-report/CSR_Booklet_PanIndia_December2023.pdf" target="_blank" rel="noreferrer">{hi ? "आधिकारिक CSR पुस्तिका देखें" : "View official CSR booklet"}</a>
          </article>
          <article className="rounded-xl border border-stone-100 p-4">
            <p className="text-sm font-bold">Animal Welfare Board of India (AWBI)</p>
            <p className="mt-1 text-xs leading-5 text-stone-600">{hi ? "पशु चिकित्सा और आश्रय सहायता योजनाएँ हैं, लेकिन AWBI मान्यता व पिछले तीन वर्षों के audited accounts/annual reports की शर्त जाँचनी होगी। अभी SIF के लिए तैयार नहीं।" : "Veterinary and shelter assistance schemes exist, but AWBI recognition and three years of audited accounts/annual reports are required. Not ready for SIF yet."}</p>
            <a className="mt-2 inline-block text-xs font-bold text-emerald-800 underline" href="https://www.awbi.gov.in/view/index/financial-assistance" target="_blank" rel="noreferrer">{hi ? "AWBI वित्तीय सहायता देखें" : "View AWBI financial assistance"}</a>
          </article>
        </div>
        <p className="mt-4 rounded-xl bg-amber-50 p-3 text-xs leading-5 text-amber-900">{hi ? "महत्वपूर्ण: SIF का CSR-1 अभी लंबित है और दस्तावेज़ी कार्य-अवधि लगभग 1.5 वर्ष है। इसलिए किसी भी CSR पात्रता या खुली Grant का दावा नहीं किया गया है।" : "Important: SIF's CSR-1 is pending and its documented operating history is about 1.5 years. No CSR eligibility or open grant is being claimed."}</p>
        <p className="mt-3 text-[11px] text-stone-400">{hi ? "स्रोत जाँच: 7 दिसंबर 2026 • किसी फंडर से संपर्क या आवेदन नहीं किया गया।" : "Sources checked: 7 December 2026 • No funder contacted and no application submitted."}</p>
      </div>
      <div className="grid gap-4 xl:grid-cols-2">
        <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
          <h3 className="font-extrabold">{hi ? "SIF के प्राथमिक कार्यक्रम" : "SIF programme priorities"}</h3>
          <div className="mt-4 space-y-3">
            {focusAreas.map(([name, detail]) => (
              <div key={name} className="border-b border-stone-100 pb-3 last:border-0 last:pb-0">
                <p className="text-sm font-bold text-stone-800">{name}</p>
                <p className="mt-1 text-xs leading-5 text-stone-500">{detail}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
          <h3 className="font-extrabold">{hi ? "हर अवसर के लिए अनिवार्य जाँच" : "Required checks for every opportunity"}</h3>
          <ul className="mt-4 space-y-3">
            {checks.map((item, index) => (
              <li key={item} className="flex gap-3 text-sm leading-5 text-stone-600">
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#eaf1eb] text-xs font-black text-[#24583d]">{index + 1}</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
        <h3 className="font-extrabold">{hi ? "ट्रैकिंग स्टेटस" : "Tracking statuses"}</h3>
        <div className="mt-3 flex flex-wrap gap-2">
          {(hi ? ["नया", "शोध जारी", "समीक्षा आवश्यक", "सत्यापित", "शॉर्टलिस्ट", "प्रस्ताव तैयार", "जमा", "स्वीकृत / अस्वीकृत / बंद"] : ["New", "Researching", "Needs review", "Verified", "Shortlisted", "Proposal in progress", "Submitted", "Won / Lost / Closed"]).map((status) => (
            <span key={status} className="rounded-full bg-stone-100 px-3 py-2 text-xs font-semibold text-stone-700">{status}</span>
          ))}
        </div>
        <p className="mt-4 text-xs leading-5 text-stone-500">{hi ? "डेटाबेस और भूमिका-आधारित अनुमति लागू होने तक यह केवल कार्य-रूपरेखा है; यहाँ दर्ज जानकारी सेव नहीं होती।" : "Until the database and role-based permissions are implemented, this is a workflow preview only; entries are not saved here."}</p>
      </div>
    </div>
  );
}
