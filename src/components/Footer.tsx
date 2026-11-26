import Link from "next/link";
import { FOUNDATION_CONFIG } from "@/config/foundation";
export default function Footer() {
  const { legal, contact, social, googleMapsUrl } = FOUNDATION_CONFIG;
  return (
    <footer className="bg-[#1F2421] text-stone-300 pt-14 pb-8 px-4 border-t-4 border-[#C84B31] print:hidden">
      <div className="max-w-7xl mx-auto">
        {/* Top Row: Organization Identity & Social Bar */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 pb-8 border-b border-stone-700">
          <div>
            <div className="flex items-center gap-3">
              <span className="w-9 h-9 rounded-full bg-[#C84B31] text-white flex items-center justify-center font-extrabold text-sm">
                SIF
              </span>
              <div>
                <h3 className="text-white font-extrabold text-lg leading-tight">
                  {FOUNDATION_CONFIG.name}
                </h3>
                <p className="text-xs text-stone-400">
                  {legal.registrationType} • Reg. Date: {legal.registrationDate}
                </p>
              </div>
            </div>
            <p className="text-xs text-stone-300 mt-3 max-w-xl">
              {FOUNDATION_CONFIG.address}{" "}
              <a
                href={googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-amber-300 hover:underline font-semibold ml-1"
              >
                (📍 Google Maps)
              </a>
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
            <a
              href={social.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-2 rounded bg-red-700 hover:bg-red-600 text-white transition"
            >
              YouTube
            </a>
            <a
              href={social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-2 rounded bg-pink-700 hover:bg-pink-600 text-white transition"
            >
              Instagram
            </a>
            <a
              href={social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-2 rounded bg-blue-700 hover:bg-blue-600 text-white transition"
            >
              Facebook
            </a>
          </div>
        </div>
        {/* Middle Row: 5 Goonj-Style Structured Columns */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8 py-10 border-b border-stone-700 text-xs">
          {/* Column 1: SINUX INDIA FOUNDATION */}
          <div>
            <h4 className="text-white font-extrabold uppercase tracking-wider mb-3">
              Sinux India Foundation
            </h4>
            <ul className="space-y-2 text-stone-300">
              <li><Link href="/about#mission" className="hover:text-white">Our Mission & Vision</Link></li>
              <li><Link href="/about#founder" className="hover:text-white">Founder & Leadership</Link></li>
              <li><Link href="/about#journey" className="hover:text-white">Our Journey</Link></li>
              <li><Link href="/our-work" className="hover:text-white">Our Initiatives (6 Pillars)</Link></li>
              <li><Link href="/our-work#jeevsathi" className="hover:text-white">JeevSathi Project</Link></li>
            </ul>
          </div>
          {/* Column 2: GOVERNANCE & REPORTS */}
          <div>
            <h4 className="text-white font-extrabold uppercase tracking-wider mb-3">
              Governance & Reports
            </h4>
            <ul className="space-y-2 text-stone-300">
              <li><Link href="/about#legal" className="hover:text-white">Registration & Legal Details</Link></li>
              <li><Link href="/transparency#certs" className="hover:text-white">12A & 80G Certificates</Link></li>
              <li><Link href="/transparency#reports" className="hover:text-white">Annual Reports</Link></li>
              <li><Link href="/transparency#reports" className="hover:text-white">Financial & Audit Statements</Link></li>
              <li><Link href="/contact" className="hover:text-white">Contact Office</Link></li>
            </ul>
          </div>
          {/* Column 3: GET INVOLVED */}
          <div>
            <h4 className="text-white font-extrabold uppercase tracking-wider mb-3">
              Get Involved
            </h4>
            <ul className="space-y-2 text-stone-300">
              <li><Link href="/donate" className="hover:text-white">Individual Contribution (UPI)</Link></li>
              <li><Link href="/csr" className="hover:text-white">Corporates & CSR</Link></li>
              <li><Link href="/education" className="hover:text-white">Vishuna Computer Institute</Link></li>
              <li><Link href="/health-mission" className="hover:text-white">Health & Eye Camps</Link></li>
              <li><Link href="/rescue" className="hover:text-white">Animal Rescue SOS</Link></li>
            </ul>
          </div>
          {/* Column 4: UPDATES & PORTALS */}
          <div>
            <h4 className="text-white font-extrabold uppercase tracking-wider mb-3">
              Updates & Portals
            </h4>
            <ul className="space-y-2 text-stone-300">
              <li><Link href="/transparency#gallery" className="hover:text-white">Ground Media & Gallery</Link></li>
              <li><Link href="/contact" className="hover:text-white">Volunteer / Go-Sevak Join</Link></li>
              <li><Link href="/education#register" className="hover:text-white">Student Registration</Link></li>
              <li><Link href="/login" className="text-amber-300 hover:underline font-semibold">Staff / Admin Login</Link></li>
            </ul>
          </div>
          {/* Column 5: OFFICIAL COMPLIANCE */}
          <div className="col-span-2 sm:col-span-1">
            <h4 className="text-white font-extrabold uppercase tracking-wider mb-3">
              Statutory Credentials
            </h4>
            <ul className="space-y-1.5 font-mono text-[11px] text-stone-300">
              <li>CIN: {legal.cin}</li>
              <li>PAN: {legal.pan}</li>
              <li>12A: {legal.reg12A}</li>
              <li>80G: {legal.reg80G}</li>
              <li>Darpan: {legal.ngoDarpan}</li>
              <li className="text-amber-300">CSR-1: {legal.csr1}</li>
              <li className="pt-1 font-sans">Helpline: {contact.phone}</li>
              <li className="font-sans break-all">{contact.email}</li>
            </ul>
          </div>
        </div>
        {/* Bottom Copyright & Zero-Fabrication Notice */}
        <div className="pt-6 flex flex-col sm:flex-row justify-between items-center text-xs text-stone-400 gap-2">
          <p>© 2026 {FOUNDATION_CONFIG.name}. All Rights Reserved.</p>
          <p>Zero-Fabrication Policy: केवल प्रमाणित और वास्तविक कार्य ही प्रकाशित किए जाते हैं।</p>
        </div>
      </div>
    </footer>
  );
}
