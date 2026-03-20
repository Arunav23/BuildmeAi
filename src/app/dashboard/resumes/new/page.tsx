"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  User, Briefcase, GraduationCap, Code, Award, Languages, ArrowLeft,
  ArrowRight, Plus, Trash2, Save, Sparkles, Eye
} from "lucide-react";
import { useResumeStore } from "@/store";
import DashboardHeader from "@/components/DashboardHeader";
import toast from "react-hot-toast";
import { v4 as uuid } from "uuid";

const steps = [
  { label: "Personal Info", icon: User },
  { label: "Experience", icon: Briefcase },
  { label: "Education", icon: GraduationCap },
  { label: "Skills", icon: Code },
  { label: "Projects", icon: Award },
  { label: "Languages", icon: Languages },
];

export default function NewResumePage() {
  const router = useRouter();
  const { resume, updateResume, currentStep, setStep, nextStep, prevStep } = useResumeStore();
  const [saving, setSaving] = useState(false);
  const [title, setTitle] = useState(resume.title || "");

  const handleSave = async () => {
    setSaving(true);
    try {
      const res = await fetch("/api/resumes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: title || "Untitled Resume", content: resume }),
      });
      const data = await res.json();
      if (res.ok) {
        toast.success("Resume saved!");
        router.push(`/dashboard/resumes/${data.resume.id}`);
      } else {
        toast.error(data.error || "Failed to save");
      }
    } catch {
      toast.error("Failed to save resume");
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <DashboardHeader title="Create Resume" subtitle="Fill in your details step by step" />

      {/* Title */}
      <div className="mb-6">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Resume Title (e.g., Software Engineer Resume)"
          className="input-field text-lg font-semibold"
        />
      </div>

      {/* Step Indicator */}
      <div className="flex items-center gap-2 mb-8 overflow-x-auto pb-2">
        {steps.map((step, i) => (
          <button
            key={step.label}
            onClick={() => setStep(i)}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${
              i === currentStep
                ? "bg-primary-600/20 text-primary-300 border border-primary-500/30"
                : i < currentStep
                ? "text-surface-200/60 bg-white/[0.03]"
                : "text-surface-200/30 bg-white/[0.02]"
            }`}
          >
            <step.icon className="w-4 h-4" />
            {step.label}
          </button>
        ))}
      </div>

      {/* Form Content */}
      <motion.div
        key={currentStep}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3 }}
        className="glass-card p-6 sm:p-8"
      >
        {currentStep === 0 && <PersonalInfoStep resume={resume} updateResume={updateResume} />}
        {currentStep === 1 && <ExperienceStep resume={resume} updateResume={updateResume} />}
        {currentStep === 2 && <EducationStep resume={resume} updateResume={updateResume} />}
        {currentStep === 3 && <SkillsStep resume={resume} updateResume={updateResume} />}
        {currentStep === 4 && <ProjectsStep resume={resume} updateResume={updateResume} />}
        {currentStep === 5 && <LanguagesStep resume={resume} updateResume={updateResume} />}
      </motion.div>

      {/* Navigation */}
      <div className="flex items-center justify-between mt-6">
        <button
          onClick={prevStep}
          disabled={currentStep === 0}
          className="btn-secondary disabled:opacity-30"
        >
          <ArrowLeft className="w-4 h-4" /> Previous
        </button>

        <div className="flex items-center gap-3">
          <button onClick={handleSave} disabled={saving} className="btn-secondary">
            <Save className="w-4 h-4" />
            {saving ? "Saving..." : "Save Draft"}
          </button>

          {currentStep < steps.length - 1 ? (
            <button onClick={nextStep} className="btn-primary">
              Next <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button onClick={handleSave} disabled={saving} className="btn-primary">
              <Sparkles className="w-4 h-4" />
              {saving ? "Creating..." : "Create Resume"}
            </button>
          )}
        </div>
      </div>
    </>
  );
}

// ── Step Components ────────────────────────────────────────

function PersonalInfoStep({ resume, updateResume }: { resume: Record<string, unknown>; updateResume: (d: Record<string, unknown>) => void }) {
  const info = (resume.personalInfo || {}) as Record<string, string>;
  const update = (field: string, value: string) => {
    updateResume({ personalInfo: { ...info, [field]: value } });
  };

  return (
    <div className="space-y-5">
      <h3 className="text-lg font-semibold">Personal Information</h3>
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="text-xs font-medium text-surface-200/60 mb-1.5 block">Full Name *</label>
          <input value={info.fullName || ""} onChange={(e) => update("fullName", e.target.value)} className="input-field" placeholder="John Doe" />
        </div>
        <div>
          <label className="text-xs font-medium text-surface-200/60 mb-1.5 block">Email *</label>
          <input value={info.email || ""} onChange={(e) => update("email", e.target.value)} className="input-field" placeholder="john@example.com" type="email" />
        </div>
        <div>
          <label className="text-xs font-medium text-surface-200/60 mb-1.5 block">Phone</label>
          <input value={info.phone || ""} onChange={(e) => update("phone", e.target.value)} className="input-field" placeholder="+1 (555) 123-4567" />
        </div>
        <div>
          <label className="text-xs font-medium text-surface-200/60 mb-1.5 block">Location</label>
          <input value={info.location || ""} onChange={(e) => update("location", e.target.value)} className="input-field" placeholder="San Francisco, CA" />
        </div>
        <div>
          <label className="text-xs font-medium text-surface-200/60 mb-1.5 block">LinkedIn</label>
          <input value={info.linkedin || ""} onChange={(e) => update("linkedin", e.target.value)} className="input-field" placeholder="linkedin.com/in/johndoe" />
        </div>
        <div>
          <label className="text-xs font-medium text-surface-200/60 mb-1.5 block">Website</label>
          <input value={info.website || ""} onChange={(e) => update("website", e.target.value)} className="input-field" placeholder="johndoe.com" />
        </div>
      </div>
      <div>
        <label className="text-xs font-medium text-surface-200/60 mb-1.5 block">Professional Summary</label>
        <textarea
          value={info.summary || ""}
          onChange={(e) => update("summary", e.target.value)}
          className="input-field h-32 resize-none"
          placeholder="Write a brief professional summary..."
        />
      </div>
    </div>
  );
}

function ExperienceStep({ resume, updateResume }: { resume: Record<string, unknown>; updateResume: (d: Record<string, unknown>) => void }) {
  const experiences = (resume.experience || []) as Array<Record<string, unknown>>;

  const addExperience = () => {
    updateResume({
      experience: [...experiences, { id: uuid(), company: "", position: "", startDate: "", endDate: "", current: false, description: "", bullets: [""] }],
    });
  };

  const updateExp = (index: number, field: string, value: unknown) => {
    const updated = [...experiences];
    updated[index] = { ...updated[index], [field]: value };
    updateResume({ experience: updated });
  };

  const removeExp = (index: number) => {
    updateResume({ experience: experiences.filter((_, i) => i !== index) });
  };

  const addBullet = (index: number) => {
    const updated = [...experiences];
    const bullets = [...((updated[index].bullets as string[]) || []), ""];
    updated[index] = { ...updated[index], bullets };
    updateResume({ experience: updated });
  };

  const updateBullet = (expIndex: number, bulletIndex: number, value: string) => {
    const updated = [...experiences];
    const bullets = [...((updated[expIndex].bullets as string[]) || [])];
    bullets[bulletIndex] = value;
    updated[expIndex] = { ...updated[expIndex], bullets };
    updateResume({ experience: updated });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Work Experience</h3>
        <button onClick={addExperience} className="btn-secondary text-sm">
          <Plus className="w-4 h-4" /> Add Experience
        </button>
      </div>

      {experiences.length === 0 && (
        <div className="text-center py-8 text-surface-200/40">
          <Briefcase className="w-10 h-10 mx-auto mb-3 opacity-50" />
          <p className="text-sm">No experience added yet. Click &quot;Add Experience&quot; to start.</p>
        </div>
      )}

      {experiences.map((exp, i) => (
        <div key={exp.id as string} className="p-5 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-surface-200/60">Experience #{i + 1}</span>
            <button onClick={() => removeExp(i)} className="p-1.5 rounded-lg hover:bg-red-500/10 text-red-400">
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-medium text-surface-200/60 mb-1.5 block">Company</label>
              <input value={(exp.company as string) || ""} onChange={(e) => updateExp(i, "company", e.target.value)} className="input-field" placeholder="Google" />
            </div>
            <div>
              <label className="text-xs font-medium text-surface-200/60 mb-1.5 block">Position</label>
              <input value={(exp.position as string) || ""} onChange={(e) => updateExp(i, "position", e.target.value)} className="input-field" placeholder="Software Engineer" />
            </div>
            <div>
              <label className="text-xs font-medium text-surface-200/60 mb-1.5 block">Start Date</label>
              <input type="month" value={(exp.startDate as string) || ""} onChange={(e) => updateExp(i, "startDate", e.target.value)} className="input-field" />
            </div>
            <div>
              <label className="text-xs font-medium text-surface-200/60 mb-1.5 block">End Date</label>
              <input type="month" value={(exp.endDate as string) || ""} onChange={(e) => updateExp(i, "endDate", e.target.value)} className="input-field" disabled={exp.current as boolean} placeholder={exp.current ? "Present" : ""} />
              <label className="flex items-center gap-2 mt-2 text-xs text-surface-200/60">
                <input type="checkbox" checked={exp.current as boolean} onChange={(e) => updateExp(i, "current", e.target.checked)} className="rounded" />
                Currently working here
              </label>
            </div>
          </div>
          {/* Bullet Points */}
          <div>
            <label className="text-xs font-medium text-surface-200/60 mb-1.5 block">Key Achievements</label>
            {((exp.bullets as string[]) || []).map((bullet, bi) => (
              <div key={bi} className="flex items-center gap-2 mb-2">
                <span className="text-surface-200/30 text-xs">•</span>
                <input
                  value={bullet}
                  onChange={(e) => updateBullet(i, bi, e.target.value)}
                  className="input-field flex-1"
                  placeholder="Achieved X by doing Y, resulting in Z..."
                />
              </div>
            ))}
            <button onClick={() => addBullet(i)} className="text-xs text-primary-400 hover:text-primary-300 font-medium flex items-center gap-1 mt-1">
              <Plus className="w-3 h-3" /> Add bullet point
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

function EducationStep({ resume, updateResume }: { resume: Record<string, unknown>; updateResume: (d: Record<string, unknown>) => void }) {
  const education = (resume.education || []) as Array<Record<string, string>>;

  const addEducation = () => {
    updateResume({
      education: [...education, { id: uuid(), institution: "", degree: "", field: "", startDate: "", endDate: "", gpa: "" }],
    });
  };

  const updateEdu = (index: number, field: string, value: string) => {
    const updated = [...education];
    updated[index] = { ...updated[index], [field]: value };
    updateResume({ education: updated });
  };

  const removeEdu = (index: number) => {
    updateResume({ education: education.filter((_, i) => i !== index) });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Education</h3>
        <button onClick={addEducation} className="btn-secondary text-sm">
          <Plus className="w-4 h-4" /> Add Education
        </button>
      </div>

      {education.length === 0 && (
        <div className="text-center py-8 text-surface-200/40">
          <GraduationCap className="w-10 h-10 mx-auto mb-3 opacity-50" />
          <p className="text-sm">No education added yet.</p>
        </div>
      )}

      {education.map((edu, i) => (
        <div key={edu.id} className="p-5 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-surface-200/60">Education #{i + 1}</span>
            <button onClick={() => removeEdu(i)} className="p-1.5 rounded-lg hover:bg-red-500/10 text-red-400">
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-medium text-surface-200/60 mb-1.5 block">Institution</label>
              <input value={edu.institution || ""} onChange={(e) => updateEdu(i, "institution", e.target.value)} className="input-field" placeholder="MIT" />
            </div>
            <div>
              <label className="text-xs font-medium text-surface-200/60 mb-1.5 block">Degree</label>
              <input value={edu.degree || ""} onChange={(e) => updateEdu(i, "degree", e.target.value)} className="input-field" placeholder="Bachelor of Science" />
            </div>
            <div>
              <label className="text-xs font-medium text-surface-200/60 mb-1.5 block">Field of Study</label>
              <input value={edu.field || ""} onChange={(e) => updateEdu(i, "field", e.target.value)} className="input-field" placeholder="Computer Science" />
            </div>
            <div>
              <label className="text-xs font-medium text-surface-200/60 mb-1.5 block">GPA</label>
              <input value={edu.gpa || ""} onChange={(e) => updateEdu(i, "gpa", e.target.value)} className="input-field" placeholder="3.9/4.0" />
            </div>
            <div>
              <label className="text-xs font-medium text-surface-200/60 mb-1.5 block">Start Date</label>
              <input type="month" value={edu.startDate || ""} onChange={(e) => updateEdu(i, "startDate", e.target.value)} className="input-field" />
            </div>
            <div>
              <label className="text-xs font-medium text-surface-200/60 mb-1.5 block">End Date</label>
              <input type="month" value={edu.endDate || ""} onChange={(e) => updateEdu(i, "endDate", e.target.value)} className="input-field" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function SkillsStep({ resume, updateResume }: { resume: Record<string, unknown>; updateResume: (d: Record<string, unknown>) => void }) {
  const skills = (resume.skills || []) as string[];
  const [newSkill, setNewSkill] = useState("");

  const addSkill = () => {
    if (newSkill.trim()) {
      updateResume({ skills: [...skills, newSkill.trim()] });
      setNewSkill("");
    }
  };

  const removeSkill = (index: number) => {
    updateResume({ skills: skills.filter((_, i) => i !== index) });
  };

  return (
    <div className="space-y-5">
      <h3 className="text-lg font-semibold">Skills</h3>
      <div className="flex gap-2">
        <input
          value={newSkill}
          onChange={(e) => setNewSkill(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addSkill())}
          className="input-field flex-1"
          placeholder="Type a skill and press Enter..."
        />
        <button onClick={addSkill} className="btn-primary">
          <Plus className="w-4 h-4" /> Add
        </button>
      </div>
      <div className="flex flex-wrap gap-2">
        {skills.map((skill, i) => (
          <span key={i} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary-500/10 border border-primary-500/20 text-sm text-primary-300">
            {skill}
            <button onClick={() => removeSkill(i)} className="hover:text-red-400 transition-colors">
              <Trash2 className="w-3 h-3" />
            </button>
          </span>
        ))}
        {skills.length === 0 && <p className="text-sm text-surface-200/40">No skills added yet</p>}
      </div>
    </div>
  );
}

function ProjectsStep({ resume, updateResume }: { resume: Record<string, unknown>; updateResume: (d: Record<string, unknown>) => void }) {
  const projects = (resume.projects || []) as Array<Record<string, unknown>>;

  const addProject = () => {
    updateResume({
      projects: [...projects, { id: uuid(), name: "", description: "", url: "", technologies: [] }],
    });
  };

  const updateProj = (index: number, field: string, value: unknown) => {
    const updated = [...projects];
    updated[index] = { ...updated[index], [field]: value };
    updateResume({ projects: updated });
  };

  const removeProj = (index: number) => {
    updateResume({ projects: projects.filter((_, i) => i !== index) });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Projects</h3>
        <button onClick={addProject} className="btn-secondary text-sm">
          <Plus className="w-4 h-4" /> Add Project
        </button>
      </div>

      {projects.map((proj, i) => (
        <div key={proj.id as string} className="p-5 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-surface-200/60">Project #{i + 1}</span>
            <button onClick={() => removeProj(i)} className="p-1.5 rounded-lg hover:bg-red-500/10 text-red-400">
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-medium text-surface-200/60 mb-1.5 block">Project Name</label>
              <input value={(proj.name as string) || ""} onChange={(e) => updateProj(i, "name", e.target.value)} className="input-field" placeholder="My Awesome Project" />
            </div>
            <div>
              <label className="text-xs font-medium text-surface-200/60 mb-1.5 block">URL</label>
              <input value={(proj.url as string) || ""} onChange={(e) => updateProj(i, "url", e.target.value)} className="input-field" placeholder="https://..." />
            </div>
          </div>
          <div>
            <label className="text-xs font-medium text-surface-200/60 mb-1.5 block">Description</label>
            <textarea value={(proj.description as string) || ""} onChange={(e) => updateProj(i, "description", e.target.value)} className="input-field h-20 resize-none" placeholder="Describe your project..." />
          </div>
        </div>
      ))}
    </div>
  );
}

function LanguagesStep({ resume, updateResume }: { resume: Record<string, unknown>; updateResume: (d: Record<string, unknown>) => void }) {
  const languages = (resume.languages || []) as Array<Record<string, string>>;

  const addLanguage = () => {
    updateResume({
      languages: [...languages, { name: "", proficiency: "Intermediate" }],
    });
  };

  const updateLang = (index: number, field: string, value: string) => {
    const updated = [...languages];
    updated[index] = { ...updated[index], [field]: value };
    updateResume({ languages: updated });
  };

  const removeLang = (index: number) => {
    updateResume({ languages: languages.filter((_, i) => i !== index) });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Languages</h3>
        <button onClick={addLanguage} className="btn-secondary text-sm">
          <Plus className="w-4 h-4" /> Add Language
        </button>
      </div>

      {languages.map((lang, i) => (
        <div key={i} className="flex items-center gap-4 p-4 rounded-xl bg-white/[0.02] border border-white/[0.06]">
          <input value={lang.name || ""} onChange={(e) => updateLang(i, "name", e.target.value)} className="input-field flex-1" placeholder="English" />
          <select value={lang.proficiency || "Intermediate"} onChange={(e) => updateLang(i, "proficiency", e.target.value)} className="input-field w-40">
            <option value="Native">Native</option>
            <option value="Fluent">Fluent</option>
            <option value="Advanced">Advanced</option>
            <option value="Intermediate">Intermediate</option>
            <option value="Basic">Basic</option>
          </select>
          <button onClick={() => removeLang(i)} className="p-1.5 rounded-lg hover:bg-red-500/10 text-red-400">
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      ))}
    </div>
  );
}
