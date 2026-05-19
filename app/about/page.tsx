import Link from "next/link";
import { Award, Clock, ShieldCheck, Star, Users, Phone, MapPin, CheckCircle2 } from "lucide-react";

export const metadata = {
  title: "About Our HVAC Experts | AC Repair & Maintenance Lower Manhattan",
  description:
    "Learn about Lower Manhattan's premier cooling & heating specialists. Discover our licensing, co-op board compliance, and 4.4 Google-rated technician expertise.",
};

export default function AboutPage() {
  return (
    <div className="bg-white min-h-screen">
      {/* Page Header */}
      <section className="bg-gradient-to-br from-slate-950 via-slate-900 to-sky-950 text-white py-16 px-4 text-center border-b border-sky-950 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(2,132,199,0.1),transparent)] pointer-events-none"></div>
        <div className="max-w-4xl mx-auto relative z-10 flex flex-col gap-4">
          <span className="text-xs font-bold uppercase tracking-widest text-sky-400">Our Profile</span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
            About Our HVAC Specialists
          </h1>
          <p className="text-base sm:text-lg text-slate-300 font-light max-w-2xl mx-auto leading-relaxed">
            Restoring absolute temperature comfort, energy efficiency, and silent air operation across Lower Manhattan homes and businesses since 2012.
          </p>
        </div>
      </section>

      {/* History & Local Experience */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          <div className="lg:col-span-7 flex flex-col gap-6">
            <h2 className="text-2xl sm:text-3.5xl font-extrabold text-slate-900 tracking-tight">
              A Decade of Dedicated Service in Lower Manhattan
            </h2>
            <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
              Founded in 2012, **AC Repair and Maintenance Lower Manhattan** began with a simple mission: to provide high-contrast, premium, and reliable climate services tailored specifically to the structural complexity of New York City architecture. From historic cast-iron SoHo lofts to Wall Street corporate skyscrapers and Greenwich Village brownstones, we understand the specific municipal requirements and board approvals needed to carry out safe, premium craftsmanship.
            </p>
            <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
              Over the years, we have grown our fleet and technician roster, securing a robust **4.4-star Google rating** based on dozens of reviews from landlords, homeowners, and local store managers. We don&apos;t just install or fix hardware; we engineer long-term systems optimization that prevents future breakdowns and keeps monthly electrical costs highly affordable.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
              <div className="flex gap-3">
                <CheckCircle2 className="w-5 h-5 text-sky-600 shrink-0" />
                <span className="text-sm font-semibold text-slate-700">Official NYC Contractor License #1295722</span>
              </div>
              <div className="flex gap-3">
                <CheckCircle2 className="w-5 h-5 text-sky-600 shrink-0" />
                <span className="text-sm font-semibold text-slate-700">Complete Board COI Compliance</span>
              </div>
              <div className="flex gap-3">
                <CheckCircle2 className="w-5 h-5 text-sky-600 shrink-0" />
                <span className="text-sm font-semibold text-slate-700">EPA-Certified Thermodynamic Techs</span>
              </div>
              <div className="flex gap-3">
                <CheckCircle2 className="w-5 h-5 text-sky-600 shrink-0" />
                <span className="text-sm font-semibold text-slate-700">All Major Heating/Cooling Brands</span>
              </div>
            </div>
          </div>

          {/* Quick Bio Info Box */}
          <div className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-3xl p-8 shadow-sm flex flex-col gap-6">
            <h3 className="text-lg font-bold text-slate-900 border-b border-slate-200 pb-3">Why NYC Chooses Us</h3>
            <div className="space-y-5">
              <div className="flex gap-4">
                <Users className="w-6 h-6 text-sky-600 shrink-0" />
                <div>
                  <h4 className="font-bold text-slate-800 text-sm">Highly Specialized Team</h4>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">Our specialists are certified for complex high-rise ductings, variable inverter heat pumps, and multi-unit setups.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <Clock className="w-6 h-6 text-sky-600 shrink-0" />
                <div>
                  <h4 className="font-bold text-slate-800 text-sm">24/7 Priority Emergency Dispatch</h4>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">Available late nights, weekends, and high-heat alerts. Your local emergency responder.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <ShieldCheck className="w-6 h-6 text-sky-600 shrink-0" />
                <div>
                  <h4 className="font-bold text-slate-800 text-sm">100% Satisfaction Guarantee</h4>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">We stand fully behind our repairs. If it fails, we fix it without extra diagnostic fees.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Corporate Values */}
      <section className="py-20 px-4 bg-slate-50 border-t border-slate-100">
        <div className="max-w-7xl mx-auto flex flex-col gap-12">
          <div className="text-center max-w-2xl mx-auto flex flex-col gap-4">
            <span className="text-xs font-bold uppercase tracking-widest text-sky-600">Our Foundation</span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Our Core Company Values
            </h2>
            <p className="text-sm text-slate-500">
              We base our daily dispatch and premium servicing on five essential operational pillars.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Honest Diagnostics", desc: "We run deep digital diagnostics and explain the true failure. We never upsell or suggest parts you do not require." },
              { title: "Technical Precision", desc: "From correct gas burner combustion adjustments to precise refrigerant line pressure fittings, accuracy is our standard." },
              { title: "Board Compliance", desc: "We coordinate with NYC co-ops and managers to handle structural permissions, COI approvals, and building schedules safely." }
            ].map((val, i) => (
              <div key={i} className="bg-white border border-slate-200 p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
                <span className="w-8 h-8 rounded-lg bg-sky-50 border border-sky-100 flex items-center justify-center text-sky-600 text-xs font-bold mb-4">
                  0{i+1}
                </span>
                <h3 className="font-bold text-slate-800 text-base mb-2">{val.title}</h3>
                <p className="text-slate-500 text-xs leading-relaxed">{val.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Emergency Call Action */}
      <section className="bg-gradient-to-r from-orange-500 to-amber-500 text-white py-16 px-4 text-center shadow-inner">
        <div className="max-w-4xl mx-auto flex flex-col gap-6">
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
            Work With Lower Manhattan&apos;s Trusted HVAC Experts
          </h2>
          <p className="text-sm sm:text-base text-orange-50 leading-relaxed max-w-2xl mx-auto">
            Experience the difference of a professional, licensed team. Same-day emergency response guaranteed.
          </p>
          <div className="flex justify-center pt-2">
            <a
              href="tel:(646) 921-4202"
              className="flex items-center gap-2 bg-slate-900 hover:bg-slate-950 text-white font-extrabold px-8 py-4 rounded-xl shadow-lg transition-transform active:scale-95 text-base"
            >
              <Phone className="w-5 h-5 fill-white animate-pulse" />
              <span>Call Dispatch: (646) 921-4202</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
