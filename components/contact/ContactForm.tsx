"use client";

import { useState } from "react";
import { Sparkles } from "lucide-react";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [category, setCategory] = useState("repair");
  const [desc, setDesc] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Thank you! Your priority booking has been received. Our team will contact you shortly.");
    setName("");
    setPhone("");
    setEmail("");
    setAddress("");
    setCategory("repair");
    setDesc("");
  };

  return (
    <div className="bg-white border border-slate-200 rounded-3xl p-8 shadow-lg relative w-full">
      <div className="absolute top-6 right-6 text-orange-500">
        <Sparkles className="w-5 h-5 animate-pulse" />
      </div>
      <h3 className="text-xl font-bold text-slate-900 mb-1">Book Dispatch Online</h3>
      <p className="text-xs text-slate-500 mb-6">Complete our priority dispatch request form. We will contact you immediately.</p>
      
      <form onSubmit={handleSubmit} className="flex flex-col gap-4 text-sm">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="cnt-name" className="text-xs font-bold text-slate-700 uppercase">Your Name</label>
            <input
              id="cnt-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="John Doe"
              className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-sky-500"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="cnt-phone" className="text-xs font-bold text-slate-700 uppercase">Phone Number</label>
            <input
              id="cnt-phone"
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="(212) 555-0199"
              className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-sky-500"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="cnt-email" className="text-xs font-bold text-slate-700 uppercase">Email Address</label>
            <input
              id="cnt-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="john@example.com"
              className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-sky-500"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="cnt-address" className="text-xs font-bold text-slate-700 uppercase">Street Address</label>
            <input
              id="cnt-address"
              type="text"
              required
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="e.g. 240 Mott St"
              className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-sky-500"
            />
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="cnt-category" className="text-xs font-bold text-slate-700 uppercase">Service Category</label>
          <select
            id="cnt-category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-sky-500 text-slate-700"
          >
            <option value="repair">Emergency AC Repair</option>
            <option value="maintenance">AC Maintenance & Tune-Up</option>
            <option value="installation">New AC System Installation</option>
            <option value="ptac">PTAC Wall Unit Repair</option>
            <option value="heating">Boiler / Heating Repair</option>
            <option value="commercial">Commercial HVAC Services</option>
          </select>
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="cnt-desc" className="text-xs font-bold text-slate-700 uppercase">Describe The Problem</label>
          <textarea
            id="cnt-desc"
            rows={4}
            required
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
            placeholder="e.g. AC turns on but only blows lukewarm air. Thermostat displays an error code..."
            className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-sky-500 text-slate-700 resize-none"
          ></textarea>
        </div>

        <button
          type="submit"
          className="w-full bg-sky-600 hover:bg-sky-700 text-white font-extrabold py-3.5 rounded-xl shadow-md transition-colors mt-2 cursor-pointer"
        >
          Send Priority Booking Request
        </button>
      </form>
    </div>
  );
}
