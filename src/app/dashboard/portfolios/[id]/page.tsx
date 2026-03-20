"use client";

import { useState, useEffect, use, useCallback } from "react";
import { motion } from "framer-motion";
import {
  Save, ArrowLeft, Globe, Eye, Palette, Plus, Trash2, Link as LinkIcon,
  Briefcase, Code, Mail, Phone, MapPin, Github, Linkedin, Twitter,
  ExternalLink, Sparkles, Image,
} from "lucide-react";
import Link from "next/link";
import toast from "react-hot-toast";
import { useNotificationStore } from "@/store/notificationStore";

const themes = [
  { id: "modern", name: "Modern", color: "from-indigo-500 to-purple-600", bg: "bg-gradient-to-br from-indigo-950 to-purple-950" },
  { id: "minimal", name: "Minimal", color: "from-gray-400 to-gray-600", bg: "bg-gradient-to-br from-gray-950 to-zinc-950" },
  { id: "creative", name: "Creative", color: "from-rose-500 to-pink-600", bg: "bg-gradient-to-br from-rose-950 to-pink-950" },
  { id: "dark", name: "Dark Pro", color: "from-slate-600 to-slate-800", bg: "bg-gradient-to-br from-slate-950 to-zinc-950" },
];

interface PortfolioProject {
  title: string;
  description: string;
  url: string;
  tech: string[];
  image?: string;
}

interface PortfolioContent {
  headline: string;
  bio: string;
  contactEmail: string;
  phone: string;
  location: string;
  github: string;
  linkedin: string;
  twitter: string;
  website: string;
  skills: string[];
  projects: PortfolioProject[];
}

const defaultContent: PortfolioContent = {
  headline: "", bio: "", contactEmail: "", phone: "", location: "",
  github: "", linkedin: "", twitter: "", website: "",
  skills: [], projects: [],
};

