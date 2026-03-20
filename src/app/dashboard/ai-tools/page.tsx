"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Sparkles,
  RefreshCw,
  Target,
  MessageSquare,
  Lightbulb,
  CheckCircle2,
  ArrowRight,
  Wand2,
  BarChart3,
} from "lucide-react";
import DashboardHeader from "@/components/DashboardHeader";
import toast from "react-hot-toast";
import { useNotificationStore } from "@/store/notificationStore";

const fadeUp = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } };

const aiTools = [
  {
    id: "rewrite",
    title: "AI Resume Rewriter",
    desc: "Transform your resume into a polished, professional document",
    icon: RefreshCw,
    gradient: "from-blue-500 to-cyan-500",
    inputLabel: "Paste your resume content",
    inputPlaceholder: "Paste the text you want rewritten...",
    hasJobTitle: true,
  },
  {
    id: "enhance-bullets",
    title: "Bullet Point Enhancer",
    desc: "Turn weak bullet points into impact-driven achievements",
    icon: Target,
    gradient: "from-purple-500 to-pink-500",
    inputLabel: "Enter bullet points (one per line)",
    inputPlaceholder: "Managed team of developers\nImproved website performance\nLed migration project",
    hasJobTitle: false,
  },
  {
    id: "why-hire-me",
    title: "Why Hire Me Generator",
    desc: "Generate a compelling personal value proposition",
    icon: MessageSquare,
    gradient: "from-emerald-500 to-teal-500",
    inputLabel: "Brief description of your background",
    inputPlaceholder: "5 years experience in software engineering, specialized in React and cloud infrastructure...",
    hasJobTitle: true,
  },
  {
    id: "grammar",
    title: "Grammar Improver",
    desc: "Fix grammar, spelling, and improve sentence structure",
    icon: CheckCircle2,
    gradient: "from-orange-500 to-red-500",
    inputLabel: "Text to improve",
    inputPlaceholder: "Paste text to check for grammar and spelling...",
    hasJobTitle: false,
  },
  {
    id: "suggest-sections",
    title: "Section Suggestions",
    desc: "Get AI recommendations for additional resume sections",
    icon: Lightbulb,
    gradient: "from-violet-500 to-purple-500",
    inputLabel: "Current sections (comma separated)",
    inputPlaceholder: "Experience, Education, Skills",
    hasJobTitle: true,
  },
  {
    id: "customize-job",
    title: "Job Targeting Engine",
    desc: "Customize your resume for a specific job description",
    icon: Wand2,
    gradient: "from-rose-500 to-pink-500",
    inputLabel: "Your resume content",
    inputPlaceholder: "Paste your resume content...",
    hasJobTitle: false,
    hasJobDescription: true,
  },
  {
    id: "score",
    title: "ATS Resume Scorer",
    desc: "Score your resume against ATS systems and get actionable feedback",
    icon: BarChart3,
    gradient: "from-amber-500 to-yellow-500",
    inputLabel: "Paste your full resume content",
    inputPlaceholder: "Paste your complete resume here to get an ATS compatibility score, suggestions, and missing keywords...",
    hasJobTitle: false,
  },
];

