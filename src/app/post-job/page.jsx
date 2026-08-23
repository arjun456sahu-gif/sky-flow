// src/app/post-job/page.jsx
"use client";

import React, { useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase"; 

export default function PostJobPage() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // States
  const [category, setCategory] = useState("internship"); 
  const [companyType, setCompanyType] = useState("startup"); 
  
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");
  
  const [paymentType, setPaymentType] = useState("paid"); 
  const [currency, setCurrency] = useState("₹");
  const [amount, setAmount] = useState("");
  
  const [description, setDescription] = useState("");
  const [wordCount, setWordCount] = useState(0);

  // Email Validation
  const freeEmailDomains = ["gmail.com", "yahoo.com", "hotmail.com", "outlook.com", "icloud.com"];
  
  const validateEmail = (mail, type) => {
    setEmail(mail);
    setEmailError("");
    if (type === "corporate") {
      const isFreeEmail = freeEmailDomains.some(domain => mail.toLowerCase().endsWith(`@${domain}`));
      if (isFreeEmail && mail.includes("@")) {
        setEmailError("Corporate accounts require a valid work email (e.g. hr@company.com).");
      }
    }
  };

  const handleCompanyTypeChange = (type) => {
    setCompanyType(type);
    validateEmail(email, type);
  };

  const handleDescriptionChange = (e) => {
    const text = e.target.value;
    const words = text.trim().split(/\s+/).filter(word => word.length > 0);
    if (words.length <= 150) {
      setDescription(text);
      setWordCount(words.length);
    }
  };

  // Submit Logic
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (companyType === "corporate" && emailError) return;
    setIsSubmitting(true);

    const formData = new FormData(e.target);
    const finalStipend = paymentType === "paid" ? `${currency}${amount}` : "Unpaid";
    const loc = formData.get("location").trim();

    const payload = {
      company_name: formData.get("companyName"),
      position: formData.get("position"),
      company_type: companyType,
      contact_email: email,
      location: loc === "" ? "Remote" : loc,
      short_description: description,
      stipend: finalStipend,
      apply_url: formData.get("applyUrl"),
      is_verified: false 
    };

    const tableName = category === "job" ? "vjob" : "vinternship";

    const { error } = await supabase.from(tableName).insert([payload]);

    setIsSubmitting(false);

    if (error) {
      console.error("Error inserting data:", error);
      alert("Something went wrong. Please try again.");
    } else {
      setIsSubmitted(true);
    }
  };

  const handlePostAnother = () => {
    setIsSubmitted(false);
    setAmount("");
    setDescription("");
    setWordCount(0);
    setEmail("");
    setCategory("internship");
  };

  return (
    <div className="min-h-screen relative flex items-center justify-center py-16 px-4 sm:px-6 lg:px-8 bg-[#F0F2F5] selection:bg-slate-300 font-sans overflow-hidden">
      
      {/* 🌟 SUBTLE PEARL LIGHTING BEHIND THE GLASS */}
      <div className="absolute inset-0 z-0 pointer-events-none flex justify-center items-center">
        <div className="absolute w-[600px] h-[600px] bg-white rounded-full filter blur-[80px] opacity-100"></div>
        <div className="absolute top-10 left-20 w-[400px] h-[400px] bg-slate-200/50 rounded-full filter blur-[90px] opacity-60"></div>
      </div>

      <div className="max-w-3xl w-full z-10 relative">
        
        {!isSubmitted && (
          <div className="text-center mb-10">
            <h1 className="text-3xl sm:text-4xl font-black text-[#1A1A1A] tracking-tight mb-3">
              Post an Opportunity
            </h1>
            <p className="text-slate-500 font-medium text-lg">
              Connect with India's top verified engineering talent.
            </p>
          </div>
        )}

        {/* 📱 THE OPPO FROSTED WHITE GLASS BACKCOVER */}
        <div className="bg-white/40 backdrop-blur-[40px] rounded-[2.5rem] p-8 sm:p-14 border-[1.5px] border-white shadow-[0_24px_60px_-12px_rgba(0,0,0,0.06)] relative overflow-hidden">
          
          {/* Inner Light Reflection (Gives physical 3D thickness to the glass) */}
          <div className="absolute inset-0 rounded-[2.5rem] pointer-events-none shadow-[inset_0_1px_2px_rgba(255,255,255,0.9)]"></div>

          {isSubmitted ? (
            /* 🚀 SUCCESS STATE */
            <div className="flex flex-col items-center text-center animate-fade-in-up py-4 relative z-10">
              <div className="w-20 h-20 bg-white/60 backdrop-blur-md text-emerald-600 rounded-full flex items-center justify-center mb-6 shadow-[0_4px_20px_rgba(0,0,0,0.04)] border border-white">
                <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                </svg>
              </div>

              <h2 className="text-3xl font-black text-[#1A1A1A] mb-3 tracking-tight">Post Submitted Successfully</h2>
              <p className="text-slate-500 font-medium text-lg max-w-md mx-auto mb-10 leading-relaxed">
                Your opportunity is currently under manual review. To maintain platform quality, we verify all listings before they go live.
              </p>

              <div className="w-full max-w-md bg-white/50 backdrop-blur-md border border-white rounded-2xl p-6 text-left mb-8 shadow-[0_8px_30px_rgba(0,0,0,0.03)] shadow-inner">
                <h4 className="text-sm font-bold text-[#1A1A1A] mb-4 flex items-center gap-2">
                  <svg className="w-5 h-5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  What happens next?
                </h4>
                <ul className="space-y-3 text-sm text-slate-600 font-medium">
                  <li className="flex items-start gap-2.5">
                    <div className="w-5 h-5 rounded-full bg-white text-emerald-500 flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
                      <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                    </div>
                    Your post will be live on the platform within 24 hours.
                  </li>
                  <li className="flex items-start gap-2.5">
                    <div className="w-5 h-5 rounded-full bg-white text-emerald-500 flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
                      <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                    </div>
                    Verified candidates will start applying directly to your link.
                  </li>
                </ul>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 w-full max-w-md">
                <button 
                  onClick={handlePostAnother}
                  className="w-full sm:flex-1 py-3.5 bg-white/60 backdrop-blur-md border border-white hover:bg-white text-slate-600 font-bold rounded-xl transition-all shadow-sm"
                >
                  Post Another
                </button>
                <Link 
                  href="/"
                  className="w-full sm:flex-1 flex justify-center items-center py-3.5 bg-[#1A1A1A] hover:bg-black text-white font-bold rounded-xl transition-all shadow-[0_8px_20px_rgba(0,0,0,0.1)]"
                >
                  Back to Home
                </Link>
              </div>
            </div>
          ) : (
            
            /* 📝 THE CUT-OUT FROSTED FORM */
            <form onSubmit={handleSubmit} className="space-y-8 relative z-10">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div>
                  <label className="block text-sm font-bold text-slate-500 mb-3 uppercase tracking-wider text-[11px]">Company Type</label>
                  <div className="flex p-1 bg-white/50 backdrop-blur-md rounded-xl border border-white shadow-[inset_0_2px_4px_rgba(0,0,0,0.02)]">
                    <button type="button" onClick={() => handleCompanyTypeChange("startup")} className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all ${companyType === 'startup' ? 'bg-white text-[#1A1A1A] shadow-sm border border-white' : 'text-slate-500 hover:text-slate-700'}`}>Startup</button>
                    <button type="button" onClick={() => handleCompanyTypeChange("corporate")} className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all ${companyType === 'corporate' ? 'bg-white text-[#1A1A1A] shadow-sm border border-white' : 'text-slate-500 hover:text-slate-700'}`}>Corporate</button>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-500 mb-3 uppercase tracking-wider text-[11px]">Role Type</label>
                  <div className="flex p-1 bg-white/50 backdrop-blur-md rounded-xl border border-white shadow-[inset_0_2px_4px_rgba(0,0,0,0.02)]">
                    <button type="button" onClick={() => setCategory("internship")} className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all ${category === 'internship' ? 'bg-white text-[#1A1A1A] shadow-sm border border-white' : 'text-slate-500 hover:text-slate-700'}`}>Internship</button>
                    <button type="button" onClick={() => setCategory("job")} className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all ${category === 'job' ? 'bg-white text-[#1A1A1A] shadow-sm border border-white' : 'text-slate-500 hover:text-slate-700'}`}>Job</button>
                  </div>
                </div>
              </div>

              <div className="space-y-6 pt-2">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Company Name</label>
                    <input name="companyName" type="text" required placeholder="e.g. Acme Corp" className="w-full px-5 py-3.5 rounded-2xl outline-none transition-all text-[#1A1A1A] bg-white/60 backdrop-blur-md border border-white/80 focus:bg-white focus:border-slate-300 placeholder-slate-400 font-medium focus:ring-4 focus:ring-slate-100 shadow-[inset_0_2px_5px_rgba(0,0,0,0.01)]" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Contact Email</label>
                    <input 
                      type="email" required value={email} onChange={(e) => validateEmail(e.target.value, companyType)} 
                      placeholder={companyType === 'startup' ? "founder@startup.com" : "hr@company.com"} 
                      className={`w-full px-5 py-3.5 rounded-2xl outline-none transition-all text-[#1A1A1A] font-medium placeholder-slate-400 focus:ring-4 focus:bg-white shadow-[inset_0_2px_5px_rgba(0,0,0,0.01)] ${emailError ? 'bg-red-50/70 border border-red-200 focus:border-red-300 focus:ring-red-50' : 'bg-white/60 backdrop-blur-md border border-white/80 focus:border-slate-300 focus:ring-slate-100'}`} 
                    />
                    {emailError && <p className="text-red-500 text-xs mt-2 font-semibold">{emailError}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Position Title</label>
                    <input name="position" type="text" required placeholder={category === 'internship' ? "e.g. Frontend Intern" : "e.g. Senior Developer"} className="w-full px-5 py-3.5 rounded-2xl outline-none transition-all text-[#1A1A1A] bg-white/60 backdrop-blur-md border border-white/80 focus:bg-white focus:border-slate-300 placeholder-slate-400 font-medium focus:ring-4 focus:ring-slate-100 shadow-[inset_0_2px_5px_rgba(0,0,0,0.01)]" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Location</label>
                    <input name="location" type="text" placeholder="e.g. Bangalore (Leave blank for Remote)" className="w-full px-5 py-3.5 rounded-2xl outline-none transition-all text-[#1A1A1A] bg-white/60 backdrop-blur-md border border-white/80 focus:bg-white focus:border-slate-300 placeholder-slate-400 font-medium focus:ring-4 focus:ring-slate-100 shadow-[inset_0_2px_5px_rgba(0,0,0,0.01)]" />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Apply URL</label>
                  <input name="applyUrl" type="url" required placeholder="https://..." className="w-full px-5 py-3.5 rounded-2xl outline-none transition-all text-[#1A1A1A] bg-white/60 backdrop-blur-md border border-white/80 focus:bg-white focus:border-slate-300 placeholder-slate-400 font-medium focus:ring-4 focus:ring-slate-100 shadow-[inset_0_2px_5px_rgba(0,0,0,0.01)]" />
                </div>

                <div>
                  <div className="flex justify-between items-end mb-2">
                    <label className="block text-sm font-bold text-slate-700">Short Description</label>
                    <span className={`text-xs font-bold px-2 py-1 rounded-md ${wordCount >= 150 ? 'bg-red-50 text-red-500' : 'text-slate-400'}`}>{wordCount} / 150 words</span>
                  </div>
                  <textarea rows="3" required value={description} onChange={handleDescriptionChange} placeholder="What will they be doing?" className="w-full px-5 py-3.5 rounded-2xl outline-none transition-all text-[#1A1A1A] bg-white/60 backdrop-blur-md border border-white/80 focus:bg-white focus:border-slate-300 placeholder-slate-400 font-medium resize-none focus:ring-4 focus:ring-slate-100 shadow-[inset_0_2px_5px_rgba(0,0,0,0.01)]"></textarea>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-start pt-2">
                <div>
                  <label className="block text-sm font-bold text-slate-500 mb-3 uppercase tracking-wider text-[11px]">Compensation</label>
                  <div className="flex p-1 bg-white/50 backdrop-blur-md rounded-xl border border-white shadow-[inset_0_2px_4px_rgba(0,0,0,0.02)]">
                    <button type="button" onClick={() => setPaymentType("paid")} className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all ${paymentType === 'paid' ? 'bg-white text-[#1A1A1A] shadow-sm border border-white' : 'text-slate-500 hover:text-slate-700'}`}>Paid</button>
                    <button type="button" onClick={() => setPaymentType("unpaid")} className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all ${paymentType === 'unpaid' ? 'bg-white text-[#1A1A1A] shadow-sm border border-white' : 'text-slate-500 hover:text-slate-700'}`}>Unpaid / Equity</button>
                  </div>
                </div>

                {paymentType === "paid" && (
                  <div className="animate-fade-in-up">
                    <label className="block text-sm font-bold text-slate-500 mb-3 uppercase tracking-wider text-[11px] opacity-0">Amount</label>
                    <div className="flex bg-white/60 backdrop-blur-md border border-white/80 rounded-2xl overflow-hidden transition-all focus-within:bg-white focus-within:border-slate-300 focus-within:ring-4 focus-within:ring-slate-100 shadow-[inset_0_2px_5px_rgba(0,0,0,0.01)]">
                      <select value={currency} onChange={(e) => setCurrency(e.target.value)} className="bg-transparent border-r border-white/80 px-4 py-3.5 text-slate-600 font-bold outline-none cursor-pointer focus:bg-white">
                        <option value="₹">₹</option>
                        <option value="$">$</option>
                      </select>
                      <input type="text" required={paymentType === "paid"} value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="e.g. 25000" className="w-full px-4 py-3.5 outline-none text-[#1A1A1A] font-semibold bg-transparent placeholder-slate-400" />
                    </div>
                  </div>
                )}
              </div>

              {/* 📷 PREMIUM CAMERA MODULE BUTTON (MATTE ONYX) */}
              <div className="pt-6">
                <button 
                  type="submit" 
                  disabled={isSubmitting || (companyType === "corporate" && emailError)}
                  className="w-full py-4 bg-[#18181B] hover:bg-[#27272A] text-white font-bold rounded-2xl shadow-[0_12px_24px_-8px_rgba(0,0,0,0.2)] transition-all active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed flex justify-center items-center gap-2 border border-[#333]"
                >
                  {isSubmitting ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white/70" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      <span className="text-white/90">Processing & Verifying...</span>
                    </>
                  ) : (
                    "Submit Post for Verification"
                  )}
                </button>
              </div>

            </form>
          )}
        </div>
      </div>
    </div>
  );
}