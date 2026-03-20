"use client";

import { useState, useEffect, use } from "react";
import { motion } from "framer-motion";
import { Save, Sparkles, Download, Eye, BarChart3, ArrowLeft } from "lucide-react";
import Link from "next/link";
import toast from "react-hot-toast";
import { useNotificationStore } from "@/store/notificationStore";

export default function ResumeEditorPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [resume, setResume] = useState<Record<string, unknown> | null>(null);
  const [content, setContent] = useState<Record<string, unknown>>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [scoring, setScoring] = useState(false);
  const [atsResult, setAtsResult] = useState<{ score: number; suggestions: string[]; keywords: string[] } | null>(null);

  useEffect(() => {
    fetchResume();
  }, [id]);

  const fetchResume = async () => {
    try {
      const res = await fetch(`/api/resumes/${id}`);
      const data = await res.json();
      if (data.resume) {
        setResume(data.resume);
        setContent(data.resume.content as Record<string, unknown> || {});
      }
    } catch {
      toast.error("Failed to load resume");
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const res = await fetch(`/api/resumes/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content, saveVersion: true }),
      });
      if (res.ok) {
        toast.success("Resume saved!");
        useNotificationStore.getState().addNotification("Resume Saved", "Your resume has been saved", "💾");
      }
      else toast.error("Failed to save");
    } catch {
      toast.error("Failed to save");
    } finally {
      setSaving(false);
    }
  };

  const handleAtsScore = async () => {
    setScoring(true);
    try {
      const res = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "score", content }),
      });
      const data = await res.json();
      setAtsResult(data.result);
      // Save score to resume
      await fetch(`/api/resumes/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ atsScore: data.result.score }),
      });
      toast.success(`ATS Score: ${data.result.score}/100`);
      useNotificationStore.getState().addNotification("ATS Score Generated", `Your resume scored ${data.result.score}/100`, "📊");
    } catch {
      toast.error("Scoring failed");
    } finally {
      setScoring(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="w-8 h-8 border-2 border-primary-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!resume) {
    return (
      <div className="text-center py-20">
        <h2 className="text-xl font-bold mb-2">Resume not found</h2>
        <Link href="/dashboard/resumes" className="btn-primary inline-flex mt-4">
          <ArrowLeft className="w-4 h-4" /> Back to Resumes
        </Link>
      </div>
    );
  }

  const personalInfo = (content.personalInfo || {}) as Record<string, string>;
  const experience = (content.experience || []) as Array<Record<string, unknown>>;
  const education = (content.education || []) as Array<Record<string, string>>;
  const skills = (content.skills || []) as string[];

  return (
    <>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <Link href="/dashboard/resumes" className="p-2 rounded-lg hover:bg-white/[0.06] transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h1 className="text-xl font-bold">{resume.title as string}</h1>
            <p className="text-xs text-surface-200/40">Edit and optimize your resume</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={handleAtsScore} disabled={scoring} className="btn-secondary text-sm">
            <BarChart3 className="w-4 h-4" />
            {scoring ? "Scoring..." : "ATS Score"}
          </button>
          <button onClick={handleSave} disabled={saving} className="btn-primary text-sm">
            <Save className="w-4 h-4" />
            {saving ? "Saving..." : "Save"}
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Editor */}
        <div className="space-y-4">
          {/* ATS Results */}
          {atsResult && (
            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-5">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold text-sm">ATS Analysis</h3>
                <span className={`text-2xl font-black ${atsResult.score >= 80 ? "text-green-400" : atsResult.score >= 60 ? "text-yellow-400" : "text-red-400"}`}>
                  {atsResult.score}/100
                </span>
              </div>
              {atsResult.suggestions.length > 0 && (
                <div className="mb-3">
                  <p className="text-xs font-medium text-surface-200/60 mb-1">Suggestions:</p>
                  <ul className="space-y-1">
                    {atsResult.suggestions.map((s, i) => (
                      <li key={i} className="text-xs text-surface-200/50 flex items-start gap-1.5">
                        <span className="text-primary-400 mt-0.5">•</span> {s}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {atsResult.keywords.length > 0 && (
                <div>
                  <p className="text-xs font-medium text-surface-200/60 mb-1">Missing Keywords:</p>
                  <div className="flex flex-wrap gap-1">
                    {atsResult.keywords.map((k, i) => (
                      <span key={i} className="px-2 py-0.5 text-xs rounded-md bg-red-500/10 text-red-400 border border-red-500/20">{k}</span>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          )}

          <div className="glass-card p-5 space-y-4">
            <h3 className="font-semibold">Personal Information</h3>
            <div className="grid sm:grid-cols-2 gap-3">
              <input value={personalInfo.fullName || ""} onChange={(e) => setContent({ ...content, personalInfo: { ...personalInfo, fullName: e.target.value } })} className="input-field" placeholder="Full Name" />
              <input value={personalInfo.email || ""} onChange={(e) => setContent({ ...content, personalInfo: { ...personalInfo, email: e.target.value } })} className="input-field" placeholder="Email" />
              <input value={personalInfo.phone || ""} onChange={(e) => setContent({ ...content, personalInfo: { ...personalInfo, phone: e.target.value } })} className="input-field" placeholder="Phone" />
              <input value={personalInfo.location || ""} onChange={(e) => setContent({ ...content, personalInfo: { ...personalInfo, location: e.target.value } })} className="input-field" placeholder="Location" />
            </div>
            <textarea value={personalInfo.summary || ""} onChange={(e) => setContent({ ...content, personalInfo: { ...personalInfo, summary: e.target.value } })} className="input-field h-24 resize-none" placeholder="Professional Summary" />
          </div>
        </div>

        {/* Live Preview */}
        <div className="glass-card p-8 bg-white text-black rounded-xl min-h-[600px]">
          <div className="max-w-[600px] mx-auto">
            <h2 className="text-2xl font-bold text-gray-900 mb-1">{personalInfo.fullName || "Your Name"}</h2>
            <p className="text-sm text-gray-500 mb-4">
              {[personalInfo.email, personalInfo.phone, personalInfo.location].filter(Boolean).join(" • ")}
            </p>

            {personalInfo.summary && (
              <div className="mb-4">
                <h3 className="text-sm font-bold text-gray-800 uppercase tracking-wider border-b border-gray-200 pb-1 mb-2">Summary</h3>
                <p className="text-xs text-gray-600 leading-relaxed">{personalInfo.summary}</p>
              </div>
            )}

            {experience.length > 0 && (
              <div className="mb-4">
                <h3 className="text-sm font-bold text-gray-800 uppercase tracking-wider border-b border-gray-200 pb-1 mb-2">Experience</h3>
                {experience.map((exp, i) => (
                  <div key={i} className="mb-3">
                    <div className="flex justify-between">
                      <div>
                        <p className="text-sm font-semibold text-gray-800">{exp.position as string}</p>
                        <p className="text-xs text-gray-500">{exp.company as string}</p>
                      </div>
                      <p className="text-xs text-gray-400">{exp.startDate as string} — {exp.current ? "Present" : exp.endDate as string}</p>
                    </div>
                    {((exp.bullets as string[]) || []).filter(Boolean).map((b, bi) => (
                      <p key={bi} className="text-xs text-gray-600 ml-3 before:content-['•'] before:mr-1.5">{b}</p>
                    ))}
                  </div>
                ))}
              </div>
            )}

            {education.length > 0 && (
              <div className="mb-4">
                <h3 className="text-sm font-bold text-gray-800 uppercase tracking-wider border-b border-gray-200 pb-1 mb-2">Education</h3>
                {education.map((edu, i) => (
                  <div key={i} className="mb-2">
                    <p className="text-sm font-semibold text-gray-800">{edu.degree} {edu.field ? `in ${edu.field}` : ""}</p>
                    <p className="text-xs text-gray-500">{edu.institution} {edu.gpa ? `• GPA: ${edu.gpa}` : ""}</p>
                  </div>
                ))}
              </div>
            )}

            {skills.length > 0 && (
              <div>
                <h3 className="text-sm font-bold text-gray-800 uppercase tracking-wider border-b border-gray-200 pb-1 mb-2">Skills</h3>
                <div className="flex flex-wrap gap-1.5">
                  {skills.map((s, i) => (
                    <span key={i} className="px-2 py-0.5 text-xs bg-gray-100 text-gray-700 rounded">{s}</span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