export default function EditPortfolioPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [portfolio, setPortfolio] = useState<Record<string, unknown> | null>(null);
  const [title, setTitle] = useState("");
  const [theme, setTheme] = useState("modern");
  const [content, setContent] = useState<PortfolioContent>(defaultContent);
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<"general" | "projects" | "preview">("general");
  const [newSkill, setNewSkill] = useState("");

  const fetchPortfolio = useCallback(async () => {
    try {
      const res = await fetch(`/api/portfolios/${id}`);
      const data = await res.json();
      if (data.portfolio) {
        setPortfolio(data.portfolio);
        setTitle(data.portfolio.title || "");
        setTheme(data.portfolio.theme || "modern");
        const c = data.portfolio.content || {};
        setContent({ ...defaultContent, ...c });
      }
    } catch {
      toast.error("Failed to load portfolio");
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => { fetchPortfolio(); }, [fetchPortfolio]);

  const handleSave = async () => {
    setSaving(true);
    try {
      const res = await fetch(`/api/portfolios/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, theme, content }),
      });
      if (res.ok) {
        toast.success("Portfolio saved!");
        useNotificationStore.getState().addNotification("Portfolio Saved", `"${title}" has been saved`, "📁");
      }
      else toast.error("Failed to save");
    } catch {
      toast.error("Failed to save");
    } finally {
      setSaving(false);
    }
  };

  const handlePublish = async () => {
    await handleSave();
    try {
      const res = await fetch(`/api/portfolios/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isPublished: true }),
      });
      if (res.ok) {
        toast.success("Portfolio published & live!");
        useNotificationStore.getState().addNotification("Portfolio Published", `"${title}" is now live!`, "🌐");
      }
      else toast.error("Failed to publish");
    } catch {
      toast.error("Failed to publish");
    }
  };

  const addSkill = () => {
    if (newSkill.trim() && !content.skills.includes(newSkill.trim())) {
      setContent({ ...content, skills: [...content.skills, newSkill.trim()] });
      setNewSkill("");
    }
  };

  const removeSkill = (i: number) => {
    setContent({ ...content, skills: content.skills.filter((_, idx) => idx !== i) });
  };

  const addProject = () => {
    setContent({
      ...content,
      projects: [...content.projects, { title: "", description: "", url: "", tech: [], image: "" }],
    });
  };

  const updateProject = (i: number, field: keyof PortfolioProject, value: string | string[]) => {
    const updated = [...content.projects];
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (updated[i] as any)[field] = value;
    setContent({ ...content, projects: updated });
  };

  const removeProject = (i: number) => {
    setContent({ ...content, projects: content.projects.filter((_, idx) => idx !== i) });
  };

  const currentTheme = themes.find((t) => t.id === theme) || themes[0];

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="w-8 h-8 border-2 border-primary-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <Link href="/dashboard/portfolios" className="p-2 rounded-lg hover:bg-white/[0.06] transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h1 className="text-xl font-bold">Edit Portfolio</h1>
            <p className="text-xs text-surface-200/40">
              {portfolio ? `/p/${(portfolio as Record<string, unknown>).slug}` : ""}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={handlePublish} className="btn-secondary text-sm">
            <Globe className="w-4 h-4" /> Publish
          </button>
          <button onClick={handleSave} disabled={saving} className="btn-primary text-sm">
            <Save className="w-4 h-4" /> {saving ? "Saving..." : "Save"}
          </button>
        </div>
      </div>

      {/* Tab navigation */}
      <div className="flex gap-1 mb-6 p-1 rounded-xl bg-white/[0.03] border border-white/[0.06] w-fit">
        {(["general", "projects", "preview"] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === tab
                ? "bg-primary-500 text-white shadow-lg shadow-primary-500/20"
                : "text-surface-200/60 hover:text-surface-200/80 hover:bg-white/[0.04]"
              }`}
          >
            {tab === "general" ? "Profile & Info" : tab === "projects" ? "Projects & Skills" : "Live Preview"}
          </button>
        ))}
      </div>

      {/* ─── TAB: General ─── */}
      {activeTab === "general" && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            {/* Profile Section */}
            <div className="glass-card p-6 space-y-5">
              <div className="flex items-center gap-2 mb-1">
                <Sparkles className="w-4 h-4 text-primary-400" />
                <h3 className="font-semibold">Profile Information</h3>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium text-surface-200/60 mb-1.5 block">Portfolio Title</label>
                  <input value={title} onChange={(e) => setTitle(e.target.value)} className="input-field" placeholder="My Developer Portfolio" />
                </div>
                <div>
                  <label className="text-xs font-medium text-surface-200/60 mb-1.5 block">Headline / Tagline</label>
                  <input value={content.headline} onChange={(e) => setContent({ ...content, headline: e.target.value })} className="input-field" placeholder="Full-Stack Developer & Designer" />
                </div>
              </div>

              <div>
                <label className="text-xs font-medium text-surface-200/60 mb-1.5 block">Bio / About Me</label>
                <textarea
                  value={content.bio}
                  onChange={(e) => setContent({ ...content, bio: e.target.value })}
                  className="input-field h-32 resize-none"
                  placeholder="Tell the world about your journey, passion, and expertise..."
                />
                <p className="text-xs text-surface-200/30 mt-1">{content.bio.length}/500 characters</p>
              </div>
            </div>

            {/* Contact & Social Links */}
            <div className="glass-card p-6 space-y-5">
              <div className="flex items-center gap-2 mb-1">
                <LinkIcon className="w-4 h-4 text-primary-400" />
                <h3 className="font-semibold">Contact & Social Links</h3>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="relative">
                  <label className="text-xs font-medium text-surface-200/60 mb-1.5 block">Email</label>
                  <Mail className="w-4 h-4 absolute left-3 top-[2.35rem] text-surface-200/30 pointer-events-none" />
                  <input value={content.contactEmail} onChange={(e) => setContent({ ...content, contactEmail: e.target.value })} className="input-field input-icon-left" placeholder="hello@example.com" type="email" />
                </div>
                <div className="relative">
                  <label className="text-xs font-medium text-surface-200/60 mb-1.5 block">Phone</label>
                  <Phone className="w-4 h-4 absolute left-3 top-[2.35rem] text-surface-200/30 pointer-events-none" />
                  <input value={content.phone} onChange={(e) => setContent({ ...content, phone: e.target.value })} className="input-field input-icon-left" placeholder="+91 9876543210" />
                </div>
                <div className="relative">
                  <label className="text-xs font-medium text-surface-200/60 mb-1.5 block">Location</label>
                  <MapPin className="w-4 h-4 absolute left-3 top-[2.35rem] text-surface-200/30 pointer-events-none" />
                  <input value={content.location} onChange={(e) => setContent({ ...content, location: e.target.value })} className="input-field input-icon-left" placeholder="New Delhi, India" />
                </div>
                <div className="relative">
                  <label className="text-xs font-medium text-surface-200/60 mb-1.5 block">Personal Website</label>
                  <ExternalLink className="w-4 h-4 absolute left-3 top-[2.35rem] text-surface-200/30 pointer-events-none" />
                  <input value={content.website} onChange={(e) => setContent({ ...content, website: e.target.value })} className="input-field input-icon-left" placeholder="https://yoursite.com" />
                </div>
              </div>

              <div className="grid sm:grid-cols-3 gap-4">
                <div className="relative">
                  <label className="text-xs font-medium text-surface-200/60 mb-1.5 block">GitHub</label>
                  <Github className="w-4 h-4 absolute left-3 top-[2.35rem] text-surface-200/30 pointer-events-none" />
                  <input value={content.github} onChange={(e) => setContent({ ...content, github: e.target.value })} className="input-field input-icon-left" placeholder="github.com/user" />
                </div>
                <div className="relative">
                  <label className="text-xs font-medium text-surface-200/60 mb-1.5 block">LinkedIn</label>
                  <Linkedin className="w-4 h-4 absolute left-3 top-[2.35rem] text-surface-200/30 pointer-events-none" />
                  <input value={content.linkedin} onChange={(e) => setContent({ ...content, linkedin: e.target.value })} className="input-field input-icon-left" placeholder="linkedin.com/in/user" />
                </div>
                <div className="relative">
                  <label className="text-xs font-medium text-surface-200/60 mb-1.5 block">Twitter / X</label>
                  <Twitter className="w-4 h-4 absolute left-3 top-[2.35rem] text-surface-200/30 pointer-events-none" />
                  <input value={content.twitter} onChange={(e) => setContent({ ...content, twitter: e.target.value })} className="input-field input-icon-left" placeholder="x.com/user" />
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Theme picker */}
            <div className="glass-card p-6">
              <h3 className="font-semibold mb-4 flex items-center gap-2">
                <Palette className="w-4 h-4 text-primary-400" /> Theme
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {themes.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setTheme(t.id)}
                    className={`p-3 rounded-xl text-center text-xs font-medium transition-all ${theme === t.id
                        ? "ring-2 ring-primary-500 bg-primary-500/10"
                        : "border border-white/[0.06] hover:border-white/10"
                      }`}
                  >
                    <div className={`w-full h-8 rounded-lg bg-gradient-to-r ${t.color} mb-2`} />
                    {t.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Preview Link */}
            {portfolio && (
              <a
                href={`/p/${(portfolio as Record<string, unknown>).slug}`}
                target="_blank"
                className="glass-card p-4 flex items-center gap-3 hover:border-primary-500/30 transition-colors"
              >
                <Eye className="w-5 h-5 text-primary-400" />
                <div>
                  <p className="text-sm font-medium">Preview Portfolio</p>
                  <p className="text-xs text-surface-200/40">Opens in new tab</p>
                </div>
              </a>
            )}

            {/* Quick Stats */}
            <div className="glass-card p-6">
              <h3 className="font-semibold mb-3 text-sm">Portfolio Stats</h3>
              <div className="space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="text-surface-200/50">Skills</span>
                  <span className="font-medium">{content.skills.length}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-surface-200/50">Projects</span>
                  <span className="font-medium">{content.projects.length}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-surface-200/50">Completeness</span>
                  <span className="font-medium text-primary-400">
                    {Math.round(
                      ([title, content.headline, content.bio, content.contactEmail].filter(Boolean).length / 4) * 100
                    )}%
                  </span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* ─── TAB: Projects & Skills ─── */}
      {activeTab === "projects" && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
          {/* Skills */}
          <div className="glass-card p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Code className="w-4 h-4 text-primary-400" />
                <h3 className="font-semibold">Skills & Technologies</h3>
              </div>
            </div>
            <div className="flex flex-wrap gap-2 mb-4">
              {content.skills.map((skill, i) => (
                <span key={i} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary-500/10 border border-primary-500/20 text-sm">
                  {skill}
                  <button onClick={() => removeSkill(i)} className="text-surface-200/40 hover:text-red-400 transition-colors">
                    <Trash2 className="w-3 h-3" />
                  </button>
                </span>
              ))}
              {content.skills.length === 0 && (
                <p className="text-xs text-surface-200/30">No skills added yet. Add your expertise below.</p>
              )}
            </div>
            <div className="flex gap-2">
              <input
                value={newSkill}
                onChange={(e) => setNewSkill(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addSkill())}
                className="input-field flex-1"
                placeholder="React, TypeScript, Figma, Node.js..."
              />
              <button onClick={addSkill} className="btn-primary text-sm whitespace-nowrap">
                <Plus className="w-4 h-4" /> Add
              </button>
            </div>
          </div>

          {/* Projects */}
          <div className="glass-card p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-primary-400" />
                <h3 className="font-semibold">Projects ({content.projects.length})</h3>
              </div>
              <button onClick={addProject} className="btn-primary text-sm">
                <Plus className="w-4 h-4" /> Add Project
              </button>
            </div>

            {content.projects.length === 0 && (
              <div className="text-center py-10 border border-dashed border-white/[0.06] rounded-xl">
                <Briefcase className="w-8 h-8 mx-auto text-surface-200/20 mb-2" />
                <p className="text-surface-200/40 text-sm">No projects yet</p>
                <p className="text-surface-200/25 text-xs">Showcase your best work to impress visitors</p>
              </div>
            )}

            <div className="space-y-4">
              {content.projects.map((proj, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-5 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-primary-400">Project {i + 1}</span>
                    <button onClick={() => removeProject(i)} className="text-surface-200/30 hover:text-red-400 transition-colors">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs text-surface-200/50 mb-1 block">Project Name</label>
                      <input value={proj.title} onChange={(e) => updateProject(i, "title", e.target.value)} className="input-field" placeholder="E-commerce Dashboard" />
                    </div>
                    <div>
                      <label className="text-xs text-surface-200/50 mb-1 block">Live URL</label>
                      <input value={proj.url} onChange={(e) => updateProject(i, "url", e.target.value)} className="input-field" placeholder="https://project.com" />
                    </div>
                  </div>
                  <div>
                    <label className="text-xs text-surface-200/50 mb-1 block">Description</label>
                    <textarea value={proj.description} onChange={(e) => updateProject(i, "description", e.target.value)} className="input-field h-20 resize-none" placeholder="Describe what you built and your role..." />
                  </div>
                  <div>
                    <label className="text-xs text-surface-200/50 mb-1 block">Technologies (comma separated)</label>
                    <input
                      value={proj.tech.join(", ")}
                      onChange={(e) => updateProject(i, "tech", e.target.value.split(",").map((t) => t.trim()).filter(Boolean))}
                      className="input-field"
                      placeholder="React, Node.js, PostgreSQL"
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      )}

      {/* ─── TAB: Live Preview ─── */}
      {activeTab === "preview" && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <div className={`rounded-2xl overflow-hidden ${currentTheme.bg} border border-white/[0.06] min-h-[600px]`}>
            {/* Hero */}
            <div className="relative px-8 pt-16 pb-12 text-center">
              <div className={`absolute inset-0 bg-gradient-to-b ${currentTheme.color} opacity-10`} />
              <div className="relative">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 mx-auto mb-4 flex items-center justify-center text-2xl font-bold text-white shadow-xl shadow-primary-500/20">
                  {title.charAt(0).toUpperCase() || "P"}
                </div>
                <h1 className="text-3xl font-bold mb-2">{title || "Your Portfolio"}</h1>
                <p className="text-lg text-surface-200/60 mb-4">{content.headline || "Add your headline..."}</p>
                <div className="flex items-center justify-center gap-4 text-sm text-surface-200/40">
                  {content.location && <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{content.location}</span>}
                  {content.contactEmail && <span className="flex items-center gap-1"><Mail className="w-3 h-3" />{content.contactEmail}</span>}
                </div>
                {/* Social icons */}
                <div className="flex items-center justify-center gap-3 mt-4">
                  {content.github && <a href={content.github} className="p-2 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] transition-colors"><Github className="w-4 h-4" /></a>}
                  {content.linkedin && <a href={content.linkedin} className="p-2 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] transition-colors"><Linkedin className="w-4 h-4" /></a>}
                  {content.twitter && <a href={content.twitter} className="p-2 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] transition-colors"><Twitter className="w-4 h-4" /></a>}
                  {content.website && <a href={content.website} className="p-2 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] transition-colors"><ExternalLink className="w-4 h-4" /></a>}
                </div>
              </div>
            </div>

            {/* Bio */}
            {content.bio && (
              <div className="px-8 pb-8">
                <div className="max-w-2xl mx-auto p-6 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                  <h2 className="text-sm font-semibold text-primary-400 mb-2 uppercase tracking-wider">About Me</h2>
                  <p className="text-surface-200/70 leading-relaxed">{content.bio}</p>
                </div>
              </div>
            )}

            {/* Skills */}
            {content.skills.length > 0 && (
              <div className="px-8 pb-8">
                <div className="max-w-2xl mx-auto">
                  <h2 className="text-sm font-semibold text-primary-400 mb-3 uppercase tracking-wider">Skills & Technologies</h2>
                  <div className="flex flex-wrap gap-2">
                    {content.skills.map((s, i) => (
                      <span key={i} className="px-3 py-1.5 rounded-lg bg-white/[0.06] border border-white/[0.08] text-sm font-medium">{s}</span>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Projects */}
            {content.projects.length > 0 && (
              <div className="px-8 pb-12">
                <div className="max-w-3xl mx-auto">
                  <h2 className="text-sm font-semibold text-primary-400 mb-4 uppercase tracking-wider">Featured Projects</h2>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {content.projects.map((p, i) => (
                      <div key={i} className="rounded-xl bg-white/[0.03] border border-white/[0.06] overflow-hidden hover:border-primary-500/30 transition-colors group">
                        <div className={`h-32 bg-gradient-to-br ${currentTheme.color} opacity-20 flex items-center justify-center`}>
                          <Image className="w-8 h-8 text-surface-200/20" />
                        </div>
                        <div className="p-4">
                          <h3 className="font-semibold mb-1 group-hover:text-primary-300 transition-colors">{p.title || "Untitled Project"}</h3>
                          <p className="text-xs text-surface-200/50 mb-3 line-clamp-2">{p.description || "No description"}</p>
                          {p.tech.length > 0 && (
                            <div className="flex flex-wrap gap-1.5">
                              {p.tech.map((t, ti) => (
                                <span key={ti} className="px-2 py-0.5 text-xs rounded-md bg-primary-500/10 text-primary-300">{t}</span>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Empty state */}
            {!content.bio && content.skills.length === 0 && content.projects.length === 0 && (
              <div className="px-8 pb-16 text-center">
                <p className="text-surface-200/30 text-sm">Fill in your profile information to see the preview here</p>
              </div>
            )}
          </div>
        </motion.div>
      )}
    </>
  );
}
