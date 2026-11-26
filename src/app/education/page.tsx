"use client";
import React, { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { createClient } from "@/lib/supabase/client";
import { FOUNDATION_CONFIG } from "@/config/foundation";
const COURSES = [
  {
    code: "CCC",
    icon: "💻",
    badgeBg: "bg-emerald-50 text-[#2D6A4F] border-emerald-200",
    titleHi: "Course on Computer Concepts (CCC)",
    titleEn: "Course on Computer Concepts (CCC)",
    duration: "3 Months",
    descHi:
      "कंप्यूटर की बुनियादी समझ, LibreOffice/MS Office, इंटरनेट, डिजिटल वित्तीय सेवाएँ एवं सरकारी परीक्षाओं हेतु तैयारी।",
    descEn:
      "Fundamental computer concepts, LibreOffice/MS Office, internet literacy, and preparation for government exams.",
  },
  {
    code: "ADCA",
    icon: "🖥️",
    badgeBg: "bg-orange-50 text-[#C84B31] border-orange-200",
    titleHi: "Advance Diploma in Computer Applications (ADCA)",
    titleEn: "Advance Diploma in Computer Applications (ADCA)",
    duration: "12 Months",
    descHi:
      "ऑफिस ऑटोमेशन, एकाउंटिंग बेसिक्स, ग्राफिक डिज़ाइनिंग परिचय, वेब टेक्नोलॉजी और व्यावहारिक प्रोजेक्ट कार्य।",
    descEn:
      "Office automation, accounting fundamentals, graphic design basics, web technology, and practical project work.",
  },
  {
    code: "SPOKEN-ENG",
    icon: "🗣️",
    badgeBg: "bg-amber-50 text-amber-800 border-amber-200",
    titleHi: "Spoken English & Interview Preparation",
    titleEn: "Spoken English & Interview Preparation",
    duration: "2 Months",
    descHi:
      "ग्रामीण युवाओं में आत्मविश्वास बढ़ाने के लिए अंग्रेजी संवाद कौशल, बायोडाटा निर्माण और साक्षात्कार अभ्यास।",
    descEn:
      "English communication skills, resume building, and interview readiness to boost confidence among rural youth.",
  },
  {
    code: "DIGITAL-LIT",
    icon: "🌐",
    badgeBg: "bg-stone-100 text-stone-800 border-stone-300",
    titleHi: "निःशुल्क डिजिटल साक्षरता अभियान (Free Computer Education)",
    titleEn: "Free Digital Literacy & Cyber Awareness Drive",
    duration: "Workshop / Batch",
    descHi:
      "आर्थिक रूप से कमजोर विद्यार्थियों और बालिकाओं के लिए निःशुल्क कंप्यूटर जागरूकता एवं ऑनलाइन नागरिक सेवाओं की समझ।",
    descEn:
      "Free computer awareness and digital citizen service training for underprivileged students and rural girls.",
  },
];
export default function EducationPortalPage() {
  const supabase = createClient();
  const [lang, setLang] = useState<"hi" | "en">("hi");
  const [loading, setLoading] = useState(false);
  const [enrollmentNo, setEnrollmentNo] = useState<string | null>(null);
  const [form, setForm] = useState({
    student_name: "",
    father_name: "",
    phone: "",
    course_name: "CCC (3 Months)",
    batch_timing: "Morning (08:00 AM - 10:00 AM)",
    address: "",
  });
  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const generatedEnroll = `VCI-${new Date().getFullYear()}-${Math.floor(
      1000 + Math.random() * 9000
    )}`;
    const { error } = await supabase.from("education_students").insert([
      {
        enrollment_no: generatedEnroll,
        student_name: form.student_name,
        father_name: form.father_name,
        phone: form.phone,
        course_name: form.course_name,
        batch_timing: form.batch_timing,
        certificate_status: "Enrolled",
      },
    ]);
    setLoading(false);
    if (error) {
      alert(`त्रुटि: ${error.message}`);
      return;
    }
    setEnrollmentNo(generatedEnroll);
  };
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-stone-900">
      <Navbar
        lang={lang}
        setLang={setLang}
        onOpenDonate={() => (window.location.href = "/donate?purpose=education")}
        onOpenRescue={() => (window.location.href = "/rescue")}
      />
      {/* Header Banner */}
      <section className="bg-[#1F2421] text-white py-14 px-4 border-b-4 border-[#2D6A4F]">
        <div className="max-w-6xl mx-auto">
          <span className="inline-block bg-[#2D6A4F] text-white text-xs font-bold px-3 py-1 rounded uppercase tracking-wider">
            {lang === "hi"
              ? "विभाग D • शिक्षा एवं कौशल विकास पोर्टल"
              : "Department D • Education & Skill Portal"}
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold mt-2">
            {lang === "hi"
              ? "Vishuna Computer Institute & निःशुल्क कंप्यूटर शिक्षा"
              : "Vishuna Computer Institute & Free Computer Education"}
          </h1>
          <p className="text-stone-300 mt-3 max-w-3xl text-sm sm:text-base">
            {lang === "hi"
              ? "गुरुद्वारा रोड, पड़रिया तुला (लखीमपुर खीरी) स्थित प्रशिक्षण केंद्र के सहयोग से ग्रामीण विद्यार्थियों को व्यावहारिक कंप्यूटर शिक्षा और रोजगारपरक कौशल प्रदान करना।"
              : "Delivering practical computer education and employability skills to rural youth in Padariya Tula (Lakhimpur Kheri) in collaboration with Vishuna Computer Institute."}
          </p>
        </div>
      </section>
      <main className="max-w-6xl mx-auto py-12 px-4 space-y-12">
        {/* Section 1: Courses & Training with Icons */}
        <section id="courses">
          <h2 className="text-2xl font-extrabold text-stone-900 border-l-4 border-[#C84B31] pl-3 mb-6">
            {lang === "hi"
              ? "प्रमुख पाठ्यक्रम एवं प्रशिक्षण (Courses & Training)"
              : "Courses & Skill Training Programs"}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {COURSES.map((course) => (
              <div
                key={course.code}
                className="bg-white p-6 rounded-xl border border-stone-200 shadow-sm hover:border-stone-300 transition space-y-3"
              >
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`w-10 h-10 rounded-lg border flex items-center justify-center text-xl ${course.badgeBg}`}
                    >
                      {course.icon}
                    </span>
                    <span className="bg-stone-900 text-white text-xs font-mono font-bold px-2.5 py-0.5 rounded">
                      {course.code}
                    </span>
                  </div>
                  <span className="text-xs font-semibold text-[#2D6A4F]">
                    Duration: {course.duration}
                  </span>
                </div>
                <h3 className="text-lg font-extrabold text-stone-900">
                  {lang === "hi" ? course.titleHi : course.titleEn}
                </h3>
                <p className="text-sm text-stone-600 leading-relaxed">
                  {lang === "hi" ? course.descHi : course.descEn}
                </p>
              </div>
            ))}
          </div>
        </section>
        {/* Section 2: Student Registration Form & Info */}
        <section id="register" className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-xl border border-stone-200 shadow-sm">
            {enrollmentNo ? (
              <div className="py-8 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-green-100 text-[#2D6A4F] flex items-center justify-center text-3xl mx-auto font-bold">
                  🎓
                </div>
                <h3 className="text-2xl font-extrabold text-[#2D6A4F]">
                  {lang === "hi"
                    ? "विद्यार्थी पंजीकरण सफल रहा!"
                    : "Student Registration Completed!"}
                </h3>
                <div className="bg-[#FAF9F6] border-2 border-dashed border-[#2D6A4F] p-4 rounded-lg max-w-sm mx-auto">
                  <p className="text-xs font-bold text-stone-500 uppercase">Enrollment Number</p>
                  <p className="text-2xl font-mono font-extrabold text-stone-900 mt-1">
                    {enrollmentNo}
                  </p>
                </div>
                <p className="text-sm text-stone-600 max-w-md mx-auto">
                  कृपया इस पंजीकरण संख्या को सुरक्षित रखें। बैच समय की पुष्टि के लिए आप{" "}
                  <strong>{FOUNDATION_CONFIG.contact.phone}</strong> पर संपर्क कर सकते हैं।
                </p>
                <button
                  onClick={() => {
                    setEnrollmentNo(null);
                    setForm({
                      student_name: "",
                      father_name: "",
                      phone: "",
                      course_name: "CCC (3 Months)",
                      batch_timing: "Morning (08:00 AM - 10:00 AM)",
                      address: "",
                    });
                  }}
                  className="px-5 py-2 bg-stone-900 text-white text-xs font-bold rounded-md"
                >
                  नया विद्यार्थी पंजीकृत करें
                </button>
              </div>
            ) : (
              <form onSubmit={handleRegister} className="space-y-4 text-sm">
                <h2 className="text-xl font-extrabold text-stone-900 border-b pb-3">
                  {lang === "hi"
                    ? "ऑनलाइन विद्यार्थी पंजीकरण (Student Registration)"
                    : "Online Student Registration"}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-stone-700 mb-1">
                      विद्यार्थी का पूरा नाम / Student Name *
                    </label>
                    <input
                      required
                      type="text"
                      className="w-full border border-stone-300 rounded-md p-2.5"
                      value={form.student_name}
                      onChange={(e) => setForm({ ...form, student_name: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-stone-700 mb-1">
                      पिता / अभिभावक का नाम / Father Name *
                    </label>
                    <input
                      required
                      type="text"
                      className="w-full border border-stone-300 rounded-md p-2.5"
                      value={form.father_name}
                      onChange={(e) => setForm({ ...form, father_name: e.target.value })}
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-stone-700 mb-1">
                      मोबाइल नंबर / Phone *
                    </label>
                    <input
                      required
                      type="tel"
                      className="w-full border border-stone-300 rounded-md p-2.5"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-stone-700 mb-1">
                      कोर्स चुनें / Select Course *
                    </label>
                    <select
                      className="w-full border border-stone-300 rounded-md p-2.5"
                      value={form.course_name}
                      onChange={(e) => setForm({ ...form, course_name: e.target.value })}
                    >
                      <option value="CCC (3 Months)">CCC (3 Months)</option>
                      <option value="ADCA (12 Months)">ADCA (12 Months)</option>
                      <option value="Spoken English & Interview (2 Months)">
                        Spoken English & Interview (2 Months)
                      </option>
                      <option value="Free Digital Literacy Batch">
                        Free Digital Literacy Batch
                      </option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">
                    पसंदीदा बैच समय / Preferred Batch Timing
                  </label>
                  <select
                    className="w-full border border-stone-300 rounded-md p-2.5"
                    value={form.batch_timing}
                    onChange={(e) => setForm({ ...form, batch_timing: e.target.value })}
                  >
                    <option value="Morning (08:00 AM - 10:00 AM)">Morning (08:00 AM - 10:00 AM)</option>
                    <option value="Day (11:00 AM - 01:00 PM)">Day (11:00 AM - 01:00 PM)</option>
                    <option value="Evening (03:00 PM - 05:00 PM)">Evening (03:00 PM - 05:00 PM)</option>
                  </select>
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 bg-[#2D6A4F] hover:bg-[#22523c] text-white font-bold rounded-md transition"
                >
                  {loading ? "पंजीकरण हो रहा है..." : "पंजीकरण सबमिट करें"}
                </button>
              </form>
            )}
          </div>
          {/* Right 5 Columns: Center Info & Transparency */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white p-6 rounded-xl border border-stone-200 shadow-sm space-y-3">
              <span className="text-xs font-bold text-[#C84B31] uppercase">Training Center</span>
              <h3 className="text-lg font-extrabold">Vishuna Computer Institute</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                <strong>स्थान:</strong> गुरुद्वारा रोड, पड़रिया तुला, बिजुआ, लखीमपुर खीरी (उ.प्र.) - 262901
              </p>
              <p className="text-xs text-stone-600 leading-relaxed">
                <strong>संपर्क:</strong> {FOUNDATION_CONFIG.contact.phone}
              </p>
              <div className="pt-2">
                <Link
                  href="/donate?purpose=education"
                  className="inline-block w-full text-center py-2.5 bg-[#C84B31] text-white text-xs font-bold rounded-md hover:bg-[#a93b24]"
                >
                  ग्रामीण शिक्षा हेतु सहयोग करें →
                </Link>
              </div>
            </div>
            <div className="bg-amber-50 border border-amber-200 p-5 rounded-xl text-xs text-amber-900 space-y-1.5">
              <p className="font-bold">प्रमाणपत्र एवं सत्यापन नीति:</p>
              <p>
                प्रशिक्षण पूर्ण करने वाले विद्यार्थियों का रिकॉर्ड Admin पोर्टल पर सुरक्षित रहता है, जिससे भविष्य में उनके प्रमाणपत्र का ऑनलाइन सत्यापन किया जा सके।
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
