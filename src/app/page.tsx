"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Sparkles,
  FileText,
  Globe,
  BarChart3,
  Zap,
  Shield,
  Download,
  Target,
  Brain,
  ArrowRight,
  Check,
  Star,
} from "lucide-react";
import Navbar from "@/components/Navbar";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.1 } },
};

const features = [
  {
    icon: Brain,
    title: "AI Resume Writer",
    desc: "Let AI craft compelling bullet points and professional summaries tailored to your target role.",
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    icon: BarChart3,
    title: "ATS Score Engine",
    desc: "Get instant compatibility scores and keyword suggestions to beat applicant tracking systems.",
    gradient: "from-purple-500 to-pink-500",
  },
  {
    icon: Target,
    title: "Job Targeting",
    desc: "Customize your resume for specific job descriptions with AI-powered keyword matching.",
    gradient: "from-orange-500 to-red-500",
  },
  {
    icon: Globe,
    title: "Portfolio Generator",
    desc: "Create stunning online portfolios with unique URLs, SEO optimization, and custom themes.",
    gradient: "from-green-500 to-emerald-500",
  },
  {
    icon: Download,
    title: "Multi-Format Export",
    desc: "Download as pixel-perfect PDF or editable DOCX. Share via unique links.",
    gradient: "from-indigo-500 to-violet-500",
  },
  {
    icon: Shield,
    title: "Version Control",
    desc: "Track every change. Restore previous versions instantly. Never lose your work.",
    gradient: "from-rose-500 to-amber-500",
  },
];

const templates = [
  { name: "Executive", category: "Professional", color: "from-blue-600 to-indigo-600" },
  { name: "Creative", category: "Design", color: "from-purple-600 to-pink-600" },
  { name: "Minimal", category: "Clean", color: "from-emerald-600 to-teal-600" },
  { name: "Modern", category: "Tech", color: "from-orange-600 to-red-600" },
];

