"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Crown, Lock, Check, FileText, Eye, Sparkles } from "lucide-react";
import DashboardHeader from "@/components/DashboardHeader";
import toast from "react-hot-toast";
import { useNotificationStore } from "@/store/notificationStore";

const fadeUp = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } };

const templates = [
  { id: "modern", name: "Modern", category: "Professional", premium: false, desc: "Clean, contemporary layout", accent: "#6366f1", sidebar: true },
  { id: "minimal", name: "Minimal", category: "Clean", premium: false, desc: "Simple and elegant design", accent: "#71717a", sidebar: false },
  { id: "executive", name: "Executive", category: "Leadership", premium: true, desc: "Bold design for leaders", accent: "#d97706", sidebar: true },
  { id: "creative", name: "Creative", category: "Design", premium: true, desc: "Standout creative design", accent: "#db2777", sidebar: false },
  { id: "tech-pro", name: "Tech Pro", category: "Engineering", premium: true, desc: "Optimized for engineers", accent: "#059669", sidebar: true },
  { id: "classic", name: "Classic", category: "Traditional", premium: false, desc: "Traditional recruiter format", accent: "#2563eb", sidebar: false },
  { id: "bold", name: "Bold", category: "Standout", premium: true, desc: "Strong first impression", accent: "#dc2626", sidebar: true },
  { id: "elegant", name: "Elegant", category: "Sophisticated", premium: true, desc: "Refined subtle elegance", accent: "#7c3aed", sidebar: false },
];

