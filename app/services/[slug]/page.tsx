import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import {
  Phone,
  Calendar,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Shield,
  Clock,
  Sparkles,
  MapPin,
  HelpCircle,
  Wind,
  Wrench,
  Cpu,
  Flame,
  Thermometer,
  Activity,
  Zap,
  Grid,
  Layers,
  Building,
  Gauge,
  ToggleRight,
  Filter
} from "lucide-react";
import { servicesData } from "@/lib/servicesData";

interface PageProps {
  params: Promise<{ slug: string }>;
}

// Map icon string names to Lucide icons
function getServiceIcon(iconName: string, className: string = "w-6 h-6") {
  switch (iconName) {
    case "Wind": return <Wind className={className} />;
    case "Wrench": return <Wrench className={className} />;
    case "Cpu": return <Cpu className={className} />;
    case "Flame": return <Flame className={className} />;
    case "Thermometer": return <Thermometer className={className} />;
    case "Activity": return <Activity className={className} />;
    case "Zap": return <Zap className={className} />;
    case "Grid": return <Grid className={className} />;
    case "Layers": return <Layers className={className} />;
    case "Building": return <Building className={className} />;
    case "Gauge": return <Gauge className={className} />;
    case "ToggleRight": return <ToggleRight className={className} />;
    case "Filter": return <Filter className={className} />;
    default: return <Shield className={className} />;
  }
}

// Generate metadata for each service
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = servicesData[slug];
  
  if (!service) {
    return {
      title: "Service Not Found",
    };
  }

  return {
    title: service.seoTitle,
    description: service.seoDesc,
    alternates: {
      canonical: `/services/${slug}`,
    },
    openGraph: {
      title: service.seoTitle,
      description: service.seoDesc,
      url: `/services/${slug}`,
      type: "website",
    },
  };
}

// Generate static params for Next.js static site generation (15 pre-rendered HTML paths)
export async function generateStaticParams() {
  return Object.keys(servicesData).map((slug) => ({
    slug: slug,
  }));
}

