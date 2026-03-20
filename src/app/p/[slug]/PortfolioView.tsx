"use client";

import { motion } from "framer-motion";
import { ExternalLink, Github, Linkedin, Twitter, Globe, Mail, Sparkles, MapPin, Phone, Code } from "lucide-react";

interface PortfolioViewProps {
  portfolio: {
    title: string;
    theme: string;
    userName: string;
    userImage: string | null;
    content: {
      headline?: string;
      bio?: string;
      avatar?: string;
      contactEmail?: string;
      phone?: string;
      location?: string;
      // Flat fields from new editor
      github?: string;
      linkedin?: string;
      twitter?: string;
      website?: string;
      // Legacy nested format
      socialLinks?: {
        github?: string;
        linkedin?: string;
        twitter?: string;
        website?: string;
      };
      skills?: string[];
      projects?: Array<{
        id?: string;
        title: string;
        description?: string;
        image?: string;
        url?: string;
        tags?: string[];
        tech?: string[];
      }>;
    };
  };
}

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const themeColors: Record<string, { gradient: string; accent: string }> = {
  modern: { gradient: "from-indigo-600/20 via-purple-600/10 to-transparent", accent: "text-indigo-400" },
  minimal: { gradient: "from-gray-600/15 via-zinc-600/10 to-transparent", accent: "text-gray-400" },
  creative: { gradient: "from-rose-600/20 via-pink-600/10 to-transparent", accent: "text-rose-400" },
  dark: { gradient: "from-slate-600/15 via-zinc-600/10 to-transparent", accent: "text-slate-400" },
};

