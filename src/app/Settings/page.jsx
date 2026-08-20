// src/app/settings/page.jsx
"use client";

import Header from "@/components/Header";

import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";

export default function SettingsPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState({ type: "", text: "" });
  
  // Form States
  const [fullName, setFullName] = useState("");
  const [username, setUsername] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  
  // Skills States
  const [skills, setSkills] = useState([]);
  const [skillInput, setSkillInput] = useState("");

  // ==========================================
  // 📖 READ OPERATION (CRUD - R)
  // ==========================================
  useEffect(() => {
    async function getProfile() {
      try {
        const { data: { session } } = await supabase.auth.getSession();
        if (!session) {
          router.push("/login");
          return;
        }

        setEmail(session.user.email);

        // FIX 1: .maybeSingle() taaki naye user ko laal error na aaye
        const { data, error } = await supabase
          .from("profiles")
          .select("username, full_name, phone, skills")
          .eq("id", session.user.id)
          .maybeSingle();

        if (error) throw error;

        if (data) {
          setUsername(data.username || "");
          setFullName(data.full_name || "");
          setPhone(data.phone || "");
          setSkills(data.skills || []);
        }
      } catch (err) {
        console.error("Error loading profile:", err);
      } finally {
        setLoading(false);
      }
    }
    getProfile();
  }, [router]);


  // ==========================================
  // 📝 CREATE & UPDATE OPERATION (CRUD - C & U)
  // ==========================================
  const updateProfile = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage({ type: "", text: "" });

    try {
      const { data: { session } } = await supabase.auth.getSession();
      
      const { error } = await supabase.from("profiles").upsert({
        id: session.user.id,
        username,
        full_name: fullName,
        phone,
        skills,
      });

      if (error) throw error;
      setMessage({ type: "success", text: "Profile updated successfully!" });
    } catch (err) {
      setMessage({ type: "error", text: "Failed to save changes. Try again." });
    } finally {
      setSaving(false);
    }
  };


  // ==========================================
  // 🗑️ DELETE OPERATION (CRUD - D) - FULL FIX
  // ==========================================
  const handleDeleteAccount = async () => {
    const confirmDelete = window.confirm(
      "Warning: Are you sure you want to delete your profile? This action cannot be undone."
    );
    
    if (!confirmDelete) return; 

    try {
      setSaving(true);
      const { data: { session } } = await supabase.auth.getSession();
      
      if (!session) return;

      // FIX 2: Call the secure RPC function to delete from BOTH auth and profiles
      const { error } = await supabase.rpc('delete_user');

      if (error) {
        console.error("RPC Delete Error:", error);
        throw error;
      }

      // Profile delete hone ke baad Sign out kar do
      await supabase.auth.signOut();
      
      // Login page par bhej do
      router.push("/login");

    } catch (error) {
      console.error("Error deleting account:", error.message);
      setMessage({ type: "error", text: "Failed to delete account. Make sure SQL function is created." });
    } finally {
      setSaving(false);
    }
  };


  // ==========================================
  // 🚪 SIGN OUT FUNCTION
  // ==========================================
  const handleSignOut = async () => {
    try {
      await supabase.auth.signOut();
      router.push("/login");
    } catch (error) {
      console.error("Error signing out:", error.message);
    }
  };


  // --- SKILL ADD/REMOVE LOGIC ---
  const handleAddSkill = (e) => {
    e.preventDefault();
    const cleanSkill = skillInput.trim().toUpperCase();
    if (cleanSkill && !skills.includes(cleanSkill)) {
      setSkills([...skills, cleanSkill]);
      setSkillInput("");
    }
  };

  const handleRemoveSkill = (skillToRemove) => {
    setSkills(skills.filter(s => s !== skillToRemove));
  };


  // --- LOADING STATE ---
  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  const initialLetter = fullName ? fullName.charAt(0).toUpperCase() : username ? username.charAt(0).toUpperCase() : "U";

  // --- UI RENDER ---
  return (
    <>
    <Header/>
    <div className="min-h-screen bg-slate-50/60 py-12 px-4 sm:px-6">
      <div className="max-w-2xl mx-auto space-y-8">
        
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">Account Settings</h1>
          <p className="text-sm text-slate-500 mt-1">Manage your profile, skills, and account access.</p>
        </div>

        {message.text && (
          <div className={`p-4 rounded-xl text-sm font-semibold flex items-center gap-2 ${message.type === 'error' ? 'bg-red-50 text-red-600 border border-red-100' : 'bg-emerald-50 text-emerald-700 border border-emerald-100'}`}>
            <span>{message.type === 'success' ? '✨' : '⚠️'}</span>
            {message.text}
          </div>
        )}

        <form onSubmit={updateProfile} className="space-y-6">
          
          <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm flex items-center gap-5">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-indigo-600 to-violet-500 text-white font-black text-2xl flex items-center justify-center shadow-sm">
              {initialLetter}
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900">{fullName || username || "User"}</h2>
              <p className="text-sm font-medium text-slate-500">{email}</p>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-5">
            <div className="border-b border-slate-100 pb-4">
              <h3 className="text-base font-bold text-slate-900">Personal Information</h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Full Name</label>
                <input 
                  type="text" 
                  value={fullName} 
                  onChange={(e) => setFullName(e.target.value)} 
                  placeholder="e.g. John Doe"
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 font-medium focus:bg-white outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Username</label>
                <input 
                  type="text" 
                  value={username} 
                  onChange={(e) => setUsername(e.target.value)} 
                  placeholder="e.g. john_doe"
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 font-medium focus:bg-white outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Phone Number</label>
              <input 
                type="tel" 
                value={phone} 
                onChange={(e) => setPhone(e.target.value)} 
                placeholder="+91 "
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 font-medium focus:bg-white outline-none"
              />
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-5">
            <div className="border-b border-slate-100 pb-4 flex justify-between">
              <h3 className="text-base font-bold text-slate-900">Skills & Tech Stack</h3>
              <span className="px-2.5 py-1 bg-indigo-50 text-indigo-600 text-xs font-bold rounded-lg">{skills.length} skills</span>
            </div>

            <div className="flex gap-3">
              <input 
                type="text" 
                value={skillInput} 
                onChange={(e) => setSkillInput(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); handleAddSkill(e); } }}
                placeholder="Type a skill & press Enter"
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 font-medium uppercase outline-none"
              />
              <button 
                type="button" 
                onClick={handleAddSkill}
                className="px-5 py-3 bg-slate-900 text-white font-bold rounded-xl hover:bg-slate-800 transition-all shrink-0"
              >
                Add
              </button>
            </div>

            <div className="flex flex-wrap gap-2 pt-2">
              {skills.map((skill) => (
                <span key={skill} className="inline-flex items-center gap-2 pl-3 pr-2 py-1.5 bg-slate-900 text-white text-xs font-bold rounded-xl">
                  {skill}
                  <button type="button" onClick={() => handleRemoveSkill(skill)} className="w-4 h-4 rounded-full bg-white/20 hover:bg-red-500 flex items-center justify-center text-white">✕</button>
                </span>
              ))}
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <button 
              type="submit" 
              disabled={saving}
              className="px-8 py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold rounded-xl shadow-md transition-all"
            >
              {saving ? "Saving..." : "Save Changes (Update)"}
            </button>
          </div>
        </form>

        {/* 🔴 DANGER ZONE (Sign Out & Delete) */}
        <div className="bg-red-50/50 rounded-2xl border border-red-100 p-6 sm:p-8 mt-12 shadow-sm">
          <div className="border-b border-red-200/80 pb-4 mb-6">
            <h3 className="text-base font-bold text-red-900">Danger Zone</h3>
            <p className="text-xs text-red-700/80 mt-0.5">Manage your account access and data. These actions cannot be undone.</p>
          </div>
          
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <button 
              type="button" 
              onClick={handleSignOut}
              className="px-6 py-3 bg-white border border-slate-300 text-slate-700 font-bold rounded-xl hover:bg-slate-50 transition-all text-sm"
            >
              🚪 Sign Out
            </button>
            <button 
              type="button" 
              onClick={handleDeleteAccount}
              className="px-6 py-3 bg-red-600 text-white font-bold rounded-xl hover:bg-red-700 transition-all text-sm"
            >
              Delete Profile
            </button>
          </div>
        </div>

      </div>
    </div>
    </>
  );
}