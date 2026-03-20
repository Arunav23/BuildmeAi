"use client";

import Navbar from "@/components/Navbar";
import { motion } from "framer-motion";
import { Check, Sparkles, Crown } from "lucide-react";
import Link from "next/link";

const fadeUp = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } };

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-surface-950">
      <Navbar />

      <section className="pt-32 pb-24 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
            className="text-center mb-16"
          >
            <motion.h1 variants={fadeUp} className="text-4xl sm:text-5xl font-black mb-4">
              Simple, transparent <span className="gradient-text">pricing</span>
            </motion.h1>
            <motion.p variants={fadeUp} className="text-surface-200/60 max-w-lg mx-auto">
              Choose the plan that fits your needs. Upgrade anytime.
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            animate="visible"
            variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
            className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto"
          >
            {/* Free */}
            <motion.div variants={fadeUp} className="glass-card p-8">
              <h3 className="text-2xl font-bold mb-2">Free</h3>
              <p className="text-surface-200/60 text-sm mb-6">Get started with the basics</p>
              <div className="mb-8">
                <span className="text-5xl font-black">$0</span>
                <span className="text-surface-200/50 text-sm">/month</span>
              </div>
              <ul className="space-y-3 mb-8">
                {["3 downloads/month", "2 basic templates", "Basic ATS scoring", "Manual editing"].map((f) => (
                  <li key={f} className="flex items-center gap-3 text-sm text-surface-200/70">
                    <Check className="w-4 h-4 text-surface-200/40 shrink-0" /> {f}
                  </li>
                ))}
              </ul>
              <Link href="/auth/signup" className="btn-secondary w-full justify-center">Get Started</Link>
            </motion.div>

            {/* Pro */}
            <motion.div variants={fadeUp} className="glass-card p-8 relative border-primary-500/30 bg-primary-500/5">
              <div className="absolute -top-3 right-6 px-3 py-1 rounded-full bg-gradient-to-r from-primary-500 to-accent-500 text-xs font-bold flex items-center gap-1">
                <Crown className="w-3 h-3" /> BEST VALUE
              </div>
              <h3 className="text-2xl font-bold mb-2">Pro</h3>
              <p className="text-surface-200/60 text-sm mb-6">Everything you need to succeed</p>
              <div className="mb-8">
                <span className="text-5xl font-black gradient-text">$12</span>
                <span className="text-surface-200/50 text-sm">/month</span>
              </div>
              <ul className="space-y-3 mb-8">
                {["Unlimited downloads", "All premium templates", "AI resume optimization", "ATS keyword engine", "Portfolio hosting", "Priority support", "Job targeting engine", "Version history"].map((f) => (
                  <li key={f} className="flex items-center gap-3 text-sm text-surface-200/70">
                    <Check className="w-4 h-4 text-primary-400 shrink-0" /> {f}
                  </li>
                ))}
              </ul>
              <Link href="/auth/signup" className="btn-primary w-full justify-center">
                <Sparkles className="w-4 h-4" /> Upgrade to Pro
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