export default function AIToolsPage() {
  const [activeTool, setActiveTool] = useState<string | null>(null);
  const [input, setInput] = useState("");
  const [jobTitle, setJobTitle] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [result, setResult] = useState("");
  const [processing, setProcessing] = useState(false);

  const handleProcess = async () => {
    if (!input.trim()) {
      toast.error("Please enter some content");
      return;
    }
    setProcessing(true);
    setResult("");

    try {
      const tool = aiTools.find((t) => t.id === activeTool);
      const body: Record<string, unknown> = { action: activeTool };

      if (activeTool === "enhance-bullets") {
        body.bullets = input.split("\n").filter(Boolean);
      } else if (activeTool === "suggest-sections") {
        body.sections = input.split(",").map((s) => s.trim());
        body.jobTitle = jobTitle;
      } else if (activeTool === "customize-job") {
        body.content = input;
        body.jobDescription = jobDescription;
      } else if (activeTool === "score") {
        body.content = input;
      } else {
        body.content = input;
        if (tool?.hasJobTitle) body.jobTitle = jobTitle;
      }

      const res = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      const data = await res.json();

      if (res.ok) {
        if (typeof data.result === "string") {
          setResult(data.result);
        } else if (Array.isArray(data.result)) {
          setResult(data.result.join("\n"));
        } else if (data.result && typeof data.result === "object" && "score" in data.result) {
          const s = data.result;
          const level = s.score >= 80 ? "Excellent" : s.score >= 65 ? "Good" : s.score >= 50 ? "Fair" : "Needs Improvement";
          const lines = [
            `🎯 **ATS Compatibility Score: ${s.score}/100** — ${level}\n`,
            `${"█".repeat(Math.round(s.score / 5))}${"░".repeat(20 - Math.round(s.score / 5))} ${s.score}%\n`,
            `---\n`,
            `📋 **Detailed Analysis & Suggestions:**\n`,
            ...((s.suggestions || []) as string[]).map((sg: string) => `${sg}`),
            `\n---\n`,
            `🔑 **Missing Keywords to Add:**\n`,
            ...((s.keywords || []) as string[]).map((kw: string) => `• **${kw}** — Add this to your skills or experience sections`),
            `\n💡 **Next Steps:** Integrate the missing keywords above into your resume naturally, then re-analyze to see your improved score.`,
          ];
          setResult(lines.join("\n"));
        } else {
          setResult(JSON.stringify(data.result, null, 2));
        }
        toast.success("AI processing complete!");
        useNotificationStore.getState().addNotification("AI Analysis Complete", `${currentTool?.title} finished processing`, "🤖");
      } else {
        toast.error(data.error || "Processing failed");
      }
    } catch {
      toast.error("Something went wrong");
    } finally {
      setProcessing(false);
    }
  };

  const currentTool = aiTools.find((t) => t.id === activeTool);

  return (
    <>
      <DashboardHeader
        title="AI Tools"
        subtitle="Supercharge your resume with AI-powered enhancements"
      />

      {!activeTool ? (
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{ visible: { transition: { staggerChildren: 0.06 } } }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {aiTools.map((tool) => (
            <motion.button
              key={tool.id}
              variants={fadeUp}
              onClick={() => setActiveTool(tool.id)}
              className="glass-card p-6 text-left group"
            >
              <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${tool.gradient} flex items-center justify-center mb-4 group-hover:shadow-lg transition-shadow`}>
                <tool.icon className="w-5 h-5 text-white" />
              </div>
              <h3 className="font-semibold mb-1 flex items-center gap-2">
                {tool.title}
                <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
              </h3>
              <p className="text-xs text-surface-200/50">{tool.desc}</p>
            </motion.button>
          ))}
        </motion.div>
      ) : (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <button onClick={() => { setActiveTool(null); setResult(""); setInput(""); }} className="btn-secondary text-sm mb-6">
            ← Back to Tools
          </button>

          <div className="glass-card p-6 sm:p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${currentTool?.gradient} flex items-center justify-center`}>
                {currentTool && <currentTool.icon className="w-5 h-5 text-white" />}
              </div>
              <div>
                <h2 className="font-semibold text-lg">{currentTool?.title}</h2>
                <p className="text-xs text-surface-200/50">{currentTool?.desc}</p>
              </div>
            </div>

            <div className="space-y-4">
              {currentTool?.hasJobTitle && (
                <div>
                  <label className="text-xs font-medium text-surface-200/60 mb-1.5 block">Target Job Title</label>
                  <input value={jobTitle} onChange={(e) => setJobTitle(e.target.value)} className="input-field" placeholder="e.g., Senior Software Engineer" />
                </div>
              )}

              {currentTool?.hasJobDescription && (
                <div>
                  <label className="text-xs font-medium text-surface-200/60 mb-1.5 block">Job Description</label>
                  <textarea value={jobDescription} onChange={(e) => setJobDescription(e.target.value)} className="input-field h-32 resize-none" placeholder="Paste the job description here..." />
                </div>
              )}

              <div>
                <label className="text-xs font-medium text-surface-200/60 mb-1.5 block">{currentTool?.inputLabel}</label>
                <textarea value={input} onChange={(e) => setInput(e.target.value)} className="input-field h-40 resize-none" placeholder={currentTool?.inputPlaceholder} />
              </div>

              <button onClick={handleProcess} disabled={processing} className="btn-primary disabled:opacity-50">
                {processing ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Processing...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    Process with AI
                  </>
                )}
              </button>

              {result && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-6 rounded-xl bg-primary-500/5 border border-primary-500/20 overflow-hidden">
                  <div className="px-5 py-3 border-b border-primary-500/10 flex items-center justify-between">
                    <h3 className="text-sm font-semibold flex items-center gap-2 text-primary-300">
                      <Sparkles className="w-4 h-4" /> AI Analysis Result
                    </h3>
                    <button
                      onClick={() => { navigator.clipboard.writeText(result); toast.success("Copied!"); }}
                      className="btn-secondary text-xs"
                    >
                      Copy
                    </button>
                  </div>
                  <div className="p-5 max-h-[600px] overflow-y-auto">
                    <div
                      className="text-sm text-surface-200/80 leading-relaxed ai-result-content"
                      dangerouslySetInnerHTML={{
                        __html: result
                          .replace(/\*\*(.*?)\*\*/g, '<strong class="text-surface-50 font-semibold">$1</strong>')
                          .replace(/^---$/gm, '<hr class="border-white/[0.06] my-4" />')
                          .replace(/\n/g, "<br />"),
                      }}
                    />
                  </div>
                </motion.div>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </>
  );
}
