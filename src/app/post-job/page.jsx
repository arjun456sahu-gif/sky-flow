

// src/app/post-job/page.jsx
"use client";

import React, { useState } from "react";
import Link from "next/link";
// अपने supabase client का सही पाथ यहाँ डालें
import { supabase } from "@/lib/supabase"; 

export default function PostJobPage() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // States
  const [companyType, setCompanyType] = useState("startup"); 
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");
  
  const [paymentType, setPaymentType] = useState("paid"); 
  const [currency, setCurrency] = useState("₹");
  const [amount, setAmount] = useState("");
  
  const [description, setDescription] = useState("");
  const [wordCount, setWordCount] = useState(0);

  // Logic
  const freeEmailDomains = ["gmail.com", "yahoo.com", "hotmail.com", "outlook.com", "icloud.com"];
  
  const validateEmail = (mail, type) => {
    setEmail(mail);
    setEmailError("");
    if (type === "corporate") {
      const isFreeEmail = freeEmailDomains.some(domain => mail.toLowerCase().endsWith(`@${domain}`));
      if (isFreeEmail && mail.includes("@")) {
        setEmailError("Corporate accounts require a valid work email (e.g., name@company.com).");
      }
    }
  };

  const handleDescriptionChange = (e) => {
    const text = e.target.value;
    const words = text.trim().split(/\s+/).filter(word => word.length > 0);
    if (words.length <= 150) {
      setDescription(text);
      setWordCount(words.length);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (companyType === "corporate" && emailError) return;
    setIsSubmitting(true);

    // फॉर्म से डायरेक्ट डेटा उठाना
    const formData = new FormData(e.target);
    
    const payload = {
      company_name: formData.get("companyName"),
      company_type: companyType,
      contact_email: email,
      role_title: formData.get("roleTitle"),
      required_skills: formData.get("requiredSkills"),
      short_description: description,
      payment_type: paymentType,
      currency: paymentType === "paid" ? currency : null,
      amount: paymentType === "paid" ? amount : null,
      status: 'pending' // डिफ़ॉल्ट स्टेटस
    };

    // Supabase में डेटा इंसर्ट करना
    const { error } = await supabase
      .from('verifyjob')
      .insert([payload]);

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
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] flex items-center justify-center py-16 px-4 sm:px-6 lg:px-8 selection:bg-indigo-100 selection:text-indigo-900">
      <div className="max-w-3xl w-full">
        
        {!isSubmitted && (
          <div className="text-center mb-10">
            <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight mb-3">
              Post an Opportunity
            </h1>
            <p className="text-slate-500 font-medium text-lg">
              Connect with India's top 1% pre-verified engineering talent.
            </p>
          </div>
        )}

        <div className="bg-white rounded-[2rem] p-8 sm:p-12 border border-slate-200/60 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)] relative overflow-hidden">
          
          {isSubmitted ? (
            /* 🚀 SUCCESS STATE */
            <div className="flex flex-col items-center text-center animate-fade-in-up py-6">
              <div className="w-20 h-20 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center mb-6 shadow-sm border border-emerald-100">
                <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                </svg>
              </div>

              <h2 className="text-3xl font-black text-slate-900 mb-3 tracking-tight">Post Submitted Successfully</h2>
              <p className="text-slate-500 font-medium text-lg max-w-md mx-auto mb-10 leading-relaxed">
                Your opportunity is currently under manual review. To maintain platform quality, we verify all listings before they go live.
              </p>

              <div className="w-full max-w-md bg-slate-50 border border-slate-200/80 rounded-2xl p-6 text-left mb-8 shadow-sm">
                <h4 className="text-sm font-bold text-slate-900 mb-4 flex items-center gap-2">
                  <svg className="w-5 h-5 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  What happens next?
                </h4>
                <ul className="space-y-3 text-sm text-slate-600 font-medium">
                  <li className="flex items-start gap-2.5">
                    <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5">
                      <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                    </div>
                    Your post will be live on the platform within the next 24 hours.
                  </li>
                  <li className="flex items-start gap-2.5">
                    <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5">
                      <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                    </div>
                    Pre-verified candidates will start applying directly to your provided link.
                  </li>
                </ul>
              </div>

              <div className="text-sm text-slate-500 font-medium mb-10">
                Need to make changes or have queries? Reach out at <br className="sm:hidden" />
                <a href="mailto:arjun@skyflowui.com" className="font-bold text-indigo-600 hover:text-indigo-700 underline decoration-indigo-200 hover:decoration-indigo-600 transition-all">arjun@skyflowui.com</a>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 w-full max-w-md">
                <button 
                  onClick={handlePostAnother}
                  className="w-full sm:flex-1 py-3.5 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold rounded-xl transition-all active:scale-95 shadow-sm"
                >
                  Post Another Role
                </button>
                <Link 
                  href="/"
                  className="w-full sm:flex-1 flex justify-center items-center py-3.5 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl transition-all active:scale-95 shadow-lg shadow-slate-900/10"
                >
                  Back to Home
                </Link>
              </div>
            </div>
          ) : (
            
            /* 📝 THE FORM */
            <form onSubmit={handleSubmit} className="space-y-10">
              
              <div className="space-y-6">
                <div className="flex items-center gap-3 border-b border-slate-100 pb-2">
                  <span className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600 font-bold">1</span>
                  <h3 className="text-lg font-bold text-slate-900">Company Details</h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Company Name *</label>
                    <input name="companyName" type="text" required placeholder="e.g. Acme Corp" className="w-full px-5 py-3.5 rounded-2xl border border-slate-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all text-slate-700 bg-slate-50/50 hover:bg-slate-50 focus:bg-white placeholder-slate-400 font-medium" />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Company Type *</label>
                    <div className="flex p-1.5 bg-slate-100 rounded-2xl">
                      <button type="button" onClick={() => { setCompanyType("startup"); validateEmail(email, "startup"); }} className={`flex-1 py-2 text-sm font-semibold rounded-xl transition-all duration-200 ${companyType === 'startup' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}>
                        Startup
                      </button>
                      <button type="button" onClick={() => { setCompanyType("corporate"); validateEmail(email, "corporate"); }} className={`flex-1 py-2 text-sm font-semibold rounded-xl transition-all duration-200 ${companyType === 'corporate' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}>
                        Corporate
                      </button>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Contact Email *</label>
                  <input 
                    type="email" 
                    required 
                    value={email}
                    onChange={(e) => validateEmail(e.target.value, companyType)}
                    placeholder={companyType === 'startup' ? "founder@gmail.com or hello@startup.com" : "hr@company.com"}
                    className={`w-full px-5 py-3.5 rounded-2xl border outline-none transition-all text-slate-700 font-medium placeholder-slate-400 ${emailError ? 'border-red-400 bg-red-50 focus:ring-4 focus:ring-red-500/10' : 'border-slate-200 bg-slate-50/50 hover:bg-slate-50 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 focus:bg-white'}`}
                  />
                  {emailError && <p className="text-red-500 text-sm mt-2 font-medium flex items-center gap-1.5"><svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" /></svg>{emailError}</p>}
                </div>
              </div>

              <div className="space-y-6 pt-4">
                <div className="flex items-center gap-3 border-b border-slate-100 pb-2">
                  <span className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600 font-bold">2</span>
                  <h3 className="text-lg font-bold text-slate-900">Role Information</h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Role Title *</label>
                    <input name="roleTitle" type="text" required placeholder="e.g. Frontend Engineer" className="w-full px-5 py-3.5 rounded-2xl border border-slate-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all text-slate-700 bg-slate-50/50 hover:bg-slate-50 focus:bg-white placeholder-slate-400 font-medium" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Required Skills *</label>
                    <input name="requiredSkills" type="text" required placeholder="e.g. React, Next.js, Node" className="w-full px-5 py-3.5 rounded-2xl border border-slate-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all text-slate-700 bg-slate-50/50 hover:bg-slate-50 focus:bg-white placeholder-slate-400 font-medium" />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-end mb-2">
                    <label className="block text-sm font-semibold text-slate-700">Short Description *</label>
                    <span className={`text-xs font-bold px-2 py-1 rounded-md ${wordCount >= 150 ? 'bg-red-50 text-red-600' : 'bg-slate-100 text-slate-500'}`}>
                      {wordCount} / 150 words
                    </span>
                  </div>
                  <textarea 
                    rows="3" 
                    required
                    value={description}
                    onChange={handleDescriptionChange}
                    placeholder="Briefly describe the responsibilities..."
                    className="w-full px-5 py-3.5 rounded-2xl border border-slate-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all text-slate-700 bg-slate-50/50 hover:bg-slate-50 focus:bg-white placeholder-slate-400 font-medium resize-none"
                  ></textarea>
                </div>
              </div>

              <div className="space-y-6 pt-4">
                <div className="flex items-center gap-3 border-b border-slate-100 pb-2">
                  <span className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600 font-bold">3</span>
                  <h3 className="text-lg font-bold text-slate-900">Compensation</h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-start">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Payment Type *</label>
                    <div className="flex p-1.5 bg-slate-100 rounded-2xl">
                      <button type="button" onClick={() => setPaymentType("paid")} className={`flex-1 py-2 text-sm font-semibold rounded-xl transition-all duration-200 ${paymentType === 'paid' ? 'bg-white text-emerald-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}>
                        Paid Role
                      </button>
                      <button type="button" onClick={() => setPaymentType("unpaid")} className={`flex-1 py-2 text-sm font-semibold rounded-xl transition-all duration-200 ${paymentType === 'unpaid' ? 'bg-white text-orange-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}>
                        Unpaid / Equity
                      </button>
                    </div>
                  </div>

                  {paymentType === "paid" && (
                    <div className="animate-fade-in-up">
                      <label className="block text-sm font-semibold text-slate-700 mb-2">Monthly Amount *</label>
                      <div className="flex bg-slate-50/50 border border-slate-200 rounded-2xl overflow-hidden focus-within:border-indigo-500 focus-within:ring-4 focus-within:ring-indigo-500/10 transition-all focus-within:bg-white">
                        <select 
                          value={currency}
                          onChange={(e) => setCurrency(e.target.value)}
                          className="bg-transparent border-r border-slate-200 px-4 py-3.5 text-slate-700 font-bold outline-none cursor-pointer"
                        >
                          <option value="₹">₹ INR</option>
                          <option value="$">$ USD</option>
                        </select>
                        <input 
                          type="number" 
                          required={paymentType === "paid"}
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          placeholder="25000"
                          min="0"
                          className="w-full px-4 py-3.5 outline-none text-slate-900 font-semibold bg-transparent placeholder-slate-400"
                        />
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="pt-6">
                <button 
                  type="submit" 
                  disabled={isSubmitting || (companyType === "corporate" && emailError)}
                  className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-2xl shadow-[0_8px_20px_-6px_rgba(79,70,229,0.5)] transition-all active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed flex justify-center items-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Processing & Verifying...
                    </>
                  ) : (
                    "Submit Post for Verification"
                  )}
                </button>
                <p className="text-center text-xs text-slate-400 font-medium mt-5">
                  Secure submission. Spam or unverified companies will be permanently banned.
                </p>
              </div>

            </form>
          )}
          
        </div>
      </div>
    </div>
  );
}