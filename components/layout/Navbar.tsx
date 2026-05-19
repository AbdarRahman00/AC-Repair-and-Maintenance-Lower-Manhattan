"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone, Menu, X, ChevronDown, Flame, ShieldCheck } from "lucide-react";
import { servicesData } from "@/lib/servicesData";

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close menus on page change
  useEffect(() => {
    setIsOpen(false);
    setDropdownOpen(false);
    setMobileServicesOpen(false);
  }, [pathname]);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Service Areas", href: "/#service-areas" },
    { name: "Reviews", href: "/reviews" },
    { name: "Contact", href: "/contact" },
  ];

  const services = Object.values(servicesData);

  return (
    <>
      {/* Top Emergency Bar */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white py-2.5 px-4 text-xs sm:text-sm font-medium border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex items-center gap-2 text-orange-500 font-semibold animate-pulse">
            <Flame className="w-4 h-4 fill-orange-500" />
            <span>24/7 Same-Day Emergency Service in Lower Manhattan</span>
          </div>
          <div className="flex items-center gap-4 text-slate-300">
            <div className="hidden md:flex items-center gap-1.5 text-sky-400 font-medium">
              <ShieldCheck className="w-4 h-4" />
              <span>Licensed & Insured #1295722</span>
            </div>
            <a href="tel:(646) 921-4202" className="hover:text-white transition-colors flex items-center gap-1">
              <span className="text-slate-400">Call HVAC Dispatch:</span>
              <strong className="text-white hover:text-orange-500 transition-colors">(646) 921-4202</strong>
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Navbar */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-lg border-b border-slate-100 py-3"
            : "bg-white py-4 border-b border-slate-100"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex flex-col group">
            <span className="text-lg sm:text-xl font-extrabold tracking-tight text-slate-900 group-hover:text-sky-600 transition-colors flex items-center gap-1.5">
              AC REPAIR & MAINTENANCE
            </span>
            <span className="text-[10px] sm:text-xs font-bold text-sky-600 tracking-wider uppercase">
              Lower Manhattan NYC
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            <Link
              href="/"
              className={`text-sm font-semibold transition-colors hover:text-sky-600 ${
                pathname === "/" ? "text-sky-600" : "text-slate-700"
              }`}
            >
              Home
            </Link>
            <Link
              href="/about"
              className={`text-sm font-semibold transition-colors hover:text-sky-600 ${
                pathname === "/about" ? "text-sky-600" : "text-slate-700"
              }`}
            >
              About
            </Link>

            {/* Services Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setDropdownOpen(true)}
              onMouseLeave={() => setDropdownOpen(false)}
            >
              <button
                className={`flex items-center gap-1 text-sm font-semibold transition-colors hover:text-sky-600 focus:outline-none ${
                  pathname.startsWith("/services") ? "text-sky-600" : "text-slate-700"
                }`}
              >
                Services
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${dropdownOpen ? "rotate-180" : ""}`} />
              </button>

              {/* Mega-Dropdown Menu (15 services structured beautifully) */}
              <div
                className={`absolute left-1/2 -translate-x-1/2 top-full pt-4 w-[600px] transition-all duration-200 ${
                  dropdownOpen ? "opacity-100 translate-y-0 visible" : "opacity-0 translate-y-2 invisible pointer-events-none"
                }`}
              >
                <div className="bg-white border border-slate-200 shadow-2xl rounded-2xl p-6 grid grid-cols-2 gap-4">
                  <div className="col-span-2 pb-2 border-b border-slate-100 flex justify-between items-center">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Our Specialized HVAC Services</span>
                    <Link href="/services" className="text-xs font-bold text-sky-600 hover:text-sky-700 hover:underline">
                      View All Services &rarr;
                    </Link>
                  </div>
                  {services.map((service) => (
                    <Link
                      key={service.slug}
                      href={`/services/${service.slug}`}
                      className="group flex flex-col p-2 rounded-lg hover:bg-slate-50 transition-colors"
                    >
                      <span className="text-sm font-bold text-slate-800 group-hover:text-sky-600 transition-colors">
                        {service.title}
                      </span>
                      <span className="text-xs text-slate-500 line-clamp-1">
                        {service.shortDesc}
                      </span>
                    </Link>
                  ))}
                  <div className="col-span-2 pt-3 border-t border-slate-100 bg-orange-50/50 -mx-6 -mb-6 p-4 rounded-b-2xl flex justify-between items-center px-6">
                    <span className="text-xs text-slate-600 font-medium">Need immediate dispatch in Lower Manhattan?</span>
                    <a
                      href="tel:(646) 921-4202"
                      className="flex items-center gap-1 bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs px-3 py-1.5 rounded-lg shadow-sm transition-colors"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      (646) 921-4202
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <Link
              href="/#service-areas"
              className="text-sm font-semibold transition-colors hover:text-sky-600 text-slate-700"
            >
              Service Areas
            </Link>
            <Link
              href="/reviews"
              className={`text-sm font-semibold transition-colors hover:text-sky-600 ${
                pathname === "/reviews" ? "text-sky-600" : "text-slate-700"
              }`}
            >
              Reviews
            </Link>
            <Link
              href="/contact"
              className={`text-sm font-semibold transition-colors hover:text-sky-600 ${
                pathname === "/contact" ? "text-sky-600" : "text-slate-700"
              }`}
            >
              Contact
            </Link>
          </nav>

          {/* Desktop CTA Call Button */}
          <div className="hidden lg:flex items-center">
            <a
              href="tel:(646) 921-4202"
              className="flex items-center gap-2 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-extrabold px-5 py-2.5 rounded-xl shadow-md transition-all active:scale-95 text-sm"
            >
              <Phone className="w-4 h-4 fill-white" />
              <span>(646) 921-4202</span>
            </a>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden text-slate-700 hover:text-sky-600 focus:outline-none p-1.5"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Nav Drawer */}
        <div
          className={`lg:hidden fixed inset-x-0 top-[110px] sm:top-[98px] bottom-0 z-30 bg-white/98 backdrop-blur-md shadow-xl border-t border-slate-100 flex flex-col transition-all duration-300 ${
            isOpen ? "opacity-100 translate-y-0 visible" : "opacity-0 -translate-y-4 invisible pointer-events-none"
          }`}
        >
          <div className="flex-1 overflow-y-auto px-6 py-8 flex flex-col gap-6">
            <Link
              href="/"
              onClick={() => setIsOpen(false)}
              className={`text-lg font-bold border-b border-slate-50 pb-2 ${
                pathname === "/" ? "text-sky-600" : "text-slate-800"
              }`}
            >
              Home
            </Link>
            <Link
              href="/about"
              onClick={() => setIsOpen(false)}
              className={`text-lg font-bold border-b border-slate-50 pb-2 ${
                pathname === "/about" ? "text-sky-600" : "text-slate-800"
              }`}
            >
              About
            </Link>

            {/* Mobile Services Accordion */}
            <div className="border-b border-slate-50 pb-2">
              <button
                onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                className="w-full flex justify-between items-center text-lg font-bold text-slate-800 focus:outline-none"
              >
                <span>Services</span>
                <ChevronDown
                  className={`w-5 h-5 text-slate-500 transition-transform duration-200 ${
                    mobileServicesOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              <div
                className={`grid transition-all duration-300 ease-in-out ${
                  mobileServicesOpen ? "grid-rows-[1fr] opacity-100 pt-4" : "grid-rows-[0fr] opacity-0 pointer-events-none"
                }`}
              >
                <div className="overflow-hidden flex flex-col gap-3 pl-3 border-l border-sky-100">
                  {services.map((service) => (
                    <Link
                      key={service.slug}
                      href={`/services/${service.slug}`}
                      onClick={() => setIsOpen(false)}
                      className="text-sm font-semibold text-slate-600 hover:text-sky-600 transition-colors"
                    >
                      {service.title}
                    </Link>
                  ))}
                  <Link
                    href="/services"
                    onClick={() => setIsOpen(false)}
                    className="text-sm font-bold text-sky-600 hover:text-sky-700 hover:underline pt-1"
                  >
                    View All Services &rarr;
                  </Link>
                </div>
              </div>
            </div>

            <Link
              href="/#service-areas"
              onClick={() => setIsOpen(false)}
              className="text-lg font-bold border-b border-slate-50 pb-2 text-slate-800"
            >
              Service Areas
            </Link>
            <Link
              href="/reviews"
              onClick={() => setIsOpen(false)}
              className={`text-lg font-bold border-b border-slate-50 pb-2 ${
                pathname === "/reviews" ? "text-sky-600" : "text-slate-800"
              }`}
            >
              Reviews
            </Link>
            <Link
              href="/contact"
              onClick={() => setIsOpen(false)}
              className={`text-lg font-bold border-b border-slate-50 pb-2 ${
                pathname === "/contact" ? "text-sky-600" : "text-slate-800"
              }`}
            >
              Contact
            </Link>

            {/* Mobile Emergency Dispatch Highlight */}
            <div className="mt-4 p-5 rounded-2xl bg-slate-900 text-white flex flex-col gap-4 shadow-md">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-orange-500 animate-ping"></span>
                <span className="text-xs font-bold uppercase tracking-wider text-orange-400">Emergency Dispatch</span>
              </div>
              <p className="text-xs text-slate-300">
                Experiencing a heating or cooling failure? Our local Manhattan team is available 24/7. Same-day restoration guaranteed.
              </p>
              <a
                href="tel:(646) 921-4202"
                className="flex items-center justify-center gap-2 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-bold py-3 px-4 rounded-xl shadow-lg transition-transform active:scale-95"
              >
                <Phone className="w-5 h-5 fill-white" />
                <span>Call (646) 921-4202</span>
              </a>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
