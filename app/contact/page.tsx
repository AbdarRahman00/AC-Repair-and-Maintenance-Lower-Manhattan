import { Phone, MapPin, Clock, ShieldCheck } from "lucide-react";
import ContactForm from "@/components/contact/ContactForm";

export const metadata = {
  title: "Contact Our HVAC Team | AC Repair & Maintenance Lower Manhattan",
  description:
    "Get in touch with our certified NYC HVAC technicians. 24/7 emergency AC repair, same-day service booking, and quick dispatch. Call (646) 921-4202!",
};

export default function ContactPage() {
  return (
    <div className="bg-white min-h-screen">
      {/* Page Header */}
      <section className="bg-gradient-to-br from-slate-950 via-slate-900 to-sky-950 text-white py-16 px-4 text-center border-b border-sky-950 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(2,132,199,0.1),transparent)] pointer-events-none"></div>
        <div className="max-w-4xl mx-auto relative z-10 flex flex-col gap-4">
          <span className="text-xs font-bold uppercase tracking-widest text-sky-400">Reach Us</span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
            Contact Local Dispatch
          </h1>
          <p className="text-base sm:text-lg text-slate-300 font-light max-w-2xl mx-auto leading-relaxed">
            Available 24 hours a day, 7 days a week, for priority AC repairs, seasonal tune-ups, and emergency HVAC diagnostics.
          </p>
        </div>
      </section>

      {/* Main Grid Info and Form */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Contact Details & Info Cards */}
          <div className="lg:col-span-6 flex flex-col gap-8">
            <div className="flex flex-col gap-4">
              <span className="text-xs font-bold uppercase tracking-widest text-sky-600">Lower Manhattan Location</span>
              <h2 className="text-2xl sm:text-3.5xl font-extrabold text-slate-900 tracking-tight leading-tight">
                Get In Touch With NYC&apos;s Cooling Specialists
              </h2>
              <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
                Experiencing an emergency AC shut-off, hot air blowing, a frozen coil, or an unresponsive thermostat? Don&apos;t wait for the space to overheat! Our dispatch fleet is loaded and active across Lower Manhattan.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 flex flex-col gap-4">
                <Phone className="w-8 h-8 text-orange-500" />
                <div className="flex flex-col">
                  <span className="text-xs text-slate-400 font-bold uppercase">24/7 Call Center</span>
                  <a href="tel:(646) 921-4202" className="text-lg font-black text-slate-900 hover:text-orange-500 transition-colors mt-1">
                    (646) 921-4202
                  </a>
                  <span className="text-[10px] text-orange-600 font-bold uppercase tracking-wider mt-1 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-ping"></span>
                    Immediate same-day dispatch
                  </span>
                </div>
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 flex flex-col gap-4">
                <MapPin className="w-8 h-8 text-sky-500" />
                <div className="flex flex-col">
                  <span className="text-xs text-slate-400 font-bold uppercase">Office Headquarters</span>
                  <strong className="text-slate-800 text-sm mt-1">
                    240 Mott St
                  </strong>
                  <span className="text-xs text-slate-500">New York, NY 10012, USA</span>
                </div>
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 flex flex-col gap-4">
                <Clock className="w-8 h-8 text-sky-500" />
                <div className="flex flex-col">
                  <span className="text-xs text-slate-400 font-bold uppercase">Hours of Operation</span>
                  <strong className="text-slate-800 text-sm mt-1">Open 24 Hours / 7 Days</strong>
                  <span className="text-slate-500 text-xs mt-0.5">Late nights, weekends, & holidays</span>
                </div>
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 flex flex-col gap-4">
                <ShieldCheck className="w-8 h-8 text-sky-500" />
                <div className="flex flex-col">
                  <span className="text-xs text-slate-400 font-bold uppercase">License & Insured</span>
                  <strong className="text-slate-800 text-sm mt-1">License #1295722</strong>
                  <span className="text-xs text-slate-500">Board COIs submitted quickly</span>
                </div>
              </div>
            </div>

            {/* Local areas badges */}
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200/80 flex flex-col gap-3">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Active Dispatch Quadrants</span>
              <p className="text-xs text-slate-500 leading-relaxed">Lower Manhattan, SoHo, NoHo, Tribeca, Chinatown, Financial District, Greenwich Village, East Village, Little Italy, Lower East Side.</p>
            </div>
          </div>

          {/* Contact Lead Generation Form */}
          <div className="lg:col-span-6 flex">
            <ContactForm />
          </div>
        </div>
      </section>

      {/* Full-width Map Section */}
      <section className="h-[400px] border-t border-slate-200 relative bg-slate-100">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3023.23820202976!2d-73.9972322!3d40.723145!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c2598be5b07897%3A0xb3d551608665ea8a!2s240%20Mott%20St%2C%20New%20York%2C%20NY%2010012!5e0!3m2!1sen!2sus!4v1716120000000!5m2!1sen!2sus"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen={false}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="AC Repair and Maintenance Lower Manhattan Full Office Map"
          className="absolute inset-0"
        ></iframe>
      </section>
    </div>
  );
}
