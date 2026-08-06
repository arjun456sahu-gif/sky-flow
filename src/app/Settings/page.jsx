// src/app/settings/page.jsx
"use client";

import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";

export default function SettingsPage() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  
  // 🟢 ALL PROFILE FIELDS
  const [username, setUsername] = useState("");
  const [fullName, setFullName] = useState("");
  const [bio, setBio] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  
  // 🟡 STATE MANAGERS
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [message, setMessage] = useState({ type: "", text: "" });

  // 1. FETCH DATA ON LOAD
  useEffect(() => {
    async function getProfile() {
      try {
        setLoading(true);
        const { data: { session } } = await supabase.auth.getSession();
        
        if (!session) {
          router.push("/login"); 
          return;
        }
        
        setUser(session.user);
        setEmail(session.user.email);

        const { data, error } = await supabase
          .from("profiles")
          .select("username, full_name, bio, phone")
          .eq("id", session.user.id)
          .single();

        // Ignore error if profile doesn't exist yet (PGRST116)
        if (error && error.code !== 'PGRST116') throw error; 

        if (data) {
          setUsername(data.username || "");
          setFullName(data.full_name || "");
          setBio(data.bio || "");
          setPhone(data.phone || "");
        }
        
      } catch (error) {
        console.error("Technical Fetch Error:", error.message);
      } finally {
        setLoading(false);
      }
    }

    getProfile();
  }, [router]);

  // 2. 🔵 UPDATE PROFILE FUNCTION
  const updateProfile = async (e) => {
    e.preventDefault();
    try {
      setSaving(true);
      setMessage({ type: "", text: "" });

      const { error } = await supabase
        .from("profiles")
        .upsert({ 
            id: user.id, 
            username: username,
            full_name: fullName,
            bio: bio,
            phone: phone,
            email: email 
        });

      if (error) {
        console.error("Database Update Error:", error.message);
        throw new Error("We couldn't update your profile. Please try again.");
      }
      
      setMessage({ type: "success", text: "Your profile has been updated successfully! 🎉" });
    } catch (error) {
      setMessage({ type: "error", text: error.message || "Something went wrong." });
    } finally {
      setSaving(false);
    }
  };

  // 3. 🔴 LOGOUT FUNCTION (Redirects to Login)
  const handleSignOut = async () => {
    await supabase.auth.signOut().catch(() => {});
    localStorage.clear();
    window.location.href = "/login"; // Hard Redirect
  };

  // 4. 🚨 DELETE ACCOUNT FUNCTION (Redirects to Home)
  const handleDeleteAccount = async () => {
    const confirmDelete = window.confirm("Are you 100% sure? This will permanently delete your account and all your data. This action cannot be undone.");
    
    if (!confirmDelete) return; 

    try {
      setDeleting(true);
      setMessage({ type: "", text: "Deleting account..." });

      // Call the SQL function we created
      const { error } = await supabase.rpc('delete_user');
      if (error) throw new Error("Unable to delete account right now.");

      // Clear auth state and memory
      await supabase.auth.signOut().catch(() => {
         console.log("Ignored signout error for deleted user");
      });
      localStorage.clear();

      // Hard redirect to the main home page
      window.location.href = "/"; 
      
    } catch (error) {
      setMessage({ type: "error", text: error.message });
      setDeleting(false);
    }
  };

  // 🟢 SMART AVATAR: Get the first letter for the profile icon
  const displayLetter = fullName ? fullName.charAt(0).toUpperCase() : username ? username.charAt(0).toUpperCase() : "U";

  // LOADING SCREEN
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="animate-spin h-10 w-10 border-4 border-sky-500 border-t-transparent rounded-full"></div>
      </div>
    );
  }

  // MAIN UI RENDERING
  return (
    <div className="min-h-screen bg-slate-50 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        
        {/* Page Title */}
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">Profile Settings</h1>
          <p className="text-sm sm:text-base text-slate-500 mt-2">Update your personal information and student details.</p>
        </div>

        {/* Update Form Card */}
        <div className="bg-white rounded-3xl shadow-sm border border-slate-200/80 overflow-hidden">
          
          {/* Header Section */}
          <div className="bg-gradient-to-r from-slate-100 to-slate-50 px-6 sm:px-8 py-8 border-b border-slate-200/80 flex items-center gap-6">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-sky-400 to-indigo-600 flex items-center justify-center text-white text-4xl font-black shadow-md shrink-0">
              {displayLetter}
            </div>
            <div>
              <h2 className="text-2xl font-bold text-slate-900">{fullName || username || "New Student"}</h2>
              <p className="text-sm font-medium text-slate-500">{email}</p>
              <span className="inline-block mt-2 px-3 py-1 bg-emerald-100 text-emerald-700 text-xs font-bold rounded-full border border-emerald-200">
                Verified Student
              </span>
            </div>
          </div>

          <div className="p-6 sm:p-8">
            {/* Success / Error Messages */}
            {message.text && (
              <div className={`p-4 mb-8 rounded-xl text-sm font-bold flex items-center gap-2 ${message.type === 'error' ? 'bg-red-50 text-red-600 border border-red-100' : 'bg-emerald-50 text-emerald-700 border border-emerald-100'}`}>
                {message.type === 'success' ? '✅' : '⚠️'} {message.text}
              </div>
            )}

            <form onSubmit={updateProfile} className="space-y-6">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                
                {/* Full Name */}
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Full Name</label>
                  <input 
                    type="text" 
                    value={fullName} 
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full px-4 py-3.5 text-slate-900 bg-white rounded-xl border border-slate-200 focus:border-sky-500 focus:ring-2 outline-none font-medium"
                    placeholder="E.g. Arjun Kumar"
                  />
                </div>

                {/* Username */}
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Username</label>
                  <input 
                    type="text" 
                    required 
                    value={username} 
                    onChange={(e) => setUsername(e.target.value)}
                    className="w-full px-4 py-3.5 text-slate-900 bg-white rounded-xl border border-slate-200 focus:border-sky-500 focus:ring-2 outline-none font-medium"
                    placeholder="E.g. arjun_dev"
                  />
                </div>

                {/* Phone Number */}
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Phone Number</label>
                  <input 
                    type="tel" 
                    value={phone} 
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-4 py-3.5 text-slate-900 bg-white rounded-xl border border-slate-200 focus:border-sky-500 focus:ring-2 outline-none font-medium"
                    placeholder="+91 9876543210"
                  />
                </div>

                {/* Email Address (Read Only) */}
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Email Address</label>
                  <input 
                    type="text" 
                    disabled 
                    value={email}
                    className="w-full px-4 py-3.5 text-slate-500 bg-slate-50 rounded-xl border border-slate-200 cursor-not-allowed outline-none font-medium"
                  />
                </div>

                {/* Bio / About */}
                <div className="col-span-1 sm:col-span-2">
                  <label className="block text-sm font-bold text-slate-700 mb-2">About Me (Bio)</label>
                  <textarea 
                    rows="3"
                    value={bio} 
                    onChange={(e) => setBio(e.target.value)}
                    className="w-full px-4 py-3.5 text-slate-900 bg-white rounded-xl border border-slate-200 focus:border-sky-500 focus:ring-2 outline-none font-medium resize-none"
                    placeholder="Tell us about your skills, college, or what kind of internships you are looking for..."
                  ></textarea>
                </div>
              </div>

              {/* Update Button */}
              <div className="pt-6 mt-6 border-t border-slate-100 flex justify-end">
                <button 
                  type="submit" 
                  disabled={saving || deleting} 
                  className="w-full sm:w-auto px-8 py-3.5 bg-sky-600 hover:bg-sky-700 text-white text-sm font-bold rounded-xl shadow-md transition-all active:scale-95 disabled:opacity-70 flex items-center justify-center gap-2"
                >
                  {saving ? "Updating Profile..." : "Update Profile"}
                </button>
              </div>
            </form>

          </div>
        </div>

        {/* Danger Zone */}
        <div className="mt-8 bg-white rounded-3xl border border-red-200 overflow-hidden shadow-sm">
          <div className="bg-red-50 px-6 py-4 border-b border-red-100">
            <h3 className="text-red-800 font-black text-lg">Account Management</h3>
          </div>
          <div className="p-6 sm:p-8 space-y-6">
            
            {/* Sign Out */}
            <div className="flex flex-col sm:flex-row justify-between gap-4">
              <div>
                <h4 className="text-slate-900 font-bold">Sign Out</h4>
                <p className="text-slate-500 text-sm font-medium mt-1">Safely log out of your account on this device.</p>
              </div>
              <button 
                type="button" 
                onClick={handleSignOut} 
                disabled={deleting} 
                className="px-6 py-2.5 text-sm font-bold text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-xl transition-all"
              >
                Sign Out
              </button>
            </div>
            
            <hr className="border-slate-100" />
            
            {/* Delete Account */}
            <div className="flex flex-col sm:flex-row justify-between gap-4">
              <div>
                <h4 className="text-red-700 font-bold">Delete Account</h4>
                <p className="text-slate-500 text-sm font-medium mt-1">Permanently remove your account and all associated data.</p>
              </div>
              <button 
                type="button" 
                onClick={handleDeleteAccount} 
                disabled={deleting} 
                className="px-6 py-2.5 text-sm font-bold text-white bg-red-600 hover:bg-red-700 rounded-xl transition-all disabled:opacity-70"
              >
                {deleting ? "Deleting..." : "Delete Account"}
              </button>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}