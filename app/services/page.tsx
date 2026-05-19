import Link from "next/link";
import { ArrowRight, Phone, ShieldCheck, Clock, Wind, Wrench, Cpu, Flame, Thermometer, Activity, Zap, Grid, Layers, Building, Gauge, ToggleRight, Filter } from "lucide-react";
import { servicesData } from "@/lib/servicesData";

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
    default: return <ShieldCheck className={className} />;
  }
}

export const metadata = {
  title: "Professional HVAC & AC Services Lower Manhattan | All Cooling Repairs",
  description: "Explore our 15 certified HVAC services in Lower Manhattan. Same-day AC repairs, preventative maintenance, PTAC solutions, and furnace heating repairs.",
};

export default function ServicesPage() {
  const services = Object.values(servicesData);

  return (
    <div className="bg-white min-h-screen">
      {/* Page Header */}
      <section className="bg-gradient-to-br from-slate-950 via-slate-900 to-sky-950 text-white py-16 px-4 text-center border-b border-sky-950 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(2,132,199,0.1),transparent)] pointer-events-none"></div>
        <div className="max-w-4xl mx-auto relative z-10 flex flex-col gap-5">
          <div className="inline-flex items-center gap-1.5 bg-sky-500/10 border border-sky-400/20 text-sky-400 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mx-auto">
            <Clock className="w-3.5 h-3.5" />
            <span>24/7 same-day dispatch</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
            Our 15 Specialized <span className="text-sky-400">HVAC Services</span>
          </h1>
          <p className="text-base sm:text-lg text-slate-300 font-light max-w-2xl mx-auto leading-relaxed">
            From single-room PTAC wall sleeve repairs to multi-zone commercial HVAC systems, our certified local Manhattan technicians guarantee premium quality and rapid response.
          </p>
          <div className="flex justify-center pt-2">
            <a
              href="tel:(646) 921-4202"
              className="flex items-center gap-2 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-extrabold px-6 py-3 rounded-xl shadow-lg transition-transform active:scale-95 text-sm"
            >
              <Phone className="w-4 h-4 fill-white animate-pulse" />
              <span>Call Dispatch Now: (646) 921-4202</span>
            </a>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto flex flex-col gap-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, i) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all flex flex-col justify-between group"
              >
                <div className="flex flex-col gap-4">
                  <div className="w-12 h-12 rounded-xl bg-sky-50 border border-sky-100 flex justify-center items-center text-sky-600 group-hover:bg-sky-600 group-hover:text-white transition-all shadow-sm">
                    {getServiceIcon(service.iconName, "w-6 h-6")}
                  </div>
                  <div className="flex flex-col gap-2">
                    <h2 className="text-xl font-bold text-slate-850 group-hover:text-sky-600 transition-colors">
                      {service.title}
                    </h2>
                    <p className="text-slate-500 text-sm leading-relaxed line-clamp-3">
                      {service.shortDesc}
                    </p>
                  </div>
                </div>
                <div className="pt-6 border-t border-slate-100 mt-6 flex justify-between items-center text-xs font-bold text-sky-600">
                  <span>Learn about {service.title}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Signal Banner */}
      <section className="py-12 bg-slate-50 border-t border-slate-100">
        <div className="max-w-5xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
          <div className="flex flex-col items-center gap-2">
            <ShieldCheck className="w-8 h-8 text-sky-600" />
            <h3 className="font-bold text-slate-800 text-base">Licensed & Insured</h3>
            <p className="text-xs text-slate-500">Official NYC contractor licenses complying with co-op board approvals.</p>
          </div>
          <div className="flex flex-col items-center gap-2">
            <Clock className="w-8 h-8 text-sky-600" />
            <h3 className="font-bold text-slate-800 text-base">24/7 Same-Day Dispatch</h3>
            <p className="text-xs text-slate-500">Same-day response is our guarantee. Local Manhattan dispatch centers.</p>
          </div>
          <div className="flex flex-col items-center gap-2">
            <Wrench className="w-8 h-8 text-sky-600" />
            <h3 className="font-bold text-slate-800 text-base">All HVAC Brands</h3>
            <p className="text-xs text-slate-500">Mitsubishi, Daikin, Carrier, Amana, Friedrich, Islandaire and more.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
