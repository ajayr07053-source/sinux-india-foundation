"use client";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { FOUNDATION_CONFIG } from "@/config/foundation";
export default function CentralAdminDashboard() {
  const supabase = createClient();
  const router = useRouter();
  const [authLoading, setAuthLoading] = useState(true);
  const [profile, setProfile] = useState<any>(null);
  const [activeTab, setActiveTab] = useState<
    "activities" | "news" | "rescues" | "donations" | "team" | "students" | "csr"
  >("activities");
  const [activities, setActivities] = useState<any[]>([]);
  const [newsList, setNewsList] = useState<any[]>([]);
  const [rescues, setRescues] = useState<any[]>([]);
  const [donations, setDonations] = useState<any[]>([]);
  const [teamList, setTeamList] = useState<any[]>([]);
  const [students, setStudents] = useState<any[]>([]);
  const [csrList, setCsrList] = useState<any[]>([]);
  const [selectedReceipt, setSelectedReceipt] = useState<any | null>(null);
  const [uploadingId, setUploadingId] = useState<string | null>(null);
  // Ground Activity Upload State
  const [actLoading, setActLoading] = useState(false);
  const [actPhotoFile, setActPhotoFile] = useState<File | null>(null);
  const [actForm, setActForm] = useState({
    title: "",
    category: "Animal Rescue & Cow Care",
    activity_date: "",
    location: "",
    description: "",
    is_featured: true,
  });
  // News & Media Upload State
  const [newsLoading, setNewsLoading] = useState(false);
  const [newsFile, setNewsFile] = useState<File | null>(null);
  const [newsForm, setNewsForm] = useState({
    headline: "",
    media_type: "Press / Newspaper",
    published_date: "",
    source_name: "",
    summary: "",
    external_link: "",
  });
  // Team Member Upload Form State
  const [teamLoading, setTeamLoading] = useState(false);
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [memberForm, setMemberForm] = useState({
    full_name: "",
    designation: "",
    bio: "",
    display_order: "1",
  });
  useEffect(() => {
    const checkUser = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) {
        router.push("/login");
        return;
      }
      const { data: member, error: memberError } = await supabase
        .from("sif_admin_users")
        .select("role,email")
        .eq("user_id", user.id)
        .eq("is_active", true)
        .maybeSingle();
      if (memberError || !member) {
        await supabase.auth.signOut();
        router.replace("/login?error=unauthorized");
        return;
      }
      setProfile({ id: user.id, full_name: member.email || user.email, role: member.role });
      setAuthLoading(false);
      fetchAllRecords();
    };
    checkUser();
  }, []);
  const fetchAllRecords = async () => {
    const [aRes, nRes, rRes, dRes, tRes, sRes, cRes] = await Promise.all([
      supabase.from("ground_activities").select("*").order("activity_date", { ascending: false }),
      supabase.from("media_news").select("*").order("published_date", { ascending: false }),
      supabase.from("rescue_requests").select("*").order("created_at", { ascending: false }),
      supabase.from("donations").select("*").order("created_at", { ascending: false }),
      supabase.from("leadership_team").select("*").order("display_order", { ascending: true }),
      supabase.from("education_students").select("*").order("joined_date", { ascending: false }),
      supabase.from("csr_enquiries").select("*").order("created_at", { ascending: false }),
    ]);
    if (aRes.data) setActivities(aRes.data);
    if (nRes.data) setNewsList(nRes.data);
    if (rRes.data) setRescues(rRes.data);
    if (dRes.data) setDonations(dRes.data);
    if (tRes.data) setTeamList(tRes.data);
    if (sRes.data) setStudents(sRes.data);
    if (cRes.data) setCsrList(cRes.data);
  };
  // पहले से जुड़े किसी भी कार्य में सीधे नई फोटो जोड़ें या बदलें
  const handleQuickPhotoUpload = async (activityId: string, file: File | undefined) => {
    if (!file) return;
    setUploadingId(activityId);
    const ext = file.name.split(".").pop();
    const fileName = `work-${activityId}-${Date.now()}.${ext}`;
    const { data: upData, error: upErr } = await supabase.storage
      .from("activity-photos")
      .upload(fileName, file);
    if (upErr) {
      setUploadingId(null);
      alert("फोटो अपलोड त्रुटि: " + upErr.message);
      return;
    }
    const publicUrl = supabase.storage
      .from("activity-photos")
      .getPublicUrl(fileName).data?.publicUrl;
    if (publicUrl) {
      await supabase
        .from("ground_activities")
        .update({ photo_url: publicUrl })
        .eq("id", activityId);
      await fetchAllRecords();
    }
    setUploadingId(null);
  };
  const handleAddActivity = async (e: React.FormEvent) => {
    e.preventDefault();
    setActLoading(true);
    let uploadedUrl: string | null = null;
    if (actPhotoFile) {
      const fileExt = actPhotoFile.name.split(".").pop();
      const fileName = `work-${Date.now()}.${fileExt}`;
      const { data: upData, error: upErr } = await supabase.storage
        .from("activity-photos")
        .upload(fileName, actPhotoFile);
      if (upErr) {
        setActLoading(false);
        alert("फोटो अपलोड त्रुटि: " + upErr.message);
        return;
      }
      if (upData) {
        uploadedUrl =
          supabase.storage.from("activity-photos").getPublicUrl(fileName).data?.publicUrl || null;
      }
    }
    const { error } = await supabase.from("ground_activities").insert([
      {
        title: actForm.title,
        category: actForm.category,
        activity_date: actForm.activity_date,
        location: actForm.location,
        description: actForm.description,
        photo_url: uploadedUrl,
        is_featured: actForm.is_featured,
      },
    ]);
    setActLoading(false);
    if (error) {
      alert("कार्य जोड़ने में त्रुटि: " + error.message);
      return;
    }
    setActForm({
      title: "",
      category: "Animal Rescue & Cow Care",
      activity_date: "",
      location: "",
      description: "",
      is_featured: true,
    });
    setActPhotoFile(null);
    fetchAllRecords();
    alert("✅ कार्य की फोटो, तारीख और विवरण वेबसाइट पर लाइव हो गया है!");
  };
  const handleDeleteActivity = async (id: string) => {
    if (!confirm("क्या आप वाकई इस कार्य रिपोर्ट को हटाना चाहते हैं?")) return;
    await supabase.from("ground_activities").delete().eq("id", id);
    fetchAllRecords();
  };
  const handleAddNews = async (e: React.FormEvent) => {
    e.preventDefault();
    setNewsLoading(true);
    let imgUrl: string | null = null;
    if (newsFile) {
      const ext = newsFile.name.split(".").pop();
      const fName = `news-${Date.now()}.${ext}`;
      const { data: upData, error: upErr } = await supabase.storage
        .from("activity-photos")
        .upload(fName, newsFile);
      if (upErr) {
        setNewsLoading(false);
        alert("अपलोड त्रुटि: " + upErr.message);
        return;
      }
      if (upData) {
        imgUrl = supabase.storage.from("activity-photos").getPublicUrl(fName).data?.publicUrl || null;
      }
    }
    const { error } = await supabase.from("media_news").insert([
      {
        headline: newsForm.headline,
        media_type: newsForm.media_type,
        published_date: newsForm.published_date,
        source_name: newsForm.source_name || null,
        summary: newsForm.summary,
        image_url: imgUrl,
        external_link: newsForm.external_link || null,
      },
    ]);
    setNewsLoading(false);
    if (error) {
      alert("त्रुटि: " + error.message);
      return;
    }
    setNewsForm({
      headline: "",
      media_type: "Press / Newspaper",
      published_date: "",
      source_name: "",
      summary: "",
      external_link: "",
    });
    setNewsFile(null);
    fetchAllRecords();
    alert("✅ समाचार / प्रेस कटिंग प्रकाशित हो गई है!");
  };
  const handleDeleteNews = async (id: string) => {
    if (!confirm("क्या आप इस समाचार को हटाना चाहते हैं?")) return;
    await supabase.from("media_news").delete().eq("id", id);
    fetchAllRecords();
  };
  const handleAddMember = async (e: React.FormEvent) => {
    e.preventDefault();
    setTeamLoading(true);
    let uploadedPhotoUrl: string | null = null;
    if (photoFile) {
      const fileExt = photoFile.name.split(".").pop();
      const fileName = `member-${Date.now()}.${fileExt}`;
      const { data: uploadData, error: uploadErr } = await supabase.storage
        .from("team-photos")
        .upload(fileName, photoFile);
      if (uploadErr) {
        setTeamLoading(false);
        alert("फोटो अपलोड त्रुटि: " + uploadErr.message);
        return;
      }
      if (uploadData) {
        uploadedPhotoUrl =
          supabase.storage.from("team-photos").getPublicUrl(fileName).data?.publicUrl || null;
      }
    }
    const { error } = await supabase.from("leadership_team").insert([
      {
        full_name: memberForm.full_name,
        designation: memberForm.designation,
        bio: memberForm.bio || null,
        photo_url: uploadedPhotoUrl,
        display_order: parseInt(memberForm.display_order) || 1,
        is_active: true,
      },
    ]);
    setTeamLoading(false);
    if (error) {
      alert("सदस्य जोड़ने में त्रुटि: " + error.message);
      return;
    }
    setMemberForm({ full_name: "", designation: "", bio: "", display_order: "1" });
    setPhotoFile(null);
    fetchAllRecords();
    alert("✅ पदाधिकारी की फोटो और विवरण वेबसाइट पर लाइव हो गया है!");
  };
  const handleDeleteMember = async (id: string) => {
    if (!confirm("क्या आप वाकई इस सदस्य को हटाना चाहते हैं?")) return;
    await supabase.from("leadership_team").delete().eq("id", id);
    fetchAllRecords();
  };
  const updateRescueStatus = async (id: string, newStatus: string) => {
    const { error } = await supabase
      .from("rescue_requests")
      .update({ status: newStatus, updated_at: new Date().toISOString() })
      .eq("id", id);
    if (!error) fetchAllRecords();
  };
  const verifyDonation = async (donation: any) => {
    const receiptNo =
      donation.receipt_number || `SIF-80G-${Math.floor(100000 + Math.random() * 900000)}`;
    const { error } = await supabase
      .from("donations")
      .update({
        payment_status: "Verified",
        receipt_number: receiptNo,
        receipt_80g_issued: true,
        verified_by: profile?.id || null,
      })
      .eq("id", donation.id);
    if (!error) fetchAllRecords();
  };
  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/login");
  };
  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#FAF9F6] text-stone-700 font-bold">
        डैशबोर्ड लोड हो रहा है...
      </div>
    );
  }
  return (
    <div className="min-h-screen bg-[#FAF9F6] text-stone-900">
      <header className="bg-[#1F2421] text-white px-4 py-3.5 border-b-4 border-[#C84B31] print:hidden">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-3">
          <div className="flex items-center gap-3">
            <img
              src="/images/sif-logo.png"
              alt="SIF Logo"
              className="h-10 w-auto bg-white p-1 rounded object-contain"
            />
            <div>
              <h1 className="font-bold text-base leading-tight">Central Admin Dashboard</h1>
              <p className="text-[11px] text-stone-400">
                Logged in as: <strong className="text-amber-300">{profile?.full_name}</strong>
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3 text-xs">
            <button
              onClick={fetchAllRecords}
              className="px-3 py-1.5 bg-stone-700 hover:bg-stone-600 rounded font-semibold"
            >
              ↻ Refresh
            </button>
            <Link href="/admin/office" className="px-3 py-1.5 bg-[#2D6A4F] hover:bg-[#24583f] rounded font-bold">
              SIF Digital Office
            </Link>
            <Link href="/" className="px-3 py-1.5 bg-stone-800 hover:bg-stone-700 rounded">
              View Website
            </Link>
            <button
              onClick={handleLogout}
              className="px-3 py-1.5 bg-red-700 hover:bg-red-600 rounded font-bold"
            >
              Logout
            </button>
          </div>
        </div>
      </header>
      <main className="max-w-7xl mx-auto py-8 px-4 space-y-6 print:hidden">
        <div className="flex flex-wrap gap-2 border-b border-stone-300 pb-3">
          {[
            { key: "activities", label: `📸 Gallery & Work (${activities.length})` },
            { key: "news", label: `📰 News & Media (${newsList.length})` },
            { key: "rescues", label: `🐾 Rescue Manager (${rescues.length})` },
            { key: "donations", label: `💰 Donor & 80G (${donations.length})` },
            { key: "team", label: `👥 Team & Leadership (${teamList.length})` },
            { key: "students", label: `🎓 Students (${students.length})` },
            { key: "csr", label: `🤝 CSR Enquiries (${csrList.length})` },
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key as any)}
              className={`px-4 py-2 rounded-md text-xs font-bold transition ${
                activeTab === tab.key
                  ? "bg-[#C84B31] text-white shadow"
                  : "bg-white text-stone-700 border border-stone-200 hover:bg-stone-100"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
        {/* TAB: GALLERY & WORK (WITH DIRECT PHOTO ATTACH FOR EXISTING RECORDS) */}
        {activeTab === "activities" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-5 bg-white p-6 rounded-xl border border-stone-200 shadow-sm">
              <h2 className="text-lg font-extrabold text-stone-900 border-b pb-3 mb-4">
                नया कार्य / गतिविधि रिपोर्ट अपलोड करें
              </h2>
              <form onSubmit={handleAddActivity} className="space-y-3.5 text-xs">
                <div>
                  <label className="block font-bold text-stone-700 mb-1">कार्य का शीर्षक *</label>
                  <input
                    required
                    type="text"
                    className="w-full border border-stone-300 rounded p-2.5"
                    value={actForm.title}
                    onChange={(e) => setActForm({ ...actForm, title: e.target.value })}
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold text-stone-700 mb-1">श्रेणी *</label>
                    <select
                      className="w-full border border-stone-300 rounded p-2.5"
                      value={actForm.category}
                      onChange={(e) => setActForm({ ...actForm, category: e.target.value })}
                    >
                      <option value="Animal Rescue & Cow Care">Animal Rescue & Cow Care</option>
                      <option value="Reflective Collar Drive">Reflective Collar Drive</option>
                      <option value="Health & Eye Camp">Health & Eye Camp</option>
                      <option value="Free Computer Education">Free Computer Education</option>
                      <option value="Rural Development">Rural Development</option>
                      <option value="JeevSathi Project">JeevSathi Project</option>
                    </select>
                  </div>
                  <div>
                    <label className="block font-bold text-stone-700 mb-1">तारीख *</label>
                    <input
                      required
                      type="date"
                      className="w-full border border-stone-300 rounded p-2.5"
                      value={actForm.activity_date}
                      onChange={(e) => setActForm({ ...actForm, activity_date: e.target.value })}
                    />
                  </div>
                </div>
                <div>
                  <label className="block font-bold text-stone-700 mb-1">स्थान *</label>
                  <input
                    required
                    type="text"
                    className="w-full border border-stone-300 rounded p-2.5"
                    value={actForm.location}
                    onChange={(e) => setActForm({ ...actForm, location: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block font-bold text-stone-700 mb-1">फोटो अपलोड करें *</label>
                  <input
                    required
                    type="file"
                    accept="image/*"
                    className="w-full border border-stone-300 rounded p-2"
                    onChange={(e) => setActPhotoFile(e.target.files?.[0] || null)}
                  />
                </div>
                <div>
                  <label className="block font-bold text-stone-700 mb-1">विवरण *</label>
                  <textarea
                    required
                    rows={3}
                    className="w-full border border-stone-300 rounded p-2.5"
                    value={actForm.description}
                    onChange={(e) => setActForm({ ...actForm, description: e.target.value })}
                  />
                </div>
                <label className="flex items-center gap-2 font-semibold text-stone-700">
                  <input
                    type="checkbox"
                    checked={actForm.is_featured}
                    onChange={(e) => setActForm({ ...actForm, is_featured: e.target.checked })}
                  />
                  इसे मुख्य होमपेज (/) पर भी प्रमुखता से दिखाएँ
                </label>
                <button
                  type="submit"
                  disabled={actLoading}
                  className="w-full py-3 bg-[#C84B31] hover:bg-[#a93b24] text-white font-bold rounded transition"
                >
                  {actLoading ? "अपलोड हो रहा है..." : "+ कार्य रिपोर्ट प्रकाशित करें"}
                </button>
              </form>
            </div>
            <div className="lg:col-span-7 bg-white p-6 rounded-xl border border-stone-200 shadow-sm space-y-4">
              <h2 className="text-lg font-extrabold text-stone-900 border-b pb-3">
                सभी कार्य (किसी भी कार्य के सामने सीधे फोटो जोड़ें या बदलें)
              </h2>
              <div className="space-y-4 max-h-[680px] overflow-y-auto pr-1">
                {activities.map((act) => (
                  <div
                    key={act.id}
                    className="border border-stone-200 rounded-lg p-3.5 flex flex-col sm:flex-row justify-between gap-4 bg-[#FAF9F6]"
                  >
                    <div className="flex gap-3.5">
                      {act.photo_url ? (
                        <img
                          src={act.photo_url}
                          alt={act.title}
                          className="w-24 h-20 rounded object-cover border shrink-0"
                        />
                      ) : (
                        <div className="w-24 h-20 rounded border-2 border-dashed border-stone-300 flex items-center justify-center text-[10px] text-stone-500 text-center p-1 shrink-0">
                          No Photo
                        </div>
                      )}
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-[10px] font-bold bg-[#2D6A4F] text-white px-2 py-0.5 rounded">
                            {act.category}
                          </span>
                          <span className="text-[11px] font-mono text-stone-600 font-bold">
                            📅 {act.activity_date}
                          </span>
                        </div>
                        <h3 className="font-extrabold text-sm text-stone-900">{act.title}</h3>
                        <p className="text-[11px] text-[#C84B31] font-semibold">📍 {act.location}</p>
                        <p className="text-xs text-stone-600 line-clamp-2">{act.description}</p>
                      </div>
                    </div>
                    <div className="flex flex-row sm:flex-col items-end justify-between gap-2 shrink-0">
                      <label className="cursor-pointer px-2.5 py-1.5 bg-stone-900 hover:bg-stone-700 text-white text-[11px] font-bold rounded text-center">
                        {uploadingId === act.id
                          ? "Uploading..."
                          : act.photo_url
                          ? "📷 फोटो बदलें"
                          : "📷 फोटो जोड़ें"}
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => handleQuickPhotoUpload(act.id, e.target.files?.[0])}
                        />
                      </label>
                      <button
                        onClick={() => handleDeleteActivity(act.id)}
                        className="text-xs text-red-700 hover:underline font-bold"
                      >
                        हटाएँ
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
        {/* TAB: NEWS & MEDIA */}
        {activeTab === "news" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-5 bg-white p-6 rounded-xl border border-stone-200 shadow-sm">
              <h2 className="text-lg font-extrabold text-stone-900 border-b pb-3 mb-4">
                नया समाचार / अखबार कटिंग / वीडियो लिंक जोड़ें
              </h2>
              <form onSubmit={handleAddNews} className="space-y-3 text-xs">
                <div>
                  <label className="block font-bold mb-1">समाचार शीर्षक / Headline *</label>
                  <input
                    required
                    type="text"
                    className="w-full border rounded p-2"
                    value={newsForm.headline}
                    onChange={(e) => setNewsForm({ ...newsForm, headline: e.target.value })}
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block font-bold mb-1">प्रकार *</label>
                    <select
                      className="w-full border rounded p-2"
                      value={newsForm.media_type}
                      onChange={(e) => setNewsForm({ ...newsForm, media_type: e.target.value })}
                    >
                      <option value="Press / Newspaper">Press / Newspaper</option>
                      <option value="Ground Video / Social">Ground Video / Social</option>
                      <option value="Official Announcement">Official Announcement</option>
                    </select>
                  </div>
                  <div>
                    <label className="block font-bold mb-1">तारीख *</label>
                    <input
                      required
                      type="date"
                      className="w-full border rounded p-2"
                      value={newsForm.published_date}
                      onChange={(e) => setNewsForm({ ...newsForm, published_date: e.target.value })}
                    />
                  </div>
                </div>
                <div>
                  <label className="block font-bold mb-1">अखबार / चैनल (उदा. दैनिक भास्कर)</label>
                  <input
                    type="text"
                    className="w-full border rounded p-2"
                    value={newsForm.source_name}
                    onChange={(e) => setNewsForm({ ...newsForm, source_name: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block font-bold mb-1">अखबार कटिंग / फोटो अपलोड करें</label>
                  <input
                    type="file"
                    accept="image/*"
                    className="w-full border rounded p-2"
                    onChange={(e) => setNewsFile(e.target.files?.[0] || null)}
                  />
                </div>
                <div>
                  <label className="block font-bold mb-1">YouTube / वीडियो लिंक (वैकल्पिक)</label>
                  <input
                    type="url"
                    placeholder="https://youtube.com/..."
                    className="w-full border rounded p-2"
                    value={newsForm.external_link}
                    onChange={(e) => setNewsForm({ ...newsForm, external_link: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block font-bold mb-1">संक्षिप्त विवरण *</label>
                  <textarea
                    required
                    rows={3}
                    className="w-full border rounded p-2"
                    value={newsForm.summary}
                    onChange={(e) => setNewsForm({ ...newsForm, summary: e.target.value })}
                  />
                </div>
                <button
                  type="submit"
                  disabled={newsLoading}
                  className="w-full py-3 bg-[#2D6A4F] text-white font-bold rounded"
                >
                  {newsLoading ? "प्रकाशित हो रहा है..." : "+ समाचार / वीडियो प्रकाशित करें"}
                </button>
              </form>
            </div>
            <div className="lg:col-span-7 bg-white p-6 rounded-xl border border-stone-200 shadow-sm space-y-3">
              <h2 className="text-lg font-extrabold border-b pb-3">प्रकाशित समाचार एवं मीडिया</h2>
              {newsList.map((n) => (
                <div key={n.id} className="border rounded-lg p-3 flex justify-between gap-3 bg-[#FAF9F6]">
                  <div className="flex gap-3">
                    {n.image_url && (
                      <img src={n.image_url} alt={n.headline} className="w-20 h-16 object-cover rounded border" />
                    )}
                    <div>
                      <span className="text-[10px] font-bold bg-amber-100 text-amber-900 px-2 py-0.5 rounded">
                        {n.media_type} • {n.published_date}
                      </span>
                      <p className="font-bold text-sm mt-1">{n.headline}</p>
                      <p className="text-xs text-stone-600 line-clamp-2">{n.summary}</p>
                    </div>
                  </div>
                  <button onClick={() => handleDeleteNews(n.id)} className="text-xs text-red-700 font-bold">
                    हटाएँ
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
        {/* TAB: TEAM & LEADERSHIP */}
        {activeTab === "team" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-5 bg-white p-6 rounded-xl border border-stone-200 shadow-sm">
              <h2 className="text-lg font-extrabold text-stone-900 border-b pb-3 mb-4">
                नया पदाधिकारी / टीम सदस्य जोड़ें
              </h2>
              <form onSubmit={handleAddMember} className="space-y-3.5 text-xs">
                <div>
                  <label className="block font-bold mb-1">पूरा नाम *</label>
                  <input
                    required
                    type="text"
                    className="w-full border rounded p-2.5"
                    value={memberForm.full_name}
                    onChange={(e) => setMemberForm({ ...memberForm, full_name: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block font-bold mb-1">पद / Designation *</label>
                  <input
                    required
                    type="text"
                    className="w-full border rounded p-2.5"
                    value={memberForm.designation}
                    onChange={(e) => setMemberForm({ ...memberForm, designation: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block font-bold mb-1">फोटो अपलोड करें *</label>
                  <input
                    required
                    type="file"
                    accept="image/*"
                    className="w-full border rounded p-2"
                    onChange={(e) => setPhotoFile(e.target.files?.[0] || null)}
                  />
                </div>
                <div>
                  <label className="block font-bold mb-1">क्रम संख्या</label>
                  <input
                    type="number"
                    min="1"
                    className="w-full border rounded p-2.5"
                    value={memberForm.display_order}
                    onChange={(e) => setMemberForm({ ...memberForm, display_order: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block font-bold mb-1">संक्षिप्त परिचय</label>
                  <textarea
                    rows={3}
                    className="w-full border rounded p-2.5"
                    value={memberForm.bio}
                    onChange={(e) => setMemberForm({ ...memberForm, bio: e.target.value })}
                  />
                </div>
                <button
                  type="submit"
                  disabled={teamLoading}
                  className="w-full py-3 bg-[#2D6A4F] text-white font-bold rounded"
                >
                  {teamLoading ? "अपलोड हो रहा है..." : "+ सदस्य प्रकाशित करें"}
                </button>
              </form>
            </div>
            <div className="lg:col-span-7 bg-white p-6 rounded-xl border border-stone-200 shadow-sm space-y-4">
              <h2 className="text-lg font-extrabold border-b pb-3">वर्तमान पदाधिकारी</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {teamList.map((m) => (
                  <div key={m.id} className="border rounded-lg p-3 flex items-center justify-between gap-3 bg-[#FAF9F6]">
                    <div className="flex items-center gap-3">
                      {m.photo_url && (
                        <img src={m.photo_url} alt={m.full_name} className="w-14 h-14 rounded-full object-cover border" />
                      )}
                      <div>
                        <p className="font-bold text-sm">{m.full_name}</p>
                        <p className="text-xs text-[#C84B31] font-semibold">{m.designation}</p>
                      </div>
                    </div>
                    <button onClick={() => handleDeleteMember(m.id)} className="text-xs text-red-700 font-bold">
                      हटाएँ
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
        {/* TAB: RESCUE MANAGER */}
        {activeTab === "rescues" && (
          <div className="bg-white rounded-xl border border-stone-200 shadow-sm overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-stone-100 uppercase border-b">
                <tr>
                  <th className="p-3">Ticket</th>
                  <th className="p-3">Animal & Injury</th>
                  <th className="p-3">Location</th>
                  <th className="p-3">Reporter</th>
                  <th className="p-3">Status</th>
                  <th className="p-3">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {rescues.map((r) => (
                  <tr key={r.id}>
                    <td className="p-3 font-mono font-bold text-[#C84B31]">{r.ticket_code}</td>
                    <td className="p-3">
                      <p className="font-bold">{r.animal_type}</p>
                      <p className="text-stone-600">{r.injury_description}</p>
                    </td>
                    <td className="p-3">{r.location_text}</td>
                    <td className="p-3">
                      <p className="font-semibold">{r.reporter_name}</p>
                      <p className="font-mono">{r.reporter_phone}</p>
                    </td>
                    <td className="p-3 font-bold">{r.status}</td>
                    <td className="p-3">
                      <select
                        value={r.status}
                        onChange={(e) => updateRescueStatus(r.id, e.target.value)}
                        className="border rounded p-1.5 font-semibold"
                      >
                        <option value="Pending">Pending</option>
                        <option value="Assigned">Assigned</option>
                        <option value="In Treatment">In Treatment</option>
                        <option value="Resolved">Resolved</option>
                        <option value="Closed">Closed</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {/* TAB: DONATIONS */}
        {activeTab === "donations" && (
          <div className="bg-white rounded-xl border border-stone-200 shadow-sm overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-stone-100 uppercase border-b">
                <tr>
                  <th className="p-3">Donor</th>
                  <th className="p-3">Amount</th>
                  <th className="p-3">UTR</th>
                  <th className="p-3">Status</th>
                  <th className="p-3">80G</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {donations.map((d) => (
                  <tr key={d.id}>
                    <td className="p-3 font-bold">{d.donor_name}</td>
                    <td className="p-3 font-extrabold">₹{d.amount}</td>
                    <td className="p-3 font-mono">{d.utr_transaction_id}</td>
                    <td className="p-3 font-bold">{d.payment_status}</td>
                    <td className="p-3">
                      {d.payment_status !== "Verified" ? (
                        <button onClick={() => verifyDonation(d)} className="px-3 py-1 bg-[#2D6A4F] text-white font-bold rounded">
                          ✓ Verify
                        </button>
                      ) : (
                        <button onClick={() => setSelectedReceipt(d)} className="px-3 py-1 bg-stone-900 text-white font-bold rounded">
                          🖨 Print 80G
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {/* TAB: STUDENTS */}
        {activeTab === "students" && (
          <div className="bg-white rounded-xl border border-stone-200 shadow-sm overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-stone-100 uppercase border-b">
                <tr>
                  <th className="p-3">Enrollment</th>
                  <th className="p-3">Student</th>
                  <th className="p-3">Phone</th>
                  <th className="p-3">Course</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {students.map((s) => (
                  <tr key={s.id}>
                    <td className="p-3 font-mono font-bold">{s.enrollment_no}</td>
                    <td className="p-3 font-bold">{s.student_name}</td>
                    <td className="p-3 font-mono">{s.phone}</td>
                    <td className="p-3">{s.course_name}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {/* TAB: CSR */}
        {activeTab === "csr" && (
          <div className="bg-white rounded-xl border border-stone-200 shadow-sm overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-stone-100 uppercase border-b">
                <tr>
                  <th className="p-3">Company</th>
                  <th className="p-3">Contact</th>
                  <th className="p-3">Phone / Email</th>
                  <th className="p-3">Message</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {csrList.map((c) => (
                  <tr key={c.id}>
                    <td className="p-3 font-bold">{c.company_name}</td>
                    <td className="p-3">{c.contact_person}</td>
                    <td className="p-3">{c.phone} | {c.corporate_email}</td>
                    <td className="p-3">{c.message}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>
      {selectedReceipt && (
        <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4 print:static print:bg-white print:p-0">
          <div className="bg-white max-w-2xl w-full p-8 rounded-xl border-2 border-stone-800 space-y-5">
            <div className="flex items-center gap-3 border-b-2 border-[#C84B31] pb-4">
              <img src="/images/sif-logo.png" alt="SIF Logo" className="h-12 w-auto object-contain" />
              <div>
                <h2 className="text-xl font-extrabold">{FOUNDATION_CONFIG.name}</h2>
                <p className="text-xs text-stone-600">{FOUNDATION_CONFIG.address}</p>
              </div>
            </div>
            <p className="text-sm">
              Received <strong>₹{selectedReceipt.amount}</strong> from <strong>{selectedReceipt.donor_name}</strong> (Receipt: {selectedReceipt.receipt_number}).
            </p>
            <div className="flex justify-end gap-3 print:hidden">
              <button onClick={() => window.print()} className="px-4 py-2 bg-[#2D6A4F] text-white text-xs font-bold rounded">
                🖨 Print / Save PDF
              </button>
              <button onClick={() => setSelectedReceipt(null)} className="px-4 py-2 border text-xs font-bold rounded">
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
