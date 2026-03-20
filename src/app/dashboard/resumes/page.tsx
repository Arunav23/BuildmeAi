"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FileText, Plus, MoreVertical, Download, Trash2, Eye, Edit, BarChart3 } from "lucide-react";
import Link from "next/link";
import DashboardHeader from "@/components/DashboardHeader";
import toast from "react-hot-toast";
import { formatDate } from "@/utils/helpers";

interface Resume {
  id: string;
  title: string;
  slug: string;
  atsScore: number | null;
  updatedAt: string;
  template?: { name: string } | null;
  _count: { downloads: number; versions: number };
}

const fadeUp = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } };
const stagger = { visible: { transition: { staggerChildren: 0.06 } } };

export default function ResumesPage() {
  const [resumes, setResumes] = useState<Resume[]>([]);
  const [loading, setLoading] = useState(true);
  const [menuOpen, setMenuOpen] = useState<string | null>(null);

  useEffect(() => {
    fetchResumes();
  }, []);

  const fetchResumes = async () => {
    try {
      const res = await fetch("/api/resumes");
      const data = await res.json();
      setResumes(data.resumes || []);
    } catch {
      toast.error("Failed to load resumes");
    } finally {
      setLoading(false);
    }
  };

  const deleteResume = async (id: string) => {
    if (!confirm("Are you sure you want to delete this resume?")) return;
    try {
      await fetch(`/api/resumes/${id}`, { method: "DELETE" });
      setResumes((prev) => prev.filter((r) => r.id !== id));
      toast.success("Resume deleted");
    } catch {
      toast.error("Failed to delete resume");
    }
  };

  return (
    <>
      <DashboardHeader
        title="My Resumes"
        subtitle="Manage and edit your resumes"
        action={{ label: "New Resume", href: "/dashboard/resumes/new" }}
      />

      {loading ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="glass-card p-5 animate-pulse">
              <div className="h-4 bg-white/5 rounded w-3/4 mb-3" />
              <div className="h-3 bg-white/5 rounded w-1/2 mb-6" />
              <div className="h-32 bg-white/5 rounded" />
            </div>
          ))}
        </div>
      ) : resumes.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card p-12 text-center"
        >
          <FileText className="w-16 h-16 text-surface-200/15 mx-auto mb-4" />
          <h3 className="text-xl font-semibold mb-2">No resumes yet</h3>
          <p className="text-sm text-surface-200/50 mb-6 max-w-md mx-auto">
            Create your first resume and let AI help you craft a professional profile that stands out.
          </p>
          <Link href="/dashboard/resumes/new" className="btn-primary inline-flex">
            <Plus className="w-4 h-4" />
            Create Your First Resume
          </Link>
        </motion.div>
      ) : (
        <motion.div
          initial="hidden"
          animate="visible"
          variants={stagger}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {resumes.map((resume) => (
            <motion.div
              key={resume.id}
              variants={fadeUp}
              className="glass-card overflow-hidden group"
            >
              {/* Preview */}
              <div className="h-40 bg-gradient-to-br from-primary-600/20 to-accent-500/10 relative p-5">
                <div className="space-y-2">
                  <div className="w-20 h-2.5 bg-white/20 rounded" />
                  <div className="w-full h-1.5 bg-white/10 rounded" />
                  <div className="w-3/4 h-1.5 bg-white/10 rounded" />
                  <div className="mt-3 w-14 h-2 bg-white/15 rounded" />
                  <div className="w-full h-1 bg-white/8 rounded" />
                  <div className="w-5/6 h-1 bg-white/8 rounded" />
                </div>
                {resume.atsScore !== null && (
                  <div className="absolute top-3 right-3 px-2 py-1 rounded-lg bg-black/40 backdrop-blur text-xs font-semibold flex items-center gap-1">
                    <BarChart3 className="w-3 h-3 text-primary-400" />
                    {resume.atsScore}%
                  </div>
                )}
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                  <Link
                    href={`/dashboard/resumes/${resume.id}`}
                    className="btn-primary text-xs py-2 px-3"
                  >
                    <Edit className="w-3 h-3" /> Edit
                  </Link>
                  <Link
                    href={`/dashboard/resumes/${resume.id}/preview`}
                    className="btn-secondary text-xs py-2 px-3"
                  >
                    <Eye className="w-3 h-3" /> Preview
                  </Link>
                </div>
              </div>

              {/* Info */}
              <div className="p-4">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-semibold text-sm">{resume.title}</h3>
                    <p className="text-xs text-surface-200/40 mt-0.5">
                      Updated {formatDate(resume.updatedAt)}
                    </p>
                  </div>
                  <div className="relative">
                    <button
                      onClick={() => setMenuOpen(menuOpen === resume.id ? null : resume.id)}
                      className="p-1.5 rounded-lg hover:bg-white/[0.06] transition-colors"
                    >
                      <MoreVertical className="w-4 h-4 text-surface-200/40" />
                    </button>
                    {menuOpen === resume.id && (
                      <div className="absolute right-0 top-8 w-40 glass-card p-1 z-10">
                        <Link
                          href={`/dashboard/resumes/${resume.id}`}
                          className="flex items-center gap-2 px-3 py-2 text-xs rounded-lg hover:bg-white/[0.06]"
                        >
                          <Edit className="w-3 h-3" /> Edit
                        </Link>
                        <button className="flex items-center gap-2 px-3 py-2 text-xs rounded-lg hover:bg-white/[0.06] w-full text-left">
                          <Download className="w-3 h-3" /> Download
                        </button>
                        <button
                          onClick={() => deleteResume(resume.id)}
                          className="flex items-center gap-2 px-3 py-2 text-xs rounded-lg hover:bg-red-500/10 text-red-400 w-full text-left"
                        >
                          <Trash2 className="w-3 h-3" /> Delete
                        </button>
                      </div>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-3 mt-3">
                  <span className="text-xs text-surface-200/30 flex items-center gap-1">
                    <Download className="w-3 h-3" /> {resume._count.downloads}
                  </span>
                  <span className="text-xs text-surface-200/30">
                    {resume._count.versions} versions
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      )}
    </>
  );
}
