"use client";

import { useState, useEffect, use } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, Download, Edit, Printer } from "lucide-react";
import Link from "next/link";
import toast from "react-hot-toast";

interface ResumeContent {
  personalInfo?: {
    fullName?: string;
    email?: string;
    phone?: string;
    location?: string;
    linkedin?: string;
    website?: string;
    summary?: string;
  };
  experience?: Array<{
    company?: string;
    position?: string;
    startDate?: string;
    endDate?: string;
    current?: boolean;
    bullets?: string[];
  }>;
  education?: Array<{
    institution?: string;
    degree?: string;
    field?: string;
    startDate?: string;
    endDate?: string;
    gpa?: string;
  }>;
  skills?: string[];
  projects?: Array<{
    name?: string;
    description?: string;
    url?: string;
    technologies?: string[];
  }>;
  languages?: Array<{
    name?: string;
    proficiency?: string;
  }>;
}

export default function ResumePreviewPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [resume, setResume] = useState<Record<string, unknown> | null>(null);
  const [content, setContent] = useState<ResumeContent>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchResume();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const fetchResume = async () => {
    try {
      const res = await fetch(`/api/resumes/${id}`);
      const data = await res.json();
      if (data.resume) {
        setResume(data.resume);
        const c = data.resume.content;
        setContent(typeof c === "string" ? JSON.parse(c) : c || {});
      }
    } catch {
      toast.error("Failed to load resume");
    } finally {
      setLoading(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = async () => {
    try {
      const res = await fetch("/api/export", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ resumeId: id, format: "pdf" }),
      });
      if (res.ok) {
        const blob = await res.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `${(resume?.title as string) || "resume"}.pdf`;
        a.click();
        window.URL.revokeObjectURL(url);
        toast.success("Resume downloaded!");
      } else {
        toast.error("Download failed — try Print instead");
      }
    } catch {
      toast.error("Download failed — try Print instead");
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

  const pi = content.personalInfo || {};
  const exps = content.experience || [];
  const edus = content.education || [];
  const skills = content.skills || [];
  const projects = content.projects || [];
  const languages = content.languages || [];

  return (
    <>
      {/* Actions bar (hidden when printing) */}
      <div className="flex items-center justify-between mb-6 no-print">
        <div className="flex items-center gap-3">
          <Link href="/dashboard/resumes" className="p-2 rounded-lg hover:bg-white/[0.06] transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h1 className="text-xl font-bold">{resume.title as string}</h1>
            <p className="text-xs text-surface-200/40">Resume Preview</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Link href={`/dashboard/resumes/${id}`} className="btn-secondary text-sm">
            <Edit className="w-4 h-4" /> Edit
          </Link>
          <button onClick={handlePrint} className="btn-secondary text-sm">
            <Printer className="w-4 h-4" /> Print
          </button>
          <button onClick={handleDownload} className="btn-primary text-sm">
            <Download className="w-4 h-4" /> Download PDF
          </button>
        </div>
      </div>

      {/* Resume Document */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white text-black rounded-xl shadow-2xl max-w-[800px] mx-auto"
        style={{ fontFamily: "'Inter', sans-serif" }}
      >
        <div className="p-10">
          {/* Header */}
          <div className="text-center mb-6 pb-4 border-b-2 border-gray-200">
            <h1 className="text-3xl font-bold text-gray-900 mb-1">{pi.fullName || "Your Name"}</h1>
            <div className="flex items-center justify-center gap-3 text-sm text-gray-500 flex-wrap">
              {pi.email && <span>{pi.email}</span>}
              {pi.phone && <span>• {pi.phone}</span>}
              {pi.location && <span>• {pi.location}</span>}
            </div>
            <div className="flex items-center justify-center gap-3 text-sm text-gray-400 mt-1 flex-wrap">
              {pi.linkedin && <a href={pi.linkedin} className="text-blue-500 hover:underline">{pi.linkedin}</a>}
              {pi.website && <a href={pi.website} className="text-blue-500 hover:underline">{pi.website}</a>}
            </div>
          </div>

          {/* Summary */}
          {pi.summary && (
            <div className="mb-5">
              <h2 className="text-sm font-bold text-gray-800 uppercase tracking-widest border-b border-gray-200 pb-1 mb-2">
                Professional Summary
              </h2>
              <p className="text-sm text-gray-600 leading-relaxed">{pi.summary}</p>
            </div>
          )}

          {/* Experience */}
          {exps.length > 0 && (
            <div className="mb-5">
              <h2 className="text-sm font-bold text-gray-800 uppercase tracking-widest border-b border-gray-200 pb-1 mb-3">
                Work Experience
              </h2>
              {exps.map((exp, i) => (
                <div key={i} className="mb-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-base font-semibold text-gray-800">{exp.position}</p>
                      <p className="text-sm text-gray-500">{exp.company}</p>
                    </div>
                    <p className="text-xs text-gray-400 text-right whitespace-nowrap">
                      {exp.startDate} — {exp.current ? "Present" : exp.endDate}
                    </p>
                  </div>
                  {exp.bullets && exp.bullets.filter(Boolean).length > 0 && (
                    <ul className="mt-1.5 space-y-0.5">
                      {exp.bullets.filter(Boolean).map((b, bi) => (
                        <li key={bi} className="text-sm text-gray-600 flex items-start gap-2">
                          <span className="text-gray-400 mt-1">•</span>
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Education */}
          {edus.length > 0 && (
            <div className="mb-5">
              <h2 className="text-sm font-bold text-gray-800 uppercase tracking-widest border-b border-gray-200 pb-1 mb-3">
                Education
              </h2>
              {edus.map((edu, i) => (
                <div key={i} className="mb-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-base font-semibold text-gray-800">
                        {edu.degree}{edu.field ? ` in ${edu.field}` : ""}
                      </p>
                      <p className="text-sm text-gray-500">{edu.institution}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-gray-400">{edu.startDate} — {edu.endDate}</p>
                      {edu.gpa && <p className="text-xs text-gray-400">GPA: {edu.gpa}</p>}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Skills */}
          {skills.length > 0 && (
            <div className="mb-5">
              <h2 className="text-sm font-bold text-gray-800 uppercase tracking-widest border-b border-gray-200 pb-1 mb-2">
                Skills
              </h2>
              <div className="flex flex-wrap gap-2">
                {skills.map((s, i) => (
                  <span key={i} className="px-2.5 py-1 text-xs bg-gray-100 text-gray-700 rounded-md font-medium">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Projects */}
          {projects.length > 0 && (
            <div className="mb-5">
              <h2 className="text-sm font-bold text-gray-800 uppercase tracking-widest border-b border-gray-200 pb-1 mb-3">
                Projects
              </h2>
              {projects.map((proj, i) => (
                <div key={i} className="mb-3">
                  <p className="text-base font-semibold text-gray-800">
                    {proj.name}
                    {proj.url && (
                      <a href={proj.url} className="text-blue-500 text-xs ml-2 font-normal hover:underline">{proj.url}</a>
                    )}
                  </p>
                  {proj.description && <p className="text-sm text-gray-600 mt-0.5">{proj.description}</p>}
                  {proj.technologies && proj.technologies.length > 0 && (
                    <p className="text-xs text-gray-400 mt-1">Tech: {proj.technologies.join(", ")}</p>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Languages */}
          {languages.length > 0 && (
            <div>
              <h2 className="text-sm font-bold text-gray-800 uppercase tracking-widest border-b border-gray-200 pb-1 mb-2">
                Languages
              </h2>
              <div className="flex flex-wrap gap-3">
                {languages.map((lang, i) => (
                  <span key={i} className="text-sm text-gray-600">
                    {lang.name} <span className="text-gray-400">({lang.proficiency})</span>
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </>
  );
}
