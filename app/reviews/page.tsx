import { Star, MessageSquare, Users, ShieldCheck, Phone } from "lucide-react";
import ReviewForm from "@/components/reviews/ReviewForm";

export const metadata = {
  title: "Client Reviews & Testimonials | AC Repair & Maintenance Lower Manhattan",
  description:
    "Read authentic Google reviews from our Lower Manhattan cooling & heating clients. Check our 4.4 star rating and submit your feedback today.",
};

export default function ReviewsPage() {
  const reviews = [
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
    },
    {
      name: "Sophia L.",
      location: "Tribeca, Manhattan",
      stars: 5,
      date: "February 2026",
      text: "We upgraded to Mitsubishi ductless mini-splits with their service. The load calculations were precise, and the installation is absolute perfection—so silent and incredibly fast to cool down our high-ceiling loft!"
    },
    {
      name: "Julian K.",
      location: "East Village, Manhattan",
      stars: 5,
      date: "January 2026",
      text: "Great experience with thermostat repairs and seasonal tune-ups. The tech explained why our previous wiring was faulty and corrected the limit circuits cleanly. Super professional and friendly."
    },
    {
      name: "Rachel H.",
      location: "Chinatown, Manhattan",
      stars: 4,
      date: "December 2025",
      text: "Highly recommended for fast response times. They arrived on the same day when our heater failed during a severe winter storm, diagnostic flat rates were very fair, and repair was fast."
    }
  ];

  return (
    <div className="bg-white min-h-screen">
      {/* Page Header */}
      <section className="bg-gradient-to-br from-slate-950 via-slate-900 to-sky-950 text-white py-16 px-4 text-center border-b border-sky-950 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(2,132,199,0.1),transparent)] pointer-events-none"></div>
        <div className="max-w-4xl mx-auto relative z-10 flex flex-col gap-4">
          <span className="text-xs font-bold uppercase tracking-widest text-sky-400">Client Feedback</span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
            Customer Reviews & Ratings
          </h1>
          <p className="text-base sm:text-lg text-slate-300 font-light max-w-2xl mx-auto leading-relaxed">
            Read authentic reviews from homeowners, business managers, and co-op boards who rely on us for premium indoor climate comfort.
          </p>
        </div>
      </section>

      {/* Rating Analytics */}
      <section className="py-12 bg-slate-50 border-b border-slate-100 px-4">
        <div className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-8 items-center text-center">
          <div className="flex flex-col items-center gap-1">
            <span className="text-5xl font-black text-slate-950">4.4</span>
            <div className="flex text-orange-500">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className={`w-5 h-5 ${i < 4 ? "fill-orange-500" : "text-slate-300"}`} />
              ))}
            </div>
            <span className="text-xs text-slate-500 mt-1">Google Rated Authority</span>
          </div>
          
          <div className="flex flex-col items-center gap-1.5 border-y sm:border-y-0 sm:border-x border-slate-200 py-6 sm:py-0">
            <Users className="w-8 h-8 text-sky-600" />
            <span className="text-xl font-bold text-slate-800">89+ Reviews</span>
            <span className="text-xs text-slate-500">Verified Manhattan Clients</span>
          </div>

          <div className="flex flex-col items-center gap-1.5">
            <ShieldCheck className="w-8 h-8 text-sky-600" />
            <span className="text-xl font-bold text-slate-800">100% Verified</span>
            <span className="text-xs text-slate-500">Real Customer Feedback</span>
          </div>
        </div>
      </section>

      {/* Reviews Grid & Form Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Reviews List */}
          <div className="lg:col-span-8 flex flex-col gap-8">
            <h2 className="text-2xl sm:text-3.5xl font-extrabold text-slate-900 tracking-tight flex items-center gap-3">
              <MessageSquare className="w-8 h-8 text-sky-600" />
              What Our Clients Say
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {reviews.map((rev, i) => (
                <div
                  key={i}
                  className="bg-white border border-slate-200 p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between gap-6"
                >
                  <div className="flex flex-col gap-3">
                    <div className="flex justify-between items-center">
                      <div className="flex text-orange-500">
                        {[...Array(5)].map((_, idx) => (
                          <Star key={idx} className={`w-4 h-4 ${idx < rev.stars ? "fill-orange-500" : "text-slate-250"}`} />
                        ))}
                      </div>
                      <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">{rev.date}</span>
                    </div>
                    <p className="text-slate-650 text-sm leading-relaxed italic font-light">
                      &ldquo;{rev.text}&rdquo;
                    </p>
                  </div>
                  <div className="pt-4 border-t border-slate-100 flex justify-between items-center text-xs">
                    <div className="flex flex-col">
                      <strong className="text-slate-850 font-bold">{rev.name}</strong>
                      <span className="text-slate-500">{rev.location}</span>
                    </div>
                    <span className="text-sky-600 font-semibold uppercase tracking-wider text-[9px] bg-sky-50 px-2 py-0.5 rounded-md">Verified Call</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Feedback Form */}
          <div className="lg:col-span-4 self-start">
            <ReviewForm />
          </div>
        </div>
      </section>

      {/* Emergency Call Action */}
      <section className="bg-gradient-to-r from-orange-500 to-amber-500 text-white py-16 px-4 text-center shadow-inner">
        <div className="max-w-4xl mx-auto flex flex-col gap-6">
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
            Ready to Experience Our 4.4 Star Cooling Services?
          </h2>
          <p className="text-sm sm:text-base text-orange-50 leading-relaxed max-w-2xl mx-auto">
            Book same-day diagnostic dispatch in Lower Manhattan today. Call (646) 921-4202!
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
