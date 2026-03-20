"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { User, Lock, Save, Shield, Trash2, CheckCircle2, AlertCircle, Bell, Moon, Sun, Monitor, Globe, Eye, EyeOff } from "lucide-react";
import DashboardHeader from "@/components/DashboardHeader";
import toast from "react-hot-toast";
import { signOut } from "next-auth/react";
import { useNotificationStore } from "@/store/notificationStore";

type SettingsTab = "profile" | "security" | "notifications" | "appearance";

export default function SettingsPage() {
  const addNotification = useNotificationStore((s) => s.addNotification);
  const [activeTab, setActiveTab] = useState<SettingsTab>("profile");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showCurrentPw, setShowCurrentPw] = useState(false);
  const [showNewPw, setShowNewPw] = useState(false);
  const [saving, setSaving] = useState(false);
  const [savingPassword, setSavingPassword] = useState(false);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(false);
  const [profileSaved, setProfileSaved] = useState(false);
  const [plan, setPlan] = useState("FREE");
  const [memberSince, setMemberSince] = useState("");
  const [stats, setStats] = useState({ resumes: 0, portfolios: 0, downloads: 0 });

  // Notification preferences (stored locally)
  const [notifPrefs, setNotifPrefs] = useState({
    emailDownloads: true,
    resumeTips: true,
    productUpdates: true,
    atsAlerts: false,
  });

  useEffect(() => {
    fetchProfile();
    const saved = localStorage.getItem("buildme_notif_prefs");
    if (saved) setNotifPrefs(JSON.parse(saved));
  }, []);

  const fetchProfile = async () => {
    try {
      const res = await fetch("/api/user");
      const data = await res.json();
      if (data.user) {
        setName(data.user.name || "");
        setEmail(data.user.email || "");
        setPlan(data.user.plan || "FREE");
        setMemberSince(data.user.createdAt ? new Date(data.user.createdAt).toLocaleDateString("en-US", { month: "long", year: "numeric" }) : "");
        setStats({
          resumes: data.user._count?.resumes || 0,
          portfolios: data.user._count?.portfolios || 0,
          downloads: data.user._count?.downloads || 0,
        });
      }
    } catch {
      toast.error("Failed to load profile");
    } finally {
      setLoading(false);
    }
  };

  const handleSaveProfile = async () => {
    if (!name.trim()) { toast.error("Name is required"); return; }
    setSaving(true);
    setProfileSaved(false);
    try {
      const res = await fetch("/api/user", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email }),
      });
      const data = await res.json();
      if (res.ok) {
        toast.success("Profile updated!");
        addNotification("Profile Updated", `Name set to ${name}`, "👤");
        setProfileSaved(true);
        setTimeout(() => setProfileSaved(false), 3000);
      } else {
        toast.error(data.error || "Failed to save");
      }
    } catch {
      toast.error("Something went wrong");
    } finally {
      setSaving(false);
    }
  };

  const handleChangePassword = async () => {
    if (!currentPassword) { toast.error("Enter current password"); return; }
    if (newPassword.length < 8) { toast.error("Min 8 characters required"); return; }
    if (newPassword !== confirmPassword) { toast.error("Passwords don't match"); return; }
    setSavingPassword(true);
    try {
      const res = await fetch("/api/user", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ currentPassword, newPassword }),
      });
      const data = await res.json();
      if (res.ok) {
        toast.success("Password changed!");
        addNotification("Password Changed", "Your password was updated securely", "🔒");
        setCurrentPassword(""); setNewPassword(""); setConfirmPassword("");
      } else {
        toast.error(data.error || "Failed to change password");
      }
    } catch {
      toast.error("Something went wrong");
    } finally {
      setSavingPassword(false);
    }
  };

  const handleSaveNotifPrefs = () => {
    localStorage.setItem("buildme_notif_prefs", JSON.stringify(notifPrefs));
    toast.success("Notification preferences saved!");
    addNotification("Settings Updated", "Notification preferences saved", "🔔");
  };

  const handleDeleteAccount = async () => {
    const confirmed = window.confirm("⚠️ This will permanently delete your account and ALL data. This cannot be undone.");
    if (!confirmed) return;
    const doubleConfirm = window.prompt('Type "DELETE" to confirm:');
    if (doubleConfirm !== "DELETE") { toast.error("Cancelled"); return; }
    setDeleting(true);
    try {
      const res = await fetch("/api/user", { method: "DELETE" });
      if (res.ok) { toast.success("Account deleted"); signOut({ callbackUrl: "/" }); }
      else toast.error("Failed to delete account");
    } catch {
      toast.error("Something went wrong");
    } finally {
      setDeleting(false);
    }
  };

  const tabs: { id: SettingsTab; label: string; icon: React.ReactNode }[] = [
    { id: "profile", label: "Profile", icon: <User className="w-4 h-4" /> },
    { id: "security", label: "Security", icon: <Shield className="w-4 h-4" /> },
    { id: "notifications", label: "Notifications", icon: <Bell className="w-4 h-4" /> },
    { id: "appearance", label: "Preferences", icon: <Monitor className="w-4 h-4" /> },
  ];

  if (loading) {
    return (
      <>
        <DashboardHeader title="Settings" subtitle="Manage your account" />
        <div className="max-w-3xl space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="glass-card p-6 animate-pulse">
              <div className="h-4 bg-white/5 rounded w-1/4 mb-4" />
              <div className="h-10 bg-white/5 rounded mb-3" />
              <div className="h-10 bg-white/5 rounded" />
            </div>
          ))}
        </div>
      </>
    );
  }

  return (
    <>
      <DashboardHeader title="Settings" subtitle="Manage your account and preferences" />

      <div className="max-w-4xl">
        {/* Tab navigation */}
        <div className="flex gap-1 mb-8 p-1 rounded-xl bg-white/[0.03] border border-white/[0.06] overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${
                activeTab === tab.id
                  ? "bg-primary-500 text-white shadow-lg shadow-primary-500/20"
                  : "text-surface-200/50 hover:text-surface-200/80 hover:bg-white/[0.04]"
              }`}
            >
              {tab.icon} {tab.label}
            </button>
          ))}
        </div>

        {/* ─── Profile Tab ─── */}
        {activeTab === "profile" && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
            {/* Account Overview */}
            <div className="glass-card p-6">
              <h3 className="font-semibold mb-4 flex items-center gap-2">
                <User className="w-4 h-4 text-primary-400" /> Account Overview
              </h3>
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-2xl font-bold shadow-lg shadow-primary-500/20">
                  {name ? name[0]?.toUpperCase() : "U"}
                </div>
                <div className="flex-1">
                  <h2 className="text-lg font-bold">{name || "User"}</h2>
                  <p className="text-sm text-surface-200/50">{email}</p>
                  <div className="flex items-center gap-4 mt-2 text-xs text-surface-200/40">
                    <span className="px-2 py-0.5 rounded-full bg-primary-500/10 text-primary-300 font-medium">{plan}</span>
                    {memberSince && <span>Member since {memberSince}</span>}
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div className="px-4 py-3 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                    <p className="text-lg font-bold">{stats.resumes}</p>
                    <p className="text-xs text-surface-200/40">Resumes</p>
                  </div>
                  <div className="px-4 py-3 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                    <p className="text-lg font-bold">{stats.portfolios}</p>
                    <p className="text-xs text-surface-200/40">Portfolios</p>
                  </div>
                  <div className="px-4 py-3 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                    <p className="text-lg font-bold">{stats.downloads}</p>
                    <p className="text-xs text-surface-200/40">Downloads</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Edit Profile */}
            <div className="glass-card p-6">
              <h3 className="font-semibold mb-4">Edit Profile</h3>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium text-surface-200/60 mb-1.5 block">Full Name</label>
                  <input value={name} onChange={(e) => setName(e.target.value)} className="input-field" placeholder="Your name" />
                </div>
                <div>
                  <label className="text-xs font-medium text-surface-200/60 mb-1.5 block">Email Address</label>
                  <input value={email} onChange={(e) => setEmail(e.target.value)} className="input-field" placeholder="your@email.com" type="email" />
                </div>
              </div>
              <button onClick={handleSaveProfile} disabled={saving} className="btn-primary mt-4">
                {saving ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : profileSaved ? <CheckCircle2 className="w-4 h-4 text-green-300" /> : <Save className="w-4 h-4" />}
                {saving ? "Saving..." : profileSaved ? "Saved!" : "Save Changes"}
              </button>
            </div>
          </motion.div>
        )}

        {/* ─── Security Tab ─── */}
        {activeTab === "security" && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
            <div className="glass-card p-6">
              <h3 className="font-semibold mb-4 flex items-center gap-2">
                <Lock className="w-4 h-4 text-primary-400" /> Change Password
              </h3>
              <div className="space-y-4 max-w-md">
                <div className="relative">
                  <label className="text-xs font-medium text-surface-200/60 mb-1.5 block">Current Password</label>
                  <input type={showCurrentPw ? "text" : "password"} value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)} className="input-field" placeholder="Enter current password" />
                  <button type="button" onClick={() => setShowCurrentPw(!showCurrentPw)} className="absolute right-3 top-[2.3rem] text-surface-200/30 hover:text-surface-200/60" aria-label="Toggle password visibility">
                    {showCurrentPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                <div className="relative">
                  <label className="text-xs font-medium text-surface-200/60 mb-1.5 block">New Password</label>
                  <input type={showNewPw ? "text" : "password"} value={newPassword} onChange={(e) => setNewPassword(e.target.value)} className="input-field" placeholder="Min. 8 characters" />
                  <button type="button" onClick={() => setShowNewPw(!showNewPw)} className="absolute right-3 top-[2.3rem] text-surface-200/30 hover:text-surface-200/60" aria-label="Toggle password visibility">
                    {showNewPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                  {newPassword && (
                    <div className="mt-1.5 flex gap-1">
                      {[1, 2, 3, 4].map((i) => (
                        <div key={i} className={`h-1 flex-1 rounded-full ${newPassword.length >= i * 3 ? (newPassword.length >= 12 ? "bg-green-500" : newPassword.length >= 8 ? "bg-yellow-500" : "bg-red-500") : "bg-white/10"}`} />
                      ))}
                    </div>
                  )}
                </div>
                <div>
                  <label className="text-xs font-medium text-surface-200/60 mb-1.5 block">Confirm New Password</label>
                  <input type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} className="input-field" placeholder="Re-enter new password" />
                  {confirmPassword && newPassword !== confirmPassword && (
                    <p className="text-xs text-red-400 mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" /> Passwords do not match
                    </p>
                  )}
                  {confirmPassword && newPassword === confirmPassword && confirmPassword.length > 0 && (
                    <p className="text-xs text-green-400 mt-1 flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" /> Passwords match
                    </p>
                  )}
                </div>
              </div>
              <button onClick={handleChangePassword} disabled={savingPassword} className="btn-primary mt-4">
                <Lock className="w-4 h-4" />
                {savingPassword ? "Changing..." : "Change Password"}
              </button>
            </div>

            {/* Active Sessions Info */}
            <div className="glass-card p-6">
              <h3 className="font-semibold mb-3 flex items-center gap-2">
                <Globe className="w-4 h-4 text-primary-400" /> Active Sessions
              </h3>
              <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full" />
                  <div>
                    <p className="text-sm font-medium">Current Browser</p>
                    <p className="text-xs text-surface-200/40">Active now</p>
                  </div>
                </div>
                <span className="text-xs text-surface-200/30">This device</span>
              </div>
            </div>

            {/* Danger Zone */}
            <div className="glass-card p-6 border-red-500/20">
              <h3 className="font-semibold mb-2 text-red-400 flex items-center gap-2">
                <Trash2 className="w-4 h-4" /> Danger Zone
              </h3>
              <p className="text-sm text-surface-200/50 mb-4">
                Permanently delete your account and all data. This action cannot be undone.
              </p>
              <button onClick={handleDeleteAccount} disabled={deleting} className="px-4 py-2 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm font-medium hover:bg-red-500/20 transition-colors">
                {deleting ? "Deleting..." : "Delete Account"}
              </button>
            </div>
          </motion.div>
        )}

        {/* ─── Notifications Tab ─── */}
        {activeTab === "notifications" && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <div className="glass-card p-6">
              <h3 className="font-semibold mb-4 flex items-center gap-2">
                <Bell className="w-4 h-4 text-primary-400" /> Notification Preferences
              </h3>
              <div className="space-y-1">
                {[
                  { key: "emailDownloads" as const, label: "Email me when a resume is downloaded", desc: "Get notified when someone downloads your public resume" },
                  { key: "resumeTips" as const, label: "Resume tips and AI suggestions", desc: "Receive helpful tips to improve your resume" },
                  { key: "productUpdates" as const, label: "Product updates and new features", desc: "Stay informed about BuildMe AI improvements" },
                  { key: "atsAlerts" as const, label: "ATS score change alerts", desc: "Get notified when your resume ATS score changes" },
                ].map((item) => (
                  <label key={item.key} className="flex items-center justify-between py-4 px-4 rounded-xl hover:bg-white/[0.02] cursor-pointer group transition-colors">
                    <div>
                      <p className="text-sm font-medium text-surface-200/80 group-hover:text-surface-200/95 transition-colors">{item.label}</p>
                      <p className="text-xs text-surface-200/35 mt-0.5">{item.desc}</p>
                    </div>
                    <div className="relative">
                      <input
                        type="checkbox"
                        checked={notifPrefs[item.key]}
                        onChange={() => setNotifPrefs({ ...notifPrefs, [item.key]: !notifPrefs[item.key] })}
                        className="sr-only peer"
                      />
                      <div className="w-10 h-5 rounded-full bg-white/10 peer-checked:bg-primary-500 transition-colors cursor-pointer" />
                      <div className="absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white shadow-sm transition-transform peer-checked:translate-x-5" />
                    </div>
                  </label>
                ))}
              </div>
              <button onClick={handleSaveNotifPrefs} className="btn-primary mt-4">
                <Save className="w-4 h-4" /> Save Preferences
              </button>
            </div>
          </motion.div>
        )}

        {/* ─── Appearance Tab ─── */}
        {activeTab === "appearance" && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
            <div className="glass-card p-6">
              <h3 className="font-semibold mb-4 flex items-center gap-2">
                <Moon className="w-4 h-4 text-primary-400" /> Theme
              </h3>
              <div className="grid grid-cols-3 gap-3 max-w-md">
                {[
                  { id: "dark", label: "Dark", icon: <Moon className="w-5 h-5" />, active: true },
                  { id: "light", label: "Light", icon: <Sun className="w-5 h-5" />, active: false },
                  { id: "system", label: "System", icon: <Monitor className="w-5 h-5" />, active: false },
                ].map((t) => (
                  <button
                    key={t.id}
                    onClick={() => t.active ? null : toast("Dark mode is the only supported theme", { icon: "🌙" })}
                    className={`p-4 rounded-xl text-center text-sm font-medium transition-all ${
                      t.active ? "ring-2 ring-primary-500 bg-primary-500/10" : "border border-white/[0.06] hover:border-white/10 opacity-50"
                    }`}
                  >
                    <div className="mx-auto mb-2 text-surface-200/60">{t.icon}</div>
                    {t.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="glass-card p-6">
              <h3 className="font-semibold mb-4">Language & Region</h3>
              <div className="max-w-md">
                <label className="text-xs font-medium text-surface-200/60 mb-1.5 block">Language</label>
                <select className="input-field" defaultValue="en">
                  <option value="en">English</option>
                  <option value="hi">Hindi</option>
                  <option value="es">Spanish</option>
                </select>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </>
  );
}