export default async function ServicePage({ params }: PageProps) {
  const { slug } = await params;
  const service = servicesData[slug];

  if (!service) {
    notFound();
  }

  const otherServices = Object.values(servicesData)
    .filter((s) => s.slug !== slug)
    .slice(0, 4);

  // Generate FAQ schema dynamically
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": service.faqs.map((faq) => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <article className="bg-white min-h-screen">
        {/* Service Hero Section */}
        <section className="bg-gradient-to-br from-slate-950 via-slate-900 to-sky-950 text-white py-16 sm:py-24 px-4 relative overflow-hidden border-b border-sky-950">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(2,132,199,0.15),transparent)] pointer-events-none"></div>
          <div className="max-w-7xl mx-auto relative z-10">
            {/* Breadcrumb */}
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-400 uppercase tracking-widest mb-6">
              <Link href="/" className="hover:text-white transition-colors">Home</Link>
              <ArrowRight className="w-3.5 h-3.5 text-slate-600" />
              <Link href="/services" className="hover:text-white transition-colors">Services</Link>
              <ArrowRight className="w-3.5 h-3.5 text-slate-600" />
              <span className="text-sky-400">{service.title}</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-8 flex flex-col gap-6">
                <div className="inline-flex items-center gap-2 bg-sky-500/10 border border-sky-400/20 text-sky-400 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider w-max">
                  <Sparkles className="w-3.5 h-3.5 animate-pulse" />
                  <span>Lower Manhattan HVAC Specialists</span>
                </div>
                <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
                  Premium {service.title} in <span className="text-sky-400">Lower Manhattan</span>
                </h1>
                <p className="text-base sm:text-xl text-slate-300 font-light leading-relaxed max-w-3xl">
                  {service.shortDesc} Specially engineered HVAC solutions for high-rises, retail outlets, townhomes, and co-ops in NYC.
                </p>

                {/* Urgency Highlight */}
                <div className="p-4 rounded-xl bg-orange-500/10 border border-orange-500/20 text-orange-400 text-sm font-semibold flex items-center gap-3 max-w-2xl">
                  <span className="w-2 h-2 rounded-full bg-orange-500 animate-ping shrink-0"></span>
                  <span>{service.urgencyText}</span>
                </div>

                <div className="flex flex-wrap gap-4 pt-4">
                  <a
                    href="tel:(646) 921-4202"
                    className="flex items-center justify-center gap-2.5 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-extrabold px-8 py-4 rounded-xl shadow-lg transition-transform active:scale-95 text-base"
                  >
                    <Phone className="w-5 h-5 fill-white animate-pulse" />
                    <span>CALL DISPATCH: (646) 921-4202</span>
                  </a>
                  <Link
                    href="/contact"
                    className="flex items-center justify-center gap-2 bg-white/10 hover:bg-white/15 border border-white/20 text-white font-bold px-8 py-4 rounded-xl shadow-md transition-colors text-base"
                  >
                    <Calendar className="w-5 h-5 text-sky-400" />
                    <span>Book HVAC Inspection</span>
                  </Link>
                </div>
              </div>

              {/* Service Icon Panel */}
              <div className="hidden lg:col-span-4 lg:flex justify-center items-center">
                <div className="w-56 h-56 rounded-3xl bg-slate-900/50 border border-slate-800 shadow-2xl flex justify-center items-center relative overflow-hidden group">
                  <div className="absolute inset-0 bg-gradient-to-br from-sky-500/10 to-sky-950/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="text-sky-500 p-8 bg-sky-950/40 rounded-full border border-sky-800/40 group-hover:scale-110 transition-transform duration-300">
                    {getServiceIcon(service.iconName, "w-16 h-16")}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Service Overview & Checklist */}
        <section className="py-20 px-4">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16">
            <div className="lg:col-span-7 flex flex-col gap-6">
              <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight border-b-2 border-sky-500 pb-3 w-max">
                Service Overview
              </h2>
              <p className="text-slate-600 leading-relaxed text-base sm:text-lg">
                {service.longDesc} Our primary goal is to restore absolute indoor comfort, ensuring peak energy efficiency, clean indoor air, and silent operation. We bring local NYC licensing, certified master HVAC technicians, and highly stocked service trucks to resolve any issue quickly on the first visit.
              </p>
              <p className="text-slate-600 leading-relaxed text-base">
                Whether you live in a modern SoHo loft, a historic Greenwich Village townhouse, or run a high-traffic retail outlet in Wall Street, we understand the specific municipal requirements and space constraints of Lower Manhattan. From PTAC wall units to multi-zone mini splits, our expertise guarantees the highest level of craftsmanship.
              </p>

              <div className="mt-6 p-6 rounded-2xl bg-slate-50 border border-slate-100 flex flex-col gap-4">
                <h3 className="text-slate-800 font-bold text-lg flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-sky-500" />
                  Premium Guarantees
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-slate-600">
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-orange-500"></span>
                    <span>100% Satisfaction Guarantee</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-orange-500"></span>
                    <span>Fully Licensed & Local NYC Techs</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-orange-500"></span>
                    <span>Upfront Flat-Rate Estimates</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-orange-500"></span>
                    <span>Emergency Same-Day Dispatch</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Side Card: Features checklist */}
            <div className="lg:col-span-5 flex flex-col gap-8 bg-slate-900 text-white rounded-3xl p-8 shadow-xl border border-slate-800 self-start">
              <div>
                <h3 className="text-xl font-bold mb-2">Service Deliverables</h3>
                <p className="text-xs text-slate-400">What you can expect from our {service.title} technicians</p>
              </div>
              <ul className="flex flex-col gap-4 text-sm">
                {service.features.map((feature, i) => (
                  <li key={i} className="flex gap-3 items-start">
                    <CheckCircle2 className="w-5 h-5 text-sky-400 shrink-0 mt-0.5" />
                    <span className="text-slate-200 font-semibold">{feature}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-6 border-t border-slate-800 flex flex-col gap-4">
                <div className="flex items-center gap-3">
                  <Clock className="w-6 h-6 text-orange-500 shrink-0" />
                  <div>
                    <span className="text-xs text-slate-400 block font-medium">Availability</span>
                    <strong className="text-white text-sm">Open 24/7 / 365 Days</strong>
                  </div>
                </div>
                <a
                  href="tel:(646) 921-4202"
                  className="flex items-center justify-center gap-2 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-extrabold py-3.5 rounded-xl shadow-lg transition-transform active:scale-95 mt-2"
                >
                  <Phone className="w-4 h-4 fill-white" />
                  <span>Call Emergency Hotlines</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Section 3: Symptoms / Signs Section */}
        <section className="py-20 px-4 bg-slate-50 border-y border-slate-100">
          <div className="max-w-7xl mx-auto flex flex-col gap-12">
            <div className="text-center max-w-3xl mx-auto flex flex-col gap-4">
              <div className="inline-flex items-center gap-1 bg-orange-100 border border-orange-200 text-orange-600 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mx-auto">
                <AlertTriangle className="w-3.5 h-3.5 animate-bounce" />
                <span>HVAC Failure Warning Signs</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                Signs You Need Immediate <span className="text-sky-600">{service.title}</span>
              </h2>
              <p className="text-sm sm:text-base text-slate-500">
                Experiencing any of the following symptoms? Delaying service can lead to major component burnouts, high electricity usage, or structural damage.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {service.symptoms.map((symptom, i) => (
                <div
                  key={i}
                  className="bg-white border border-slate-200 p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow flex gap-4 items-start"
                >
                  <div className="w-8 h-8 rounded-lg bg-orange-50 border border-orange-100 flex justify-center items-center text-orange-600 shrink-0">
                    <AlertTriangle className="w-4 h-4" />
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="text-xs text-slate-400 font-bold uppercase tracking-wider">Warning Sign {i+1}</span>
                    <p className="text-slate-700 font-semibold text-sm leading-relaxed">{symptom}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 4: Process Section */}
        <section className="py-20 px-4">
          <div className="max-w-7xl mx-auto flex flex-col gap-12">
            <div className="text-center max-w-3xl mx-auto flex flex-col gap-4">
              <span className="text-xs font-bold uppercase tracking-widest text-sky-600">Restoration Roadmap</span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                Our 4-Step {service.title} Process
              </h2>
              <p className="text-sm sm:text-base text-slate-500">
                We make restoring your indoor comfort easy and stress-free. Here is exactly what happens when you book our local team:
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {service.process.map((p, i) => (
                <div key={i} className="flex flex-col gap-4 relative group">
                  {/* Step bubble */}
                  <div className="w-12 h-12 rounded-2xl bg-sky-50 border border-sky-100 flex justify-center items-center text-sky-600 font-extrabold text-lg shadow-sm group-hover:bg-sky-600 group-hover:text-white transition-colors">
                    {p.step}
                  </div>
                  <div className="flex flex-col gap-2">
                    <h3 className="font-bold text-slate-800 text-lg group-hover:text-sky-600 transition-colors">
                      {p.title}
                    </h3>
                    <p className="text-slate-500 text-sm leading-relaxed">
                      {p.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 5: Why Choose Us */}
        <section className="py-20 px-4 bg-slate-900 text-white rounded-3xl mx-4 my-8 shadow-xl relative overflow-hidden border border-slate-800">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(2,132,199,0.1),transparent)] pointer-events-none"></div>
          <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="flex flex-col gap-6">
              <span className="text-xs font-bold uppercase tracking-wider text-sky-400">Manhattan Authorities</span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-white leading-tight">
                Why Lower Manhattan Homeowners Trust Us
              </h2>
              <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
                Operating in NYC means complying with rigid building regulations, high-rise logistics, and landmark co-op requirements. Our HVAC technicians are certified, highly experienced, and insured to carry out safe, premium services on all properties.
              </p>
              <div className="flex flex-col gap-3.5 pt-2 text-sm">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-sky-400" />
                  <span>Licensed NYC Contractor #1295722</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-sky-400" />
                  <span>4.4 Star Google Rating on 89+ Reviews</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-sky-400" />
                  <span>Available 24/7 for Same-Day Restoration</span>
                </div>
              </div>
            </div>

            {/* Visual Callout block */}
            <div className="p-8 rounded-2xl bg-slate-950 border border-slate-800/80 shadow-2xl flex flex-col gap-6">
              <span className="text-xs font-extrabold text-orange-500 uppercase tracking-widest block">Emergency Dispatch</span>
              <h3 className="text-xl font-bold text-white">Need immediate {service.title} help in Lower Manhattan?</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Our technicians are fully loaded with diagnostic devices and primary parts to resolve system failures on the spot. Don&apos;t wait in a hot or freezing space!
              </p>
              <a
                href="tel:(646) 921-4202"
                className="flex items-center justify-center gap-2 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-extrabold py-3.5 rounded-xl shadow-lg transition-transform active:scale-95 text-sm"
              >
                <Phone className="w-4 h-4 fill-white" />
                <span>Call Dispatch: (646) 921-4202</span>
              </a>
            </div>
          </div>
        </section>

        {/* Section 6: Local SEO Content & Booking Form */}
        <section className="py-20 px-4 border-b border-slate-100">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16">
            {/* Localized keywords details */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                Serving All Neighborhoods in <span className="text-sky-600">Lower Manhattan</span>
              </h2>
              <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
                We are proud to stand as the primary local choice for **{service.localKeyword}**. Our fleet operates daily across the neighborhood, guaranteeing rapid response times to historic SoHo lofts, dense Financial District corporate spaces, Greenwich Village residences, and NoHo offices. We represent a localized Manhattan service designed to get there before any other provider.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5 mt-4 text-xs font-semibold text-slate-700">
                {["SoHo", "NoHo", "Tribeca", "Chinatown", "Financial District", "Greenwich Village", "East Village", "Little Italy", "Lower East Side"].map((area, i) => (
                  <div key={i} className="flex items-center gap-2 p-3 bg-slate-50 rounded-xl border border-slate-100 shadow-sm">
                    <MapPin className="w-3.5 h-3.5 text-sky-500" />
                    <span>{area}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Contact Form */}
            <div className="lg:col-span-5 bg-white border border-slate-200 rounded-3xl p-8 shadow-lg relative">
              <div className="absolute top-4 right-4 text-orange-500">
                <Sparkles className="w-5 h-5 animate-pulse" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Request Service Online</h3>
              <p className="text-xs text-slate-500 mb-6">Complete this short form to secure a priority inspection booking.</p>
              
              <form action="/contact" method="GET" className="flex flex-col gap-4 text-sm">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="name" className="text-xs font-bold text-slate-700 uppercase">Your Name</label>
                  <input
                    type="text"
                    id="name"
                    required
                    placeholder="e.g. John Doe"
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-sky-500"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="phone" className="text-xs font-bold text-slate-700 uppercase">Phone Number</label>
                  <input
                    type="tel"
                    id="phone"
                    required
                    placeholder="e.g. (212) 555-0199"
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-sky-500"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="service-type" className="text-xs font-bold text-slate-700 uppercase">Service Requested</label>
                  <select
                    id="service-type"
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-sky-500 text-slate-700"
                    defaultValue={slug}
                  >
                    {Object.values(servicesData).map((s) => (
                      <option key={s.slug} value={s.slug}>
                        {s.title}
                      </option>
                    ))}
                  </select>
                </div>
                <button
                  type="submit"
                  className="w-full bg-sky-600 hover:bg-sky-700 text-white font-extrabold py-3.5 rounded-xl shadow-md transition-colors mt-2"
                >
                  Send Inspection Request
                </button>
              </form>
            </div>
          </div>
        </section>

        {/* Section 7: FAQ Section */}
        <section className="py-20 px-4 bg-slate-50/50">
          <div className="max-w-4xl mx-auto flex flex-col gap-12">
            <div className="text-center flex flex-col gap-4">
              <div className="inline-flex items-center gap-1.5 bg-sky-100 border border-sky-200 text-sky-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mx-auto">
                <HelpCircle className="w-3.5 h-3.5" />
                <span>Frequently Asked Questions</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                {service.title} FAQs & local Answers
              </h2>
              <p className="text-sm text-slate-500">
                Got questions? We have local NYC operational answers to help you make informed cooling decisions.
              </p>
            </div>

            <div className="flex flex-col gap-4">
              {service.faqs.map((faq, i) => (
                <details
                  key={i}
                  className="group bg-white border border-slate-200 rounded-2xl p-5 shadow-sm [&_summary::-webkit-details-marker]:hidden focus-within:ring-2 focus-within:ring-sky-500"
                >
                  <summary className="flex justify-between items-center font-bold text-slate-800 cursor-pointer list-none text-sm sm:text-base">
                    <span>{faq.question}</span>
                    <span className="transition-transform group-open:rotate-180 text-sky-500 text-xl font-bold">&darr;</span>
                  </summary>
                  <p className="text-slate-600 text-sm leading-relaxed mt-3 border-t border-slate-100 pt-3">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Section 8: Related Services */}
        <section className="py-20 px-4 border-t border-slate-100">
          <div className="max-w-7xl mx-auto flex flex-col gap-12">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
              <div className="flex flex-col gap-3">
                <span className="text-xs font-bold uppercase tracking-widest text-sky-600">HVAC Coverage</span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                  Related Heating & Cooling Services
                </h2>
              </div>
              <Link href="/services" className="text-sky-600 hover:text-sky-700 font-bold text-sm flex items-center gap-1">
                <span>View all 15 services</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {otherServices.map((other) => (
                <Link
                  key={other.slug}
                  href={`/services/${other.slug}`}
                  className="bg-white border border-slate-200 p-6 rounded-2xl shadow-sm hover:shadow-md hover:-translate-y-1 transition-all flex flex-col justify-between group"
                >
                  <div className="flex flex-col gap-4">
                    <div className="w-10 h-10 rounded-xl bg-sky-50 border border-sky-100 flex justify-center items-center text-sky-600 group-hover:bg-sky-600 group-hover:text-white transition-colors">
                      {getServiceIcon(other.iconName, "w-5 h-5")}
                    </div>
                    <div className="flex flex-col gap-2">
                      <h3 className="font-bold text-slate-800 text-base group-hover:text-sky-600 transition-colors">
                        {other.title}
                      </h3>
                      <p className="text-slate-500 text-xs line-clamp-2 leading-relaxed">
                        {other.shortDesc}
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

        {/* Final CTA Banner */}
        <section className="bg-gradient-to-r from-orange-500 to-amber-500 text-white py-12 px-4 text-center relative overflow-hidden border-t border-orange-600 shadow-inner">
          <div className="max-w-4xl mx-auto flex flex-col gap-6 relative z-10">
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
              Restore Your Temperature Comfort in Lower Manhattan Today!
            </h2>
            <p className="text-sm sm:text-base text-orange-50 leading-relaxed max-w-2xl mx-auto">
              Same-day service slots are filling up fast. Call us right now to guarantee immediate diagnostic dispatch from our 24/7 NYC HVAC specialists.
            </p>
            <div className="flex flex-wrap gap-4 justify-center pt-2">
              <a
                href="tel:(646) 921-4202"
                className="flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-950 text-white font-extrabold px-8 py-4 rounded-xl shadow-lg transition-transform active:scale-95 text-base"
              >
                <Phone className="w-5 h-5 fill-white animate-pulse" />
                <span>Call: (646) 921-4202</span>
              </a>
              <Link
                href="/contact"
                className="flex items-center justify-center gap-2 bg-white hover:bg-slate-50 text-slate-900 font-extrabold px-8 py-4 rounded-xl shadow-md transition-colors text-base"
              >
                <Calendar className="w-5 h-5 text-sky-600" />
                <span>Request Same-Day Visit</span>
              </Link>
            </div>
          </div>
        </section>
      </article>
    </>
  );
}
