"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { FOUNDATION_CONFIG } from "@/config/foundation";

type Tab = "letter" | "daily" | "history";
type Letter = {
  id: string; ref_no: string; letter_date: string; recipient: string;
  recipient_title: string | null; recipient_address: string | null;
  subject: string; body: string; signatory: string; signatory_title: string; status: string;
};
type DailyLog = {
  id: string; log_date: string; category: string; title: string; details: string;
  amount: number | null; amount_type: string | null; evidence_note: string | null;
};

const today = () => new Date().toISOString().slice(0, 10);
const newRef = () => `SIF/LET/${new Date().getFullYear()}/${String(Date.now()).slice(-5)}`;

export default function SIFOfficePage() {
  const router = useRouter();
  const supabase = useMemo(() => createClient(), []);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [tab, setTab] = useState<Tab>("letter");
  const [userId, setUserId] = useState("");
  const [role, setRole] = useState("");
  const [notice, setNotice] = useState("");
  const [letters, setLetters] = useState<Letter[]>([]);
  const [logs, setLogs] = useState<DailyLog[]>([]);
  const [savedLetter, setSavedLetter] = useState<Letter | null>(null);
  const [letter, setLetter] = useState({
    ref_no: newRef(), letter_date: today(), recipient: "", recipient_title: "",
    recipient_address: "", subject: "", body: "", signatory: "Ajay Kashyap",
    signatory_title: "Founder & President",
  });
  const [daily, setDaily] = useState({
    log_date: today(), category: "Gau Seva", title: "", details: "",
    amount: "", amount_type: "", evidence_note: "",
  });

  const loadRecords = useCallback(async () => {
    const [l, d] = await Promise.all([
      supabase.from("office_letters").select("*").order("created_at", { ascending: false }).limit(30),
      supabase.from("office_daily_logs").select("*").order("log_date", { ascending: false }).limit(50),
    ]);
    if (l.error) setNotice("पत्र रिकॉर्ड लोड नहीं हो सके। Supabase migration और permissions जाँचें।");
    else setLetters((l.data || []) as Letter[]);
    if (d.error) setNotice("दैनिक रिकॉर्ड लोड नहीं हो सके। Supabase migration और permissions जाँचें।");
    else setLogs((d.data || []) as DailyLog[]);
  }, [supabase]);

  useEffect(() => {
    let active = true;
    const verify = async () => {
      const { data: { user }, error } = await supabase.auth.getUser();
      if (!active) return;
      if (error || !user) { router.replace("/login"); return; }
      const { data: member, error: memberError } = await supabase
        .from("sif_admin_users").select("role,is_active")
        .eq("user_id", user.id).eq("is_active", true).maybeSingle();
      if (!active) return;
      if (memberError || !member) { await supabase.auth.signOut(); router.replace("/login?error=unauthorized"); return; }
      setUserId(user.id);
      setRole(member.role);
      await loadRecords();
      if (active) setLoading(false);
    };
    void verify();
    return () => { active = false; };
  }, [router, supabase, loadRecords]);

  const saveLetter = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userId) return;
    setSaving(true); setNotice("");
    const payload = { ...letter, created_by: userId, recipient_title: letter.recipient_title || null, recipient_address: letter.recipient_address || null };
    const { data, error } = await supabase.from("office_letters").insert(payload).select("*").single();
    setSaving(false);
    if (error) { setNotice("पत्र सेव नहीं हुआ। पहले Supabase migration लागू करें और एडमिन अनुमति जाँचें।"); return; }
    setSavedLetter(data as Letter);
    setLetters((old) => [data as Letter, ...old]);
    setNotice("पत्र सुरक्षित ड्राफ्ट के रूप में सेव हो गया है। अब प्रिंट या PDF सेव कर सकते हैं।");
  };

  const saveDaily = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userId) return;
    setSaving(true); setNotice("");
    const amount = daily.amount.trim() ? Number(daily.amount) : null;
    if (amount !== null && (!Number.isFinite(amount) || amount < 0)) { setSaving(false); setNotice("राशि सही दर्ज करें।"); return; }
    const { error } = await supabase.from("office_daily_logs").insert({
      ...daily, amount, amount_type: daily.amount_type || null,
      evidence_note: daily.evidence_note || null, created_by: userId,
    });
    setSaving(false);
    if (error) { setNotice("दैनिक रिकॉर्ड सेव नहीं हुआ। Supabase migration और एडमिन अनुमति जाँचें।"); return; }
    setDaily({ log_date: today(), category: "Gau Seva", title: "", details: "", amount: "", amount_type: "", evidence_note: "" });
    setNotice("आज का काम सुरक्षित रूप से दर्ज हो गया है।");
    await loadRecords();
  };

  const printLetter = () => {
    if (!savedLetter) { setNotice("पहले पत्र को सेव करें, फिर प्रिंट करें।"); return; }
    window.print();
  };

  if (loading) return <main className="min-h-screen grid place-items-center bg-[#f7f7f2] text-stone-700">SIF Digital Office खुल रहा है…</main>;

  return (
    <main className="min-h-screen bg-[#f5f6f2] text-[#202923]">
      <header className="bg-[#17251f] text-white border-b-4 border-[#d46b45] print:hidden">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-5">
          <div><p className="text-xs font-bold tracking-widest text-[#e9b99f]">SIN​​UX INDIA FOUNDATION</p><h1 className="text-2xl font-black">SIF Digital Office</h1><p className="text-sm text-stone-300">Private admin workspace · {role}</p></div>
          <div className="flex gap-2 text-sm"><Link className="rounded-lg border border-white/30 px-3 py-2" href="/admin">Admin Dashboard</Link><Link className="rounded-lg border border-white/30 px-3 py-2" href="/">Website</Link><button className="rounded-lg bg-red-700 px-3 py-2 font-bold" onClick={async()=>{await supabase.auth.signOut();router.replace("/login");}}>Logout</button></div>
        </div>
      </header>
      <div className="mx-auto max-w-7xl px-4 py-6 print:hidden">
        <div className="mb-6 flex flex-wrap gap-2">
          {([{key:"letter",label:"लेटरहेड पर पत्र"},{key:"daily",label:"दैनिक कार्य रिकॉर्ड"},{key:"history",label:"सेव रिकॉर्ड"}] as const).map(x=><button key={x.key} onClick={()=>setTab(x.key)} className={`rounded-lg px-4 py-2 text-sm font-bold ${tab===x.key?"bg-[#c84b31] text-white":"border border-stone-300 bg-white"}`}>{x.label}</button>)}
        </div>
        {notice && <p role="status" className="mb-4 rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-900">{notice}</p>}
        {tab==="letter" && <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
          <form onSubmit={saveLetter} className="space-y-4 rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
            <h2 className="text-xl font-extrabold">नया आधिकारिक पत्र</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="text-sm font-semibold">पत्र संख्या<input className="mt-1 w-full rounded-lg border p-2" value={letter.ref_no} onChange={e=>setLetter({...letter,ref_no:e.target.value})} required /></label>
              <label className="text-sm font-semibold">तारीख<input type="date" className="mt-1 w-full rounded-lg border p-2" value={letter.letter_date} onChange={e=>setLetter({...letter,letter_date:e.target.value})} required /></label>
            </div>
            <label className="block text-sm font-semibold">प्राप्तकर्ता / अधिकारी का नाम<input className="mt-1 w-full rounded-lg border p-2" placeholder="माननीय विधायक / सांसद / अधिकारी" value={letter.recipient} onChange={e=>setLetter({...letter,recipient:e.target.value})} required /></label>
            <label className="block text-sm font-semibold">पद और कार्यालय<input className="mt-1 w-full rounded-lg border p-2" value={letter.recipient_title} onChange={e=>setLetter({...letter,recipient_title:e.target.value})} /></label>
            <label className="block text-sm font-semibold">पता<textarea rows={2} className="mt-1 w-full rounded-lg border p-2" value={letter.recipient_address} onChange={e=>setLetter({...letter,recipient_address:e.target.value})} /></label>
            <label className="block text-sm font-semibold">विषय<input className="mt-1 w-full rounded-lg border p-2" value={letter.subject} onChange={e=>setLetter({...letter,subject:e.target.value})} required /></label>
            <label className="block text-sm font-semibold">पत्र का पूरा विवरण<textarea rows={12} className="mt-1 w-full rounded-lg border p-3 leading-7" placeholder="यहाँ पत्र लिखें या AI से तैयार कराकर पेस्ट करें…" value={letter.body} onChange={e=>setLetter({...letter,body:e.target.value})} required /></label>
            <div className="flex flex-wrap gap-2"><button disabled={saving} className="rounded-lg bg-[#2d6a4f] px-5 py-3 font-bold text-white disabled:opacity-50">{saving?"सेव हो रहा है…":"ड्राफ्ट सेव करें"}</button><button type="button" onClick={()=>{setSavedLetter({id:"preview",...letter,status:"draft",created_at:""} as Letter);setNotice("प्रिंट प्रीव्यू तैयार है।");}} className="rounded-lg border border-stone-300 px-5 py-3 font-bold">प्रीव्यू</button><button type="button" onClick={printLetter} className="rounded-lg bg-stone-900 px-5 py-3 font-bold text-white">प्रिंट / PDF</button></div>
          </form>
          <aside className="h-fit rounded-2xl border border-stone-200 bg-white p-5 text-sm"><h3 className="font-extrabold">डिजिटल लेटरहेड</h3><p className="mt-2 text-stone-600">A4 साइज, संस्था का लोगो, CIN, पंजीकृत पता, ईमेल, फोन और वेबसाइट के साथ। सेव किया हुआ पत्र ब्राउज़र के प्रिंट डायलॉग से प्रिंटर या PDF में निकलेगा।</p><div className="mt-4 rounded-xl bg-[#f7f7f2] p-4"><p className="font-bold">{FOUNDATION_CONFIG.name}</p><p className="text-xs text-stone-600">{FOUNDATION_CONFIG.hindiName}</p><p className="mt-2 text-xs">{FOUNDATION_CONFIG.contact.email}</p><p className="text-xs">{FOUNDATION_CONFIG.contact.phone}</p><p className="text-xs">CIN: {FOUNDATION_CONFIG.legal.cin}</p></div><p className="mt-4 text-xs text-amber-800">आधिकारिक पत्र जारी करने से पहले तथ्य, प्राप्तकर्ता, हस्ताक्षर और आवश्यक संलग्नक जाँचें।</p></aside>
        </div>}
        {tab==="daily" && <form onSubmit={saveDaily} className="max-w-3xl space-y-4 rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
          <h2 className="text-xl font-extrabold">आज का कार्य / दैनिक रिकॉर्ड</h2>
          <div className="grid gap-3 sm:grid-cols-2"><label className="text-sm font-semibold">तारीख<input type="date" className="mt-1 w-full rounded-lg border p-2" value={daily.log_date} onChange={e=>setDaily({...daily,log_date:e.target.value})} required /></label><label className="text-sm font-semibold">श्रेणी<select className="mt-1 w-full rounded-lg border p-2" value={daily.category} onChange={e=>setDaily({...daily,category:e.target.value})}><option>Gau Seva</option><option>Animal Rescue</option><option>Health Mission</option><option>Education</option><option>Fundraising / CSR</option><option>Administration</option><option>Other</option></select></label></div>
          <label className="block text-sm font-semibold">काम का शीर्षक<input className="mt-1 w-full rounded-lg border p-2" value={daily.title} onChange={e=>setDaily({...daily,title:e.target.value})} required /></label>
          <label className="block text-sm font-semibold">विवरण<textarea rows={5} className="mt-1 w-full rounded-lg border p-3" value={daily.details} onChange={e=>setDaily({...daily,details:e.target.value})} required /></label>
          <div className="grid gap-3 sm:grid-cols-2"><label className="text-sm font-semibold">राशि (यदि लागू हो)<input type="number" min="0" step="0.01" className="mt-1 w-full rounded-lg border p-2" value={daily.amount} onChange={e=>setDaily({...daily,amount:e.target.value})} /></label><label className="text-sm font-semibold">राशि का प्रकार<select className="mt-1 w-full rounded-lg border p-2" value={daily.amount_type} onChange={e=>setDaily({...daily,amount_type:e.target.value})}><option value="">लागू नहीं</option><option value="income">प्राप्ति</option><option value="expense">खर्च</option></select></label></div>
          <label className="block text-sm font-semibold">प्रमाण / बिल / फोटो का संदर्भ<input className="mt-1 w-full rounded-lg border p-2" value={daily.evidence_note} onChange={e=>setDaily({...daily,evidence_note:e.target.value})} /></label>
          <button disabled={saving} className="rounded-lg bg-[#2d6a4f] px-5 py-3 font-bold text-white disabled:opacity-50">{saving?"सेव हो रहा है…":"दैनिक रिकॉर्ड सेव करें"}</button>
        </form>}
        {tab==="history" && <div className="grid gap-6 lg:grid-cols-2"><section className="rounded-2xl border bg-white p-5"><h2 className="mb-3 text-lg font-extrabold">हाल के पत्र ({letters.length})</h2>{letters.length===0?<p className="text-sm text-stone-500">अभी कोई पत्र सेव नहीं है।</p>:letters.map(x=><button key={x.id} onClick={()=>{setSavedLetter(x);setLetter({ref_no:x.ref_no,letter_date:x.letter_date,recipient:x.recipient,recipient_title:x.recipient_title||"",recipient_address:x.recipient_address||"",subject:x.subject,body:x.body,signatory:x.signatory,signatory_title:x.signatory_title});setTab("letter");}} className="mb-2 block w-full rounded-lg border p-3 text-left"><b>{x.subject}</b><span className="block text-xs text-stone-500">{x.ref_no} · {x.recipient} · {x.letter_date}</span></button>)}</section><section className="rounded-2xl border bg-white p-5"><h2 className="mb-3 text-lg font-extrabold">दैनिक रिकॉर्ड ({logs.length})</h2>{logs.length===0?<p className="text-sm text-stone-500">अभी कोई दैनिक रिकॉर्ड नहीं है।</p>:logs.map(x=><article key={x.id} className="mb-2 rounded-lg border p-3"><b>{x.title}</b><p className="text-xs text-stone-500">{x.log_date} · {x.category}</p><p className="mt-1 whitespace-pre-wrap text-sm">{x.details}</p>{x.amount!==null&&<p className="mt-1 text-sm font-bold">₹{Number(x.amount).toLocaleString("en-IN")} · {x.amount_type==="income"?"प्राप्ति":"खर्च"}</p>}</article>)}</section></div>}
      </div>
      {savedLetter && <section id="sif-print-letter" className="sif-print-sheet mx-auto hidden bg-white text-black">
        <header className="flex items-center gap-4 border-b-2 border-[#2d6a4f] pb-3"><img src="/images/sif-logo.png" alt="SIF" className="h-20 w-20 object-contain"/><div className="flex-1"><h1 className="text-xl font-extrabold text-[#2d6a4f]">{FOUNDATION_CONFIG.name}</h1><p className="text-sm font-semibold">{FOUNDATION_CONFIG.hindiName}</p><p className="text-xs">{FOUNDATION_CONFIG.contact.email} · +91 {FOUNDATION_CONFIG.contact.phone} · {FOUNDATION_CONFIG.website || "sinuxindiafoundation.org"}</p><p className="text-xs">CIN: {FOUNDATION_CONFIG.legal.cin} · Section 8 Company</p><p className="text-[10px]">12A: {FOUNDATION_CONFIG.legal.reg12A} · 80G: {FOUNDATION_CONFIG.legal.reg80G}</p><p className="text-[10px] font-semibold text-[#2d6a4f]">सेवा | शिक्षा | सशक्तिकरण | गौसेवा</p></div></header>
        <div className="mt-6 flex justify-between text-sm"><b>पत्र संख्या: {savedLetter.ref_no}</b><b>दिनांक: {savedLetter.letter_date}</b></div>
        <div className="mt-7 text-sm leading-6"><p>सेवा में,</p><p className="font-bold">{savedLetter.recipient}</p>{savedLetter.recipient_title&&<p>{savedLetter.recipient_title}</p>}{savedLetter.recipient_address&&<p className="whitespace-pre-wrap">{savedLetter.recipient_address}</p>}</div>
        <p className="mt-5 text-sm font-bold">विषय: {savedLetter.subject}</p>
        <div className="mt-4 whitespace-pre-wrap text-sm leading-7">{savedLetter.body}</div>
        <div className="mt-10 text-sm"><p>सादर,</p><p className="mt-8 font-bold">{savedLetter.signatory}</p><p>{savedLetter.signatory_title}</p><p>{FOUNDATION_CONFIG.name}</p></div>
        <footer className="absolute bottom-0 left-0 right-0 border-t border-[#2d6a4f] pt-2 text-center text-[9px] leading-4">{FOUNDATION_CONFIG.address} · {FOUNDATION_CONFIG.contact.email} · {FOUNDATION_CONFIG.contact.phone} · {FOUNDATION_CONFIG.website || "sinuxindiafoundation.org"}</footer>
      </section>}
      <style jsx global>{`
        @page { size: A4; margin: 15mm; }
        @media print {
          body * { visibility: hidden !important; }
          #sif-print-letter, #sif-print-letter * { visibility: visible !important; }
          #sif-print-letter { display:block !important; position:absolute; left:0; top:0; width:180mm; min-height:267mm; padding-bottom:18mm; box-sizing:border-box; }
          .sif-print-sheet { font-family: Arial, "Noto Sans Devanagari", sans-serif; }
        }
      `}</style>
    </main>
  );
}
