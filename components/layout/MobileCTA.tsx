"use client";

import Link from "next/link";
import { Phone, Calendar } from "lucide-react";

export default function MobileCTA() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-white border-t border-slate-200 shadow-[0_-4px_20px_rgba(15,23,42,0.1)] px-4 py-3 flex gap-3 items-center">
      <a
        href="tel:(646) 921-4202"
        className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-bold py-3 px-4 rounded-xl shadow-md transition-all active:scale-95 text-center text-sm"
      >
        <Phone className="w-5 h-5 animate-pulse" />
        <span>CALL NOW</span>
      </a>
      <Link
        href="/contact"
        className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-sky-600 to-sky-700 hover:from-sky-700 hover:to-sky-800 text-white font-bold py-3 px-4 rounded-xl shadow-md transition-all active:scale-95 text-center text-sm"
      >
        <Calendar className="w-5 h-5" />
        <span>BOOK ONLINE</span>
      </Link>
    </div>
  );
}