export default function PortfolioView({ portfolio }: PortfolioViewProps) {
  const { content, userName, theme } = portfolio;
  // Support both flat and nested social link formats
  const socials = {
    github: content.github || content.socialLinks?.github || "",
    linkedin: content.linkedin || content.socialLinks?.linkedin || "",
    twitter: content.twitter || content.socialLinks?.twitter || "",
    website: content.website || content.socialLinks?.website || "",
  };
  const colors = themeColors[theme] || themeColors.modern;
  const projects = content.projects || [];
  const skills = content.skills || [];

  return (
    <div className="min-h-screen bg-surface-950">
      {/* ─── Hero Section ─── */}
      <section className="relative py-28 px-6 overflow-hidden">
        {/* Background effects */}
        <div className="absolute inset-0 pointer-events-none">
          <div className={`absolute inset-0 bg-gradient-to-b ${colors.gradient}`} />
          <div className="absolute top-20 left-1/4 w-[500px] h-[500px] bg-primary-600/10 rounded-full blur-[150px]" />
          <div className="absolute bottom-10 right-1/4 w-[400px] h-[400px] bg-accent-500/8 rounded-full blur-[120px]" />
        </div>

        <motion.div
          initial="hidden"
          animate="visible"
          variants={{ visible: { transition: { staggerChildren: 0.12 } } }}
          className="max-w-4xl mx-auto text-center relative z-10"
        >
          {/* Avatar */}
          <motion.div variants={fadeUp} className="mb-8">
            {content.avatar || portfolio.userImage ? (
              <img
                src={content.avatar || portfolio.userImage || ""}
                alt={userName}
                className="w-28 h-28 rounded-full mx-auto border-4 border-primary-500/20 object-cover shadow-2xl shadow-primary-500/10"
              />
            ) : (
              <div className="w-28 h-28 rounded-full mx-auto bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-4xl font-black shadow-2xl shadow-primary-500/20">
                {userName[0]?.toUpperCase()}
              </div>
            )}
          </motion.div>

          {/* Name */}
          <motion.h1 variants={fadeUp} className="text-5xl sm:text-6xl font-black mb-3 tracking-tight">
            {userName}
          </motion.h1>

          {/* Headline */}
          {content.headline && (
            <motion.p variants={fadeUp} className="text-xl text-surface-200/60 mb-5 font-light">
              {content.headline}
            </motion.p>
          )}

          {/* Location & contact info */}
          <motion.div variants={fadeUp} className="flex items-center justify-center gap-4 text-sm text-surface-200/40 mb-6 flex-wrap">
            {content.location && (
              <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5" />{content.location}</span>
            )}
            {content.contactEmail && (
              <span className="flex items-center gap-1.5"><Mail className="w-3.5 h-3.5" />{content.contactEmail}</span>
            )}
            {content.phone && (
              <span className="flex items-center gap-1.5"><Phone className="w-3.5 h-3.5" />{content.phone}</span>
            )}
          </motion.div>

          {/* Social Links */}
          <motion.div variants={fadeUp} className="flex items-center justify-center gap-3">
            {socials.github && (
              <a href={socials.github.startsWith("http") ? socials.github : `https://${socials.github}`} target="_blank" rel="noopener noreferrer" className="p-3 rounded-xl glass hover:bg-white/[0.08] transition-all hover:scale-110">
                <Github className="w-5 h-5" />
              </a>
            )}
            {socials.linkedin && (
              <a href={socials.linkedin.startsWith("http") ? socials.linkedin : `https://${socials.linkedin}`} target="_blank" rel="noopener noreferrer" className="p-3 rounded-xl glass hover:bg-white/[0.08] transition-all hover:scale-110">
                <Linkedin className="w-5 h-5" />
              </a>
            )}
            {socials.twitter && (
              <a href={socials.twitter.startsWith("http") ? socials.twitter : `https://${socials.twitter}`} target="_blank" rel="noopener noreferrer" className="p-3 rounded-xl glass hover:bg-white/[0.08] transition-all hover:scale-110">
                <Twitter className="w-5 h-5" />
              </a>
            )}
            {socials.website && (
              <a href={socials.website.startsWith("http") ? socials.website : `https://${socials.website}`} target="_blank" rel="noopener noreferrer" className="p-3 rounded-xl glass hover:bg-white/[0.08] transition-all hover:scale-110">
                <Globe className="w-5 h-5" />
              </a>
            )}
            {content.contactEmail && (
              <a href={`mailto:${content.contactEmail}`} className="p-3 rounded-xl glass hover:bg-white/[0.08] transition-all hover:scale-110">
                <Mail className="w-5 h-5" />
              </a>
            )}
          </motion.div>
        </motion.div>
      </section>

      {/* ─── About / Bio ─── */}
      {content.bio && (
        <section className="py-16 px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto"
          >
            <h2 className={`text-sm font-bold uppercase tracking-widest ${colors.accent} mb-4`}>About Me</h2>
            <div className="glass-card p-8">
              <p className="text-surface-200/70 leading-relaxed text-lg font-light">{content.bio}</p>
            </div>
          </motion.div>
        </section>
      )}

      {/* ─── Skills ─── */}
      {skills.length > 0 && (
        <section className="py-16 px-6">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-center mb-8"
            >
              <h2 className={`text-sm font-bold uppercase tracking-widest ${colors.accent} mb-2`}>Skills & Technologies</h2>
              <p className="text-surface-200/40 text-sm">Technologies I work with</p>
            </motion.div>
            <div className="flex flex-wrap justify-center gap-3">
              {skills.map((skill, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.04 }}
                  whileHover={{ scale: 1.08 }}
                  className="px-5 py-2.5 rounded-xl glass text-sm font-medium cursor-default hover:bg-white/[0.08] transition-all"
                >
                  <Code className="w-3.5 h-3.5 inline mr-1.5 opacity-40" />
                  {skill}
                </motion.span>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ─── Projects ─── */}
      {projects.length > 0 && (
        <section className="py-16 px-6">
          <div className="max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-center mb-10"
            >
              <h2 className={`text-sm font-bold uppercase tracking-widest ${colors.accent} mb-2`}>Featured Projects</h2>
              <p className="text-surface-200/40 text-sm">Some of my recent work</p>
            </motion.div>
            <div className="grid sm:grid-cols-2 gap-6">
              {projects.map((project, i) => (
                <motion.div
                  key={project.id || i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="glass-card overflow-hidden group hover:border-primary-500/30 transition-all"
                >
                  {project.image ? (
                    <div className="h-52 overflow-hidden">
                      <img src={project.image} alt={project.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                    </div>
                  ) : (
                    <div className={`h-40 bg-gradient-to-br ${colors.gradient} flex items-center justify-center border-b border-white/[0.04]`}>
                      <div className="w-12 h-12 rounded-xl bg-white/[0.06] flex items-center justify-center">
                        <ExternalLink className="w-5 h-5 text-surface-200/20" />
                      </div>
                    </div>
                  )}
                  <div className="p-6">
                    <h3 className="font-bold text-lg mb-2 flex items-center gap-2 group-hover:text-primary-300 transition-colors">
                      {project.title}
                      {project.url && (
                        <a href={project.url} target="_blank" rel="noopener noreferrer" className="opacity-0 group-hover:opacity-100 transition-opacity">
                          <ExternalLink className="w-4 h-4 text-primary-400" />
                        </a>
                      )}
                    </h3>
                    {project.description && (
                      <p className="text-sm text-surface-200/50 mb-4 leading-relaxed">{project.description}</p>
                    )}
                    {/* Handle both tags and tech arrays */}
                    {((project.tags && project.tags.length > 0) || (project.tech && project.tech.length > 0)) && (
                      <div className="flex flex-wrap gap-1.5">
                        {(project.tags || project.tech || []).map((tag, ti) => (
                          <span key={ti} className="px-2.5 py-1 text-xs rounded-lg bg-primary-500/10 text-primary-300 border border-primary-500/15 font-medium">
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ─── Contact CTA ─── */}
      {content.contactEmail && (
        <section className="py-20 px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-lg mx-auto text-center"
          >
            <div className="glass-card p-10">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary-500 to-accent-500 mx-auto mb-4 flex items-center justify-center shadow-lg shadow-primary-500/20">
                <Mail className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-2xl font-bold mb-2">Let&apos;s Work Together</h2>
              <p className="text-sm text-surface-200/50 mb-6">I&apos;m always open to new opportunities and exciting projects</p>
              <a href={`mailto:${content.contactEmail}`} className="btn-primary inline-flex text-base px-8 py-3">
                <Mail className="w-4 h-4" /> Get in Touch
              </a>
            </div>
          </motion.div>
        </section>
      )}

      {/* ─── Footer ─── */}
      <footer className="py-8 px-6 border-t border-white/[0.04] text-center">
        <p className="text-xs text-surface-200/25 flex items-center justify-center gap-1.5">
          Built with <Sparkles className="w-3 h-3 text-primary-400" /> <span className="font-medium text-surface-200/35">BuildMe AI</span>
        </p>
      </footer>
    </div>
  );
}
