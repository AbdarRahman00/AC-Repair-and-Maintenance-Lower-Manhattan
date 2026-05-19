import Link from "next/link";
import {
  Phone,
  Calendar,
  CheckCircle2,
  Clock,
  Shield,
  Star,
  MapPin,
  HelpCircle,
  TrendingUp,
  ArrowRight,
  Award,
  Sparkles,
  Wind,
  Wrench,
  Flame,
  Grid
} from "lucide-react";
import { servicesData } from "@/lib/servicesData";

export const metadata = {
  title: "AC Repair and Maintenance Lower Manhattan | Fast NYC HVAC Experts",
  description:
    "Lower Manhattan's top-rated cooling & heating experts. 24/7 same-day AC repair, PTAC wall unit service, seasonal HVAC tune-ups & ductless mini splits. Call (646) 921-4202!",
};

export default function HomePage() {
  const featuredServices = [
    servicesData["ac-repair"],
    servicesData["ac-maintenance"],
    servicesData["emergency-ac-repair"],
    servicesData["hvac-repair"],
    servicesData["ptac-unit-repair"],
    servicesData["commercial-hvac-services"]
  ];

  const testimonialList = [
    {
      name: "Arthur M.",
      location: "SoHo, Manhattan",
      stars: 5,
      date: "May 2026",
      text: "Our PTAC unit was making a terrible rattling noise during the first hot week in May. Called these guys and they arrived in less than 90 minutes. The technician had it diagnosed and repaired inside our co-op on the spot. Highly recommend!"
    },
    {
      name: "Elena G.",
      location: "Financial District, Manhattan",
      stars: 5,
      date: "April 2026",
      text: "Professional commercial HVAC service. They manage our office split system maintenance quarterly. They are punctual, clean, and keep our bills down. Absolute lifesavers!"
    },
    {
      name: "Marcus D.",
      location: "Greenwich Village, Manhattan",
      stars: 4,
      date: "March 2026",
      text: "Fast response for emergency furnace heating repair on a freezing Sunday night. They explained the upfront price clearly and repaired our gas ignition safely. Solid 4.4 rating is well deserved!"
    }
  ];

  return (
    <div className="bg-white">
      {/* 2. Hero Section */}
      <section className="bg-gradient-to-br from-slate-950 via-slate-900 to-sky-950 text-white py-20 lg:py-28 px-4 relative overflow-hidden">
        {/* Animated background highlights */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(2,132,199,0.18),transparent)] pointer-events-none"></div>
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          <div className="lg:col-span-7 flex flex-col gap-6">
            {/* Real Rating Badge */}
            <div className="inline-flex items-center gap-2 bg-sky-500/10 border border-sky-400/20 text-sky-400 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider w-max shadow-sm">
              <Star className="w-4 h-4 fill-orange-500 text-orange-500" />
              <span>Google Rated 4.4 Stars - Lower Manhattan Specialists</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
              Fast & Reliable <span className="text-sky-400">AC Repair</span> in Lower Manhattan
            </h1>

            <p className="text-base sm:text-xl text-slate-300 font-light leading-relaxed max-w-2xl">
              Don&apos;t wait in the heat! We provide premium, certified 24/7 heating & cooling services for residential townhomes, high-rise co-ops, and businesses across Lower Manhattan.
            </p>

            {/* Micro value badges */}
            <div className="grid grid-cols-2 gap-4 max-w-lg text-sm text-slate-300 pt-2">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4.5 h-4.5 text-sky-400 shrink-0" />
                <span>Same-Day Guaranteed Dispatch</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4.5 h-4.5 text-sky-400 shrink-0" />
                <span>Licensed NYC HVAC Contractors</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4.5 h-4.5 text-sky-400 shrink-0" />
                <span>Upfront, Transparent Estimates</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4.5 h-4.5 text-sky-400 shrink-0" />
                <span>Server Room & Commercial Techs</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 pt-4">
              <a
                href="tel:(646) 921-4202"
                className="flex-1 sm:flex-initial flex items-center justify-center gap-2.5 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-extrabold px-8 py-4 rounded-xl shadow-lg transition-transform active:scale-95 text-base"
              >
                <Phone className="w-5 h-5 fill-white animate-pulse" />
                <span>CALL DISPATCH: (646) 921-4202</span>
              </a>
              <Link
                href="/contact"
                className="flex-1 sm:flex-initial flex items-center justify-center gap-2 bg-white/10 hover:bg-white/15 border border-white/20 text-white font-bold px-8 py-4 rounded-xl shadow-md transition-colors text-base"
              >
                <Calendar className="w-5 h-5 text-sky-400" />
                <span>Request HVAC Booking</span>
              </Link>
            </div>
          </div>

          {/* Graphical Service Badge/Widget */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="w-full max-w-[380px] bg-slate-900/60 border border-slate-800 rounded-3xl p-6 shadow-2xl flex flex-col gap-6 relative overflow-hidden backdrop-blur-sm">
              <div className="absolute top-0 right-0 w-24 h-24 bg-sky-500/10 rounded-bl-full pointer-events-none"></div>
              
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-sky-400 uppercase tracking-widest">Emergency System</span>
                <span className="w-2.5 h-2.5 rounded-full bg-orange-500 animate-ping"></span>
              </div>

              <div className="flex flex-col gap-1">
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">NYC Hotline Dispatch</span>
                <a href="tel:(646) 921-4202" className="text-2xl font-extrabold text-white hover:text-orange-500 transition-colors">
                  (646) 921-4202
                </a>
              </div>

              <div className="space-y-3.5 border-t border-slate-800/80 pt-4 text-xs text-slate-400">
                <div className="flex justify-between">
                  <span>Average Response Time:</span>
                  <strong className="text-slate-200">Under 60 Mins</strong>
                </div>
                <div className="flex justify-between">
                  <span>Coverage Status:</span>
                  <strong className="text-orange-400 font-semibold">Active Standby</strong>
                </div>
                <div className="flex justify-between">
                  <span>Service Areas:</span>
                  <strong className="text-slate-200">Lower Manhattan Only</strong>
                </div>
              </div>

              <a
                href="tel:(646) 921-4202"
                className="w-full bg-orange-500 hover:bg-orange-600 text-white font-extrabold py-3.5 rounded-xl shadow-md transition-colors text-center text-sm flex items-center justify-center gap-1.5"
              >
                <Phone className="w-4 h-4 fill-white" />
                Dispatch Technician Now
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Trust Indicators Banner */}
      <section className="py-8 bg-slate-50 border-b border-slate-100 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-center lg:justify-between items-center gap-6 text-slate-600 text-sm font-semibold">
          <div className="flex items-center gap-2">
            <Award className="w-5 h-5 text-sky-600" />
            <span>Licensed & Insured #1295722</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="w-5 h-5 text-sky-600" />
            <span>Same-Day Emergency Service</span>
          </div>
          <div className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-sky-600" />
            <span>100% Satisfaction Guarantee</span>
          </div>
          <div className="flex items-center gap-2">
            <Star className="w-5 h-5 fill-orange-500 text-orange-500" />
            <span>4.4 Star Google Authority Rating</span>
          </div>
        </div>
      </section>

      {/* 4. Services Grid */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto flex flex-col gap-12">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
            <div className="flex flex-col gap-3">
              <span className="text-xs font-bold uppercase tracking-widest text-sky-600">Local NYC Solutions</span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                Our Core Cooling & Heating Services
              </h2>
            </div>
            <Link
              href="/services"
              className="text-sky-600 hover:text-sky-700 font-bold text-sm flex items-center gap-1 shrink-0"
            >
              <span>View all 15 services</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredServices.map((service, i) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="bg-white border border-slate-200 p-6 rounded-2xl shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all flex flex-col justify-between group"
              >
                <div className="flex flex-col gap-4">
                  <div className="w-10 h-10 rounded-xl bg-sky-50 border border-sky-100 flex justify-center items-center text-sky-600 group-hover:bg-sky-600 group-hover:text-white transition-colors">
                    {i === 0 && <Wind className="w-5 h-5" />}
                    {i === 1 && <Wrench className="w-5 h-5" />}
                    {i === 2 && <Flame className="w-5 h-5" />}
                    {i === 3 && <Clock className="w-5 h-5" />}
                    {i === 4 && <Grid className="w-5 h-5" />}
                    {i === 5 && <Award className="w-5 h-5" />}
                  </div>
                  <div className="flex flex-col gap-2">
                    <h3 className="text-lg font-bold text-slate-800 group-hover:text-sky-600 transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-slate-500 text-xs leading-relaxed line-clamp-2">
                      {service.shortDesc}
                    </p>
                  </div>
                </div>
                <span className="text-xs font-bold text-sky-600 mt-4 flex items-center gap-1">
                  <span>Learn More</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Why Choose Us */}
      <section className="py-20 px-4 bg-slate-50 border-y border-slate-100">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          <div className="lg:col-span-6 flex flex-col gap-6">
            <span className="text-xs font-bold uppercase tracking-widest text-sky-600">The HVAC Authority</span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Lower Manhattan&apos;s Premium HVAC Contractor
            </h2>
            <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
              At AC Repair and Maintenance Lower Manhattan, we don&apos;t cut corners. We are fully versed in co-op codes, landmark structural restrictions, and high-rise line placement. We provide a higher standard of air conditioning installation, troubleshooting, and seasonal tuning to guarantee optimal operating metrics and a premium service experience.
            </p>
            <div className="flex flex-col gap-3.5 pt-2">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-sky-600 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-slate-800 text-sm block">100% Certified Local Technicians</strong>
                  <span className="text-slate-500 text-xs">All our technicians hold valid local NYC HVAC certifications and undergoes continuous training.</span>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-sky-600 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-slate-800 text-sm block">Flat-Rate Pricing Model</strong>
                  <span className="text-slate-500 text-xs">No surprises or hidden fees. We diagnose the error and provide an exact cost before starting.</span>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-sky-600 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-slate-800 text-sm block">Dedicated co-op & Condo Experts</strong>
                  <span className="text-slate-500 text-xs">We work directly with property boards to secure fast COI submissions and approvals.</span>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {[
              { title: "Fast Response", desc: "Positioned directly in Lower Manhattan to guarantee dispatch times under 60-90 minutes." },
              { title: "Expert Techs", desc: "Licensed specialists capable of fixing central air, boilers, PTACs, and ductless systems." },
              { title: "Same-Day Fix", desc: "Trucks are stocked with primary contactors, blower motors, and controls for on-the-spot repair." },
              { title: "Fair Pricing", desc: "Flat-rate quotes and clear pricing with transparent breakdowns." }
            ].map((box, i) => (
              <div key={i} className="bg-white border border-slate-200 p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
                <span className="w-7 h-7 rounded-lg bg-sky-50 border border-sky-100 flex items-center justify-center text-sky-600 text-xs font-bold mb-4">
                  0{i+1}
                </span>
                <h3 className="font-bold text-slate-800 text-base mb-2">{box.title}</h3>
                <p className="text-slate-500 text-xs leading-relaxed">{box.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Process Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto flex flex-col gap-12">
          <div className="text-center max-w-2xl mx-auto flex flex-col gap-4">
            <span className="text-xs font-bold uppercase tracking-widest text-sky-600">Restoration Roadmap</span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Our 3-Step HVAC Service Process
            </h2>
            <p className="text-sm text-slate-500">
              Getting your air conditioner or heater restored to operational perfection has never been easier.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { step: "01", title: "Call & Book", desc: "Contact our local Manhattan hotline at (646) 921-4202. We gather diagnostic data and dispatch a technician." },
              { step: "02", title: "Expert Diagnosis", desc: "Our specialist arrives in a fully-stocked HVAC truck, diagnoses the problem, and gives an upfront flat-rate quote." },
              { step: "03", title: "Comfort Restored", desc: "We complete the repair with premium parts, verify stable system pressures, and restore perfect cooling." }
            ].map((p, i) => (
              <div key={i} className="bg-white border border-slate-200 rounded-2xl p-8 shadow-sm flex flex-col gap-4 relative group">
                <span className="text-3xl font-extrabold text-sky-100 group-hover:text-sky-600 transition-colors">
                  {p.step}
                </span>
                <h3 className="text-lg font-bold text-slate-800">{p.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Reviews Section */}
      <section className="py-20 px-4 bg-slate-950 text-white rounded-3xl mx-4 my-8 shadow-xl relative overflow-hidden border border-slate-800">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(2,132,199,0.1),transparent)] pointer-events-none"></div>
        <div className="max-w-7xl mx-auto flex flex-col gap-12 relative z-10">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6 border-b border-slate-800 pb-8">
            <div className="flex flex-col gap-3">
              <span className="text-xs font-bold uppercase tracking-wider text-sky-400">Client Reviews</span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
                Authentic NYC Testimonials
              </h2>
            </div>
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center gap-1.5">
                <span className="text-2xl font-black text-white">4.4</span>
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`w-4 h-4 ${i < 4 ? "fill-orange-500 text-orange-500" : "text-slate-600"}`} />
                  ))}
                </div>
              </div>
              <span className="text-xs text-slate-400">Based on 89+ local reviews in Manhattan</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonialList.map((test, i) => (
              <div key={i} className="bg-slate-900/50 border border-slate-800/80 p-6 rounded-2xl shadow-lg flex flex-col justify-between gap-6 hover:border-slate-700 transition-colors">
                <p className="text-slate-350 text-sm leading-relaxed font-light italic">
                  &ldquo;{test.text}&rdquo;
                </p>
                <div className="flex justify-between items-center pt-4 border-t border-slate-800/60">
                  <div className="flex flex-col">
                    <span className="font-bold text-white text-sm">{test.name}</span>
                    <span className="text-xs text-slate-500">{test.location}</span>
                  </div>
                  <span className="text-[10px] text-slate-600 font-semibold uppercase tracking-wider">{test.date}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center pt-4">
            <Link
              href="/reviews"
              className="inline-flex items-center gap-1 text-sky-400 hover:text-sky-300 font-bold text-sm hover:underline"
            >
              <span>View All Customer Reviews</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 8. Service Areas */}
      <section id="service-areas" className="py-20 px-4 border-b border-slate-100">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          <div className="lg:col-span-6 flex flex-col gap-6">
            <span className="text-xs font-bold uppercase tracking-widest text-sky-600">Local Service Map</span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              HVAC Service Area in Lower Manhattan
            </h2>
            <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
              Because we are based right in the heart of Lower Manhattan, we provide rapid, reliable response times to all adjacent neighborhoods. Our local technicians are familiar with the specific layouts of classic properties, high-rise condos, lofts, and municipal retail storefronts.
            </p>
            <div className="grid grid-cols-2 gap-3 mt-2 text-xs font-semibold text-slate-700">
              {["Lower Manhattan", "SoHo", "NoHo", "Tribeca", "Chinatown", "Financial District", "Greenwich Village", "East Village"].map((area, i) => (
                <div key={i} className="flex items-center gap-2 p-3 bg-slate-50 rounded-xl border border-slate-100 shadow-sm">
                  <MapPin className="w-3.5 h-3.5 text-sky-500" />
                  <span>{area}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Google Map embed */}
          <div className="lg:col-span-6 rounded-3xl overflow-hidden border border-slate-200 shadow-lg h-[360px] bg-slate-100 relative">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3023.23820202976!2d-73.9972322!3d40.723145!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c2598be5b07897%3A0xb3d551608665ea8a!2s240%20Mott%20St%2C%20New%20York%2C%20NY%2010012!5e0!3m2!1sen!2sus!4v1716120000000!5m2!1sen!2sus"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Lower Manhattan Area Map"
              className="absolute inset-0"
            ></iframe>
          </div>
        </div>
      </section>

      {/* 9. FAQ Section */}
      <section className="py-20 px-4 bg-slate-50/50">
        <div className="max-w-4xl mx-auto flex flex-col gap-12">
          <div className="text-center flex flex-col gap-4">
            <div className="inline-flex items-center gap-1 bg-sky-100 border border-sky-200 text-sky-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mx-auto">
              <HelpCircle className="w-3.5 h-3.5" />
              <span>Got Questions?</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Lower Manhattan HVAC FAQs
            </h2>
            <p className="text-sm text-slate-500">
              Clear, honest, and expert answers to common cooling and heating questions in New York City.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            {[
              {
                q: "What is your hourly or standard service call rate?",
                a: "We believe in complete transparency. We charge a standard, flat diagnostic fee to send a certified technician to inspect your system. Once we locate the error, we give you an exact, flat-rate quote before any work starts."
              },
              {
                q: "Do you supply COIs for high-rise building boards?",
                a: "Yes. As standard practice in Lower Manhattan, we provide comprehensive Certificates of Insurance (COI) complying with co-op, condominium, and corporate boards. We submit these rapidly to keep your work scheduled."
              },
              {
                q: "Can you fix older PTAC wall unit air conditioners?",
                a: "Absolutely. We are specialized in PTAC wall units, repairing, sanitizing, and retrofitting popular systems like Amana, Friedrich, McQuay, GE, and Ice Air directly inside your apartment."
              },
              {
                q: "What is the lifespan of an AC unit in New York City?",
                a: "A typical AC system lasts between 10 to 15 years in NYC. Due to heavy outdoor pollution, soot, and seasonal spikes, systems without regular preventative tune-ups are prone to failing much earlier."
              }
            ].map((faq, i) => (
              <details
                key={i}
                className="group bg-white border border-slate-200 rounded-2xl p-5 shadow-sm [&_summary::-webkit-details-marker]:hidden focus-within:ring-2 focus-within:ring-sky-500"
              >
                <summary className="flex justify-between items-center font-bold text-slate-800 cursor-pointer list-none text-sm sm:text-base">
                  <span>{faq.q}</span>
                  <span className="transition-transform group-open:rotate-180 text-sky-500 text-xl font-bold">&darr;</span>
                </summary>
                <p className="text-slate-600 text-sm leading-relaxed mt-3 border-t border-slate-100 pt-3">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Final CTA Banner */}
      <section className="bg-gradient-to-r from-orange-500 to-amber-500 text-white py-16 px-4 text-center border-t border-orange-600 relative overflow-hidden shadow-inner">
        <div className="max-w-4xl mx-auto flex flex-col gap-6 relative z-10">
          <span className="text-xs font-extrabold uppercase tracking-widest text-slate-900 bg-white/90 px-3.5 py-1.5 rounded-full w-max mx-auto shadow-sm">
            Emergency Dispatch Line
          </span>
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
            Need Same-Day HVAC Restoration in Lower Manhattan?
          </h2>
          <p className="text-sm sm:text-base text-orange-50 leading-relaxed max-w-2xl mx-auto">
            Contact us right now to book a certified technician. Same-day diagnostics are highly limited during peak seasons. Call (646) 921-4202!
          </p>
          <div className="flex flex-wrap gap-4 justify-center pt-4">
            <a
              href="tel:(646) 921-4202"
              className="flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-950 text-white font-extrabold px-8 py-4 rounded-xl shadow-lg transition-transform active:scale-95 text-base"
            >
              <Phone className="w-5 h-5 fill-white animate-pulse" />
              <span>Call Hotline: (646) 921-4202</span>
            </a>
            <Link
              href="/contact"
              className="flex items-center justify-center gap-2 bg-white hover:bg-slate-50 text-slate-950 font-extrabold px-8 py-4 rounded-xl shadow-md transition-colors text-base"
            >
              <Calendar className="w-5 h-5 text-sky-600" />
              <span>Book Online Dispatch</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