/* ── Realistic mini resume preview rendered with divs ── */
function ResumePreview({ accent, sidebar }: { accent: string; sidebar: boolean }) {
  if (sidebar) {
    return (
      <div className="w-full h-full flex text-[3px] leading-[5px] overflow-hidden">
        {/* Sidebar */}
        <div className="w-[38%] h-full p-2" style={{ background: accent }}>
          {/* Avatar */}
          <div className="w-6 h-6 rounded-full bg-white/30 mx-auto mb-1.5" />
          <div className="h-[3px] w-10 bg-white/50 rounded mx-auto mb-0.5" />
          <div className="h-[2px] w-8 bg-white/30 rounded mx-auto mb-2" />
          {/* Contact */}
          <div className="h-[2px] w-6 bg-white/50 rounded mb-1" />
          <div className="space-y-[2px] mb-2">
            <div className="h-[2px] w-full bg-white/20 rounded" />
            <div className="h-[2px] w-full bg-white/20 rounded" />
            <div className="h-[2px] w-10 bg-white/20 rounded" />
          </div>
          {/* Skills */}
          <div className="h-[2px] w-5 bg-white/50 rounded mb-1" />
          <div className="flex flex-wrap gap-[2px] mb-2">
            {[8, 10, 6, 9, 7, 11].map((w, i) => (
              <div key={i} className="h-[3px] rounded bg-white/25" style={{ width: w }} />
            ))}
          </div>
          {/* Education */}
          <div className="h-[2px] w-8 bg-white/50 rounded mb-1" />
          <div className="h-[2px] w-12 bg-white/20 rounded mb-[1px]" />
          <div className="h-[2px] w-10 bg-white/15 rounded" />
        </div>
        {/* Main */}
        <div className="flex-1 p-2 bg-white">
          <div className="h-[3px] w-14 rounded mb-[2px]" style={{ background: accent }} />
          <div className="h-[2px] w-full bg-gray-200 rounded mb-[1px]" />
          <div className="h-[2px] w-[90%] bg-gray-200 rounded mb-[1px]" />
          <div className="h-[2px] w-[80%] bg-gray-200 rounded mb-2" />
          <div className="h-[3px] w-10 rounded mb-1" style={{ background: accent, opacity: 0.7 }} />
          <div className="mb-1.5">
            <div className="h-[2px] w-12 bg-gray-300 rounded mb-[2px]" />
            <div className="h-[2px] w-8 bg-gray-200 rounded mb-[1px]" />
            <div className="h-[2px] w-full bg-gray-100 rounded mb-[1px]" />
            <div className="h-[2px] w-[95%] bg-gray-100 rounded mb-[1px]" />
            <div className="h-[2px] w-[85%] bg-gray-100 rounded" />
          </div>
          <div className="mb-1.5">
            <div className="h-[2px] w-14 bg-gray-300 rounded mb-[2px]" />
            <div className="h-[2px] w-9 bg-gray-200 rounded mb-[1px]" />
            <div className="h-[2px] w-full bg-gray-100 rounded mb-[1px]" />
            <div className="h-[2px] w-[90%] bg-gray-100 rounded mb-[1px]" />
            <div className="h-[2px] w-[75%] bg-gray-100 rounded" />
          </div>
          <div className="h-[3px] w-8 rounded mb-1" style={{ background: accent, opacity: 0.7 }} />
          <div className="h-[2px] w-12 bg-gray-300 rounded mb-[2px]" />
          <div className="h-[2px] w-10 bg-gray-200 rounded" />
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-white p-2.5 text-[3px] leading-[5px] overflow-hidden">
      {/* Top header */}
      <div className="text-center mb-2 pb-1.5" style={{ borderBottom: `1px solid ${accent}30` }}>
        <div className="h-[4px] w-16 rounded mx-auto mb-[2px]" style={{ background: accent }} />
        <div className="h-[2px] w-12 bg-gray-300 rounded mx-auto mb-[1px]" />
        <div className="flex justify-center gap-2">
          <div className="h-[2px] w-8 bg-gray-200 rounded" />
          <div className="h-[2px] w-10 bg-gray-200 rounded" />
          <div className="h-[2px] w-6 bg-gray-200 rounded" />
        </div>
      </div>
      {/* Summary */}
      <div className="h-[2px] w-8 rounded mb-1" style={{ background: accent, opacity: 0.7 }} />
      <div className="h-[2px] w-full bg-gray-100 rounded mb-[1px]" />
      <div className="h-[2px] w-[95%] bg-gray-100 rounded mb-[1px]" />
      <div className="h-[2px] w-[80%] bg-gray-100 rounded mb-2" />
      {/* Experience */}
      <div className="h-[2px] w-10 rounded mb-1" style={{ background: accent, opacity: 0.7 }} />
      <div className="flex justify-between mb-[2px]">
        <div className="h-[2px] w-14 bg-gray-300 rounded" />
        <div className="h-[2px] w-8 bg-gray-200 rounded" />
      </div>
      <div className="h-[2px] w-10 bg-gray-300 rounded mb-[1px]" />
      <div className="h-[2px] w-full bg-gray-100 rounded mb-[1px]" />
      <div className="h-[2px] w-[90%] bg-gray-100 rounded mb-1.5" />
      <div className="flex justify-between mb-[2px]">
        <div className="h-[2px] w-12 bg-gray-300 rounded" />
        <div className="h-[2px] w-8 bg-gray-200 rounded" />
      </div>
      <div className="h-[2px] w-8 bg-gray-300 rounded mb-[1px]" />
      <div className="h-[2px] w-full bg-gray-100 rounded mb-[1px]" />
      <div className="h-[2px] w-[85%] bg-gray-100 rounded mb-2" />
      {/* Skills */}
      <div className="h-[2px] w-6 rounded mb-1" style={{ background: accent, opacity: 0.7 }} />
      <div className="flex flex-wrap gap-[2px]">
        {[10, 8, 12, 7, 9, 11, 8, 6].map((w, i) => (
          <div key={i} className="h-[3px] rounded" style={{ width: w, background: `${accent}20` }} />
        ))}
      </div>
    </div>
  );
}

export default function TemplatesPage() {
  const router = useRouter();
  const [creating, setCreating] = useState<string | null>(null);
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null);
  const [previewTemplate, setPreviewTemplate] = useState<string | null>(null);
  const addNotification = useNotificationStore((s) => s.addNotification);

  const handleUseTemplate = async (templateId: string, isPremium: boolean) => {
    if (isPremium) {
      toast.error("Upgrade to Pro to unlock premium templates");
      router.push("/dashboard/billing");
      return;
    }

    setCreating(templateId);
    try {
      const tpl = templates.find((t) => t.id === templateId);
      const res = await fetch("/api/resumes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: `${tpl?.name || "New"} Resume`,
          content: {
            personalInfo: { fullName: "", email: "", phone: "", location: "", linkedin: "", website: "", summary: "" },
            experience: [],
            education: [],
            skills: [],
            projects: [],
            languages: [],
          },
          templateId: templateId,
        }),
      });

      const data = await res.json();
      if (res.ok) {
        toast.success(`Resume created with ${tpl?.name} template!`);
        addNotification("Resume Created", `New resume with ${tpl?.name} template`, "📄");
        router.push(`/dashboard/resumes/${data.resume.id}`);
      } else {
        toast.error(data.error || "Failed to create resume");
      }
    } catch {
      toast.error("Something went wrong");
    } finally {
      setCreating(null);
    }
  };

  const previewTpl = previewTemplate ? templates.find((t) => t.id === previewTemplate) : null;

  return (
    <>
      <DashboardHeader title="Templates" subtitle="Choose from professionally designed resume templates" />

      {/* Selected template banner */}
      {selectedTemplate && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="glass-card p-4 mb-6 flex items-center justify-between"
        >
          <div className="flex items-center gap-3">
            <Check className="w-5 h-5 text-green-400" />
            <span className="text-sm font-medium">
              Selected: <span className="text-primary-300">{templates.find((t) => t.id === selectedTemplate)?.name}</span>
            </span>
          </div>
          <button
            onClick={() => handleUseTemplate(selectedTemplate, templates.find((t) => t.id === selectedTemplate)?.premium || false)}
            disabled={creating === selectedTemplate}
            className="btn-primary text-sm"
          >
            <FileText className="w-4 h-4" />
            {creating === selectedTemplate ? "Creating..." : "Create Resume"}
          </button>
        </motion.div>
      )}

      <motion.div
        initial="hidden"
        animate="visible"
        variants={{ visible: { transition: { staggerChildren: 0.06 } } }}
        className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5"
      >
        {templates.map((tpl) => (
          <motion.div
            key={tpl.id}
            variants={fadeUp}
            whileHover={{ y: -4 }}
            onClick={() => setSelectedTemplate(tpl.id)}
            className={`glass-card overflow-hidden cursor-pointer group relative transition-all ${
              selectedTemplate === tpl.id ? "ring-2 ring-primary-500 border-primary-500/50" : ""
            }`}
          >
            {tpl.premium && (
              <div className="absolute top-3 right-3 z-10 flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-400 text-xs font-medium backdrop-blur-sm">
                <Crown className="w-3 h-3" /> PRO
              </div>
            )}

            {selectedTemplate === tpl.id && (
              <div className="absolute top-3 left-3 z-10 w-6 h-6 rounded-full bg-primary-500 flex items-center justify-center shadow-lg shadow-primary-500/30">
                <Check className="w-3.5 h-3.5 text-white" />
              </div>
            )}

            {/* Realistic Preview */}
            <div className="h-52 relative overflow-hidden rounded-t-xl border-b border-white/[0.04]">
              <div className="absolute inset-2 rounded-lg overflow-hidden shadow-lg">
                <ResumePreview accent={tpl.accent} sidebar={tpl.sidebar} />
              </div>
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-all flex items-center justify-center gap-2">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setPreviewTemplate(tpl.id);
                  }}
                  className="btn-secondary text-xs"
                >
                  <Eye className="w-3 h-3" /> Preview
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleUseTemplate(tpl.id, tpl.premium);
                  }}
                  disabled={creating === tpl.id}
                  className="btn-primary text-xs"
                >
                  {creating === tpl.id ? (
                    <div className="w-3 h-3 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : tpl.premium ? (
                    <><Lock className="w-3 h-3" /> Unlock</>
                  ) : (
                    <><Sparkles className="w-3 h-3" /> Use</>
                  )}
                </button>
              </div>
            </div>
            <div className="p-4">
              <h3 className="font-semibold text-sm">{tpl.name}</h3>
              <p className="text-xs text-surface-200/40">{tpl.category}</p>
              <p className="text-xs text-surface-200/30 mt-1">{tpl.desc}</p>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Full Preview Modal */}
      {previewTpl && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setPreviewTemplate(null)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="w-full max-w-md rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="aspect-[8.5/11] relative">
              <ResumePreview accent={previewTpl.accent} sidebar={previewTpl.sidebar} />
            </div>
            <div className="p-4 bg-surface-900 flex items-center justify-between">
              <div>
                <h3 className="font-bold">{previewTpl.name}</h3>
                <p className="text-xs text-surface-200/40">{previewTpl.desc}</p>
              </div>
              <div className="flex gap-2">
                <button onClick={() => setPreviewTemplate(null)} className="btn-secondary text-sm">Close</button>
                <button
                  onClick={() => {
                    setPreviewTemplate(null);
                    handleUseTemplate(previewTpl.id, previewTpl.premium);
                  }}
                  className="btn-primary text-sm"
                >
                  Use Template
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </>
  );
}