const testimonials = [
  {
    name: "Sarah Chen",
    role: "Software Engineer at Google",
    text: "BuildMe AI helped me land my dream job. The ATS scoring feature alone saved me hours of guesswork.",
    avatar: "SC",
  },
  {
    name: "Marcus Johnson",
    role: "Product Manager at Meta",
    text: "The AI rewriting feature transformed my generic resume into a compelling story. Highly recommended!",
    avatar: "MJ",
  },
  {
    name: "Emily Park",
    role: "UX Designer at Apple",
    text: "Beautiful templates and the portfolio generator is amazing. My online presence has never looked better.",
    avatar: "EP",
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-surface-950">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden">
        {/* Background effects */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-20 left-1/4 w-96 h-96 bg-primary-600/20 rounded-full blur-[128px]" />
          <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-accent-500/15 rounded-full blur-[128px]" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary-500/5 rounded-full blur-[200px]" />
        </div>

        <div className="max-w-6xl mx-auto text-center relative z-10">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={stagger}
          >
            <motion.div
              variants={fadeUp}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary-500/30 bg-primary-500/10 text-primary-300 text-sm font-medium mb-8"
            >
              <Sparkles className="w-4 h-4" />
              AI-Powered Resume Builder
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="text-5xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-[1.1] mb-6"
            >
              Build resumes that
              <br />
              <span className="gradient-text">get you hired</span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="text-lg sm:text-xl text-surface-200/60 max-w-2xl mx-auto mb-10 leading-relaxed"
            >
              Create ATS-optimized resumes and stunning portfolios in minutes.
              Our AI analyzes, rewrites, and enhances your content for maximum impact.
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Link
                href="/auth/signup"
                className="btn-primary text-base px-8 py-3.5 animate-pulse-glow"
              >
                <Sparkles className="w-5 h-5" />
                Start Building — Free
              </Link>
              <Link
                href="#features"
                className="btn-secondary text-base px-8 py-3.5"
              >
                See How It Works
                <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>

            {/* Stats */}
            <motion.div
              variants={fadeUp}
              className="flex items-center justify-center gap-8 sm:gap-16 mt-16 pt-8 border-t border-white/[0.06]"
            >
              {[
                { value: "50K+", label: "Resumes Created" },
                { value: "92%", label: "ATS Pass Rate" },
                { value: "4.9★", label: "User Rating" },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-2xl sm:text-3xl font-bold gradient-text">
                    {stat.value}
                  </div>
                  <div className="text-xs sm:text-sm text-surface-200/50 mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="text-center mb-16"
          >
            <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 text-xs font-medium text-surface-200/60 mb-4">
              <Zap className="w-3 h-3" />
              POWERFUL FEATURES
            </motion.div>
            <motion.h2 variants={fadeUp} className="section-heading mb-4">
              Everything you need to
              <br />
              <span className="gradient-text">stand out</span>
            </motion.h2>
            <motion.p variants={fadeUp} className="text-surface-200/60 max-w-xl mx-auto">
              From AI writing assistance to ATS optimization, we&apos;ve got every tool you need.
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {features.map((feature) => (
              <motion.div
                key={feature.title}
                variants={fadeUp}
                className="glass-card p-6"
              >
                <div
                  className={`w-11 h-11 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-4`}
                >
                  <feature.icon className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-sm text-surface-200/60 leading-relaxed">
                  {feature.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Templates */}
      <section id="templates" className="py-24 px-6 relative">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-0 w-96 h-96 bg-primary-600/10 rounded-full blur-[128px]" />
        </div>
        <div className="max-w-6xl mx-auto relative z-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="text-center mb-16"
          >
            <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 text-xs font-medium text-surface-200/60 mb-4">
              <FileText className="w-3 h-3" />
              TEMPLATES
            </motion.div>
            <motion.h2 variants={fadeUp} className="section-heading mb-4">
              Professional <span className="gradient-text">templates</span>
            </motion.h2>
            <motion.p variants={fadeUp} className="text-surface-200/60 max-w-xl mx-auto">
              Choose from beautifully crafted templates designed by experts.
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5"
          >
            {templates.map((tpl) => (
              <motion.div
                key={tpl.name}
                variants={fadeUp}
                whileHover={{ scale: 1.03 }}
                className="glass-card overflow-hidden group cursor-pointer"
              >
                <div className={`h-48 bg-gradient-to-br ${tpl.color} relative`}>
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/50">
                    <span className="btn-primary text-sm">Use Template</span>
                  </div>
                  {/* Mock resume lines */}
                  <div className="p-6 space-y-3">
                    <div className="w-24 h-3 bg-white/30 rounded" />
                    <div className="w-full h-2 bg-white/20 rounded" />
                    <div className="w-3/4 h-2 bg-white/20 rounded" />
                    <div className="mt-4 w-16 h-2 bg-white/30 rounded" />
                    <div className="w-full h-1.5 bg-white/15 rounded" />
                    <div className="w-5/6 h-1.5 bg-white/15 rounded" />
                    <div className="w-full h-1.5 bg-white/15 rounded" />
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold">{tpl.name}</h3>
                  <p className="text-xs text-surface-200/50">{tpl.category}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="text-center mb-16"
          >
            <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 text-xs font-medium text-surface-200/60 mb-4">
              <CreditCard className="w-3 h-3" />
              PRICING
            </motion.div>
            <motion.h2 variants={fadeUp} className="section-heading mb-4">
              Simple, transparent <span className="gradient-text">pricing</span>
            </motion.h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto"
          >
            {/* Free Plan */}
            <motion.div variants={fadeUp} className="glass-card p-8">
              <h3 className="text-xl font-bold mb-2">Free</h3>
              <p className="text-surface-200/60 text-sm mb-6">
                Get started with the basics
              </p>
              <div className="mb-8">
                <span className="text-4xl font-black">$0</span>
                <span className="text-surface-200/50 text-sm">/month</span>
              </div>
              <ul className="space-y-3 mb-8">
                {[
                  "3 downloads/month",
                  "2 basic templates",
                  "Basic ATS scoring",
                  "Manual editing",
                ].map((f) => (
                  <li key={f} className="flex items-center gap-3 text-sm text-surface-200/70">
                    <Check className="w-4 h-4 text-surface-200/40 shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <Link href="/auth/signup" className="btn-secondary w-full justify-center">
                Get Started
              </Link>
            </motion.div>

            {/* Pro Plan */}
            <motion.div
              variants={fadeUp}
              className="glass-card p-8 relative border-primary-500/30 bg-primary-500/5"
            >
              <div className="absolute -top-3 right-6 px-3 py-1 rounded-full bg-gradient-to-r from-primary-500 to-accent-500 text-xs font-bold">
                POPULAR
              </div>
              <h3 className="text-xl font-bold mb-2">Pro</h3>
              <p className="text-surface-200/60 text-sm mb-6">
                Everything you need to succeed
              </p>
              <div className="mb-8">
                <span className="text-4xl font-black gradient-text">$12</span>
                <span className="text-surface-200/50 text-sm">/month</span>
              </div>
              <ul className="space-y-3 mb-8">
                {[
                  "Unlimited downloads",
                  "All premium templates",
                  "AI resume optimization",
                  "ATS keyword engine",
                  "Portfolio hosting",
                  "Priority support",
                  "Job targeting",
                  "Version history",
                ].map((f) => (
                  <li key={f} className="flex items-center gap-3 text-sm text-surface-200/70">
                    <Check className="w-4 h-4 text-primary-400 shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <Link href="/auth/signup" className="btn-primary w-full justify-center">
                <Sparkles className="w-4 h-4" />
                Upgrade to Pro
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-24 px-6 relative">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent-500/10 rounded-full blur-[128px]" />
        </div>
        <div className="max-w-6xl mx-auto relative z-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="text-center mb-16"
          >
            <motion.h2 variants={fadeUp} className="section-heading mb-4">
              Loved by <span className="gradient-text">thousands</span>
            </motion.h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="grid md:grid-cols-3 gap-5"
          >
            {testimonials.map((t) => (
              <motion.div
                key={t.name}
                variants={fadeUp}
                className="glass-card p-6"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-sm text-surface-200/70 leading-relaxed mb-6">
                  &quot;{t.text}&quot;
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-xs font-bold">
                    {t.avatar}
                  </div>
                  <div>
                    <div className="text-sm font-semibold">{t.name}</div>
                    <div className="text-xs text-surface-200/50">{t.role}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="max-w-4xl mx-auto text-center glass-card p-12 sm:p-16 relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-primary-600/20 to-accent-500/10 pointer-events-none" />
          <div className="relative z-10">
            <h2 className="text-3xl sm:text-4xl font-black mb-4">
              Ready to build your <span className="gradient-text">dream resume</span>?
            </h2>
            <p className="text-surface-200/60 mb-8 max-w-lg mx-auto">
              Join thousands of professionals who&apos;ve used BuildMe AI to land their perfect role.
            </p>
            <Link href="/auth/signup" className="btn-primary text-base px-8 py-3.5 inline-flex">
              <Sparkles className="w-5 h-5" />
              Get Started — It&apos;s Free
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/[0.06] py-12 px-6">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center">
              <Sparkles className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="font-bold text-sm">BuildMe AI</span>
          </div>
          <p className="text-xs text-surface-200/40">
            © {new Date().getFullYear()} BuildMe AI. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

function CreditCard({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="14" x="2" y="5" rx="2" />
      <line x1="2" x2="22" y1="10" y2="10" />
    </svg>
  );
}
