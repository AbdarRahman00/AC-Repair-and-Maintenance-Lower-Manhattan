"use client";

import { useState } from "react";

export default function ReviewForm() {
  const [name, setName] = useState("");
  const [neighborhood, setNeighborhood] = useState("");
  const [rating, setRating] = useState("5");
  const [text, setText] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Thank you for your feedback! Your review has been submitted for verification.");
    setName("");
    setNeighborhood("");
    setRating("5");
    setText("");
  };

  return (
    <div className="bg-slate-50 border border-slate-200 rounded-3xl p-8 shadow-sm flex flex-col gap-6 w-full">
      <div>
        <h3 className="text-xl font-bold text-slate-900 mb-1">Leave A Review</h3>
        <p className="text-xs text-slate-500 leading-relaxed">
          Had a premium heating or cooling service experience with us? We appreciate your feedback.
        </p>
      </div>
      
      <form onSubmit={handleSubmit} className="flex flex-col gap-4 text-sm">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="rev-name" className="text-xs font-bold text-slate-700 uppercase">Your Name</label>
          <input
            id="rev-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Rachel H."
            className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-sky-500"
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="rev-neighborhood" className="text-xs font-bold text-slate-700 uppercase">NYC Neighborhood</label>
          <input
            id="rev-neighborhood"
            type="text"
            required
            value={neighborhood}
            onChange={(e) => setNeighborhood(e.target.value)}
            placeholder="e.g. Tribeca, SoHo"
            className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-sky-500"
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="rev-rating" className="text-xs font-bold text-slate-700 uppercase">Rating Star Count</label>
          <select
            id="rev-rating"
            value={rating}
            onChange={(e) => setRating(e.target.value)}
            className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-sky-500 text-slate-700"
          >
            <option value="5">5 Stars (Excellent)</option>
            <option value="4">4 Stars (Very Good)</option>
            <option value="3">3 Stars (Satisfactory)</option>
            <option value="2">2 Stars (Poor)</option>
            <option value="1">1 Star (Very Poor)</option>
          </select>
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="rev-text" className="text-xs font-bold text-slate-700 uppercase">Review Text</label>
          <textarea
            id="rev-text"
            rows={4}
            required
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Tell us about the HVAC repair or maintenance service..."
            className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-sky-500 text-slate-700 resize-none"
          ></textarea>
        </div>
        <button
          type="submit"
          className="w-full bg-sky-600 hover:bg-sky-700 text-white font-extrabold py-3.5 rounded-xl shadow-md transition-colors mt-2 cursor-pointer"
        >
          Submit Feedback
        </button>
      </form>
    </div>
  );
}
