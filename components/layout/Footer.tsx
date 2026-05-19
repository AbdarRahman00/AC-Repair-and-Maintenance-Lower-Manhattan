import Link from "next/link";
import { Phone, Mail, MapPin, Clock, Award, Star, ShieldCheck } from "lucide-react";
import { servicesData } from "@/lib/servicesData";

export default function Footer() {
  const services = Object.values(servicesData).slice(0, 8); // Display first 8 services in footer
  
  return (
    <footer className="bg-slate-950 text-slate-200 border-t border-slate-900 pt-16 pb-24 md:pb-12">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {/* Column 1: Brand & Bio */}
        <div className="flex flex-col gap-6">
          <div className="flex flex-col">
            <span className="text-xl font-extrabold text-white tracking-tight">AC REPAIR & MAINTENANCE</span>
            <span className="text-xs font-bold text-sky-400 tracking-widest uppercase">Lower Manhattan NYC</span>
          </div>
          <p className="text-sm text-slate-400 leading-relaxed">
            Lower Manhattan&apos;s leading local HVAC specialists. Providing certified emergency air conditioning repairs, preventative tune-ups, PTAC wall sleeve retrofits, and comprehensive furnace heating services for local homes, lofts, and businesses since 2012.
          </p>
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <Award className="w-5 h-5 text-orange-500" />
              <span className="text-xs font-semibold text-slate-300">4.4 Star Google Rated Local Authority</span>
            </div>
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-4 h-4 ${
                    i < 4 ? "fill-orange-500 text-orange-500" : "fill-transparent text-slate-500"
                  }`}
                />
              ))}
              <span className="text-xs text-slate-400 ml-1.5">(4.4 Rating)</span>
            </div>
          </div>
        </div>

        {/* Column 2: Key HVAC Services */}
        <div className="flex flex-col gap-6">
          <h3 className="text-sm font-extrabold uppercase tracking-wider text-white border-l-2 border-sky-500 pl-3">
            Key HVAC Services
          </h3>
          <ul className="grid grid-cols-1 gap-2.5 text-sm">
            {services.map((service) => (
              <li key={service.slug}>
                <Link
                  href={`/services/${service.slug}`}
                  className="text-slate-400 hover:text-white transition-colors hover:underline flex items-center gap-1.5"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-sky-500"></span>
                  {service.title}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/services" className="text-sky-400 hover:text-sky-300 transition-colors font-bold text-xs uppercase tracking-wider">
                All 15 Services &rarr;
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 3: Contact Details & Map Embed */}
        <div className="flex flex-col gap-6">
          <h3 className="text-sm font-extrabold uppercase tracking-wider text-white border-l-2 border-sky-500 pl-3">
            Contact Dispatch
          </h3>
          <ul className="flex flex-col gap-4 text-sm text-slate-400">
            <li className="flex gap-3">
              <Phone className="w-5 h-5 text-orange-500 shrink-0 mt-0.5" />
              <div className="flex flex-col">
                <span className="text-slate-500 text-xs">24/7 Phone Line</span>
                <a href="tel:(646) 921-4202" className="text-white hover:text-orange-500 font-bold transition-colors text-base">
                  (646) 921-4202
                </a>
              </div>
            </li>
            <li className="flex gap-3">
              <MapPin className="w-5 h-5 text-sky-500 shrink-0 mt-0.5" />
              <div className="flex flex-col">
                <span className="text-slate-500 text-xs">Headquarters</span>
                <span className="text-slate-300 font-medium">
                  240 Mott St, New York, NY 10012
                </span>
              </div>
            </li>
            <li className="flex gap-3">
              <Clock className="w-5 h-5 text-sky-500 shrink-0 mt-0.5" />
              <div className="flex flex-col">
                <span className="text-slate-500 text-xs">Hours of Operation</span>
                <span className="text-slate-300 font-medium">Open 24 Hours / 7 Days</span>
                <span className="text-orange-400 text-xs font-semibold mt-0.5">Emergency Same-Day Response</span>
              </div>
            </li>
          </ul>
        </div>

        {/* Column 4: Local NYC Office Map */}
        <div className="flex flex-col gap-6">
          <h3 className="text-sm font-extrabold uppercase tracking-wider text-white border-l-2 border-sky-500 pl-3">
            Service Location
          </h3>
          <div className="rounded-xl overflow-hidden border border-slate-800 shadow-md h-[180px] bg-slate-900 relative">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3023.23820202976!2d-73.9972322!3d40.723145!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c2598be5b07897%3A0xb3d551608665ea8a!2s240%20Mott%20St%2C%20New%20York%2C%20NY%2010012!5e0!3m2!1sen!2sus!4v1716120000000!5m2!1sen!2sus"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Google Map of AC Repair and Maintenance Lower Manhattan"
              className="absolute inset-0 opacity-80 hover:opacity-100 transition-opacity"
            ></iframe>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-slate-500 justify-center">
            <ShieldCheck className="w-4 h-4 text-sky-500" />
            <span>Serving all neighborhoods in Lower Manhattan</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 mt-16 pt-8 border-t border-slate-900 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
        <p>&copy; {new Date().getFullYear()} AC Repair and Maintenance Lower Manhattan. All rights reserved.</p>
        <div className="flex gap-6">
          <Link href="/services" className="hover:text-slate-300">Sitemap Services</Link>
          <Link href="/contact" className="hover:text-slate-300">Request Inspection</Link>
          <a href="tel:(646) 921-4202" className="hover:text-slate-300 font-bold text-sky-500">(646) 921-4202</a>
        </div>
      </div>
    </footer>
  );
}
