"use client";

import { motion } from "framer-motion";
import {
  FileText,
  Globe,
  Download,
  TrendingUp,
  Plus,
  ArrowUpRight,
  Clock,
  Sparkles,
} from "lucide-react";
import Link from "next/link";
import DashboardHeader from "@/components/DashboardHeader";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.08 } },
};

const stats = [
  {
    label: "Total Resumes",
    value: "0",
    change: "+0",
    icon: FileText,
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    label: "Portfolios",
    value: "0",
    change: "+0",
    icon: Globe,
    gradient: "from-purple-500 to-pink-500",
  },
  {
    label: "Downloads",
    value: "0",
    change: "+0",
    icon: Download,
    gradient: "from-emerald-500 to-teal-500",
  },
  {
    label: "Avg. ATS Score",
    value: "—",
    change: "",
    icon: TrendingUp,
    gradient: "from-orange-500 to-red-500",
  },
];

const quickActions = [
  {
    title: "Create Resume",
    desc: "Start from scratch or use a template",
    href: "/dashboard/resumes/new",
    icon: FileText,
    gradient: "from-primary-500 to-primary-600",
  },
  {
    title: "Build Portfolio",
    desc: "Create your online presence",
    href: "/dashboard/portfolios/new",
    icon: Globe,
    gradient: "from-accent-500 to-accent-600",
  },
  {
    title: "AI Optimizer",
    desc: "Enhance your resume with AI",
    href: "/dashboard/ai-tools",
    icon: Sparkles,
    gradient: "from-violet-500 to-purple-600",
  },
];

export default function DashboardPage() {
  return (
    <>
      <DashboardHeader
        title="Dashboard"
        subtitle="Welcome back! Here's your career overview."
        action={{ label: "New Resume", href: "/dashboard/resumes/new" }}
      />

      <motion.div
        initial="hidden"
        animate="visible"
        variants={stagger}
        className="space-y-8"
      >
        {/* Stats Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat) => (
            <motion.div
              key={stat.label}
              variants={fadeUp}
              className="glass-card p-5"
            >
              <div className="flex items-center justify-between mb-3">
                <div
                  className={`w-10 h-10 rounded-xl bg-gradient-to-br ${stat.gradient} flex items-center justify-center`}
                >
                  <stat.icon className="w-5 h-5 text-white" />
                </div>
                {stat.change && (
                  <span className="text-xs text-emerald-400 font-medium flex items-center gap-0.5">
                    <ArrowUpRight className="w-3 h-3" />
                    {stat.change}
                  </span>
                )}
              </div>
              <div className="text-2xl font-bold">{stat.value}</div>
              <div className="text-xs text-surface-200/50 mt-0.5">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Quick Actions */}
        <motion.div variants={fadeUp}>
          <h2 className="text-lg font-semibold mb-4">Quick Actions</h2>
          <div className="grid sm:grid-cols-3 gap-4">
            {quickActions.map((action) => (
              <Link key={action.title} href={action.href}>
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="glass-card p-5 cursor-pointer group"
                >
                  <div
                    className={`w-11 h-11 rounded-xl bg-gradient-to-br ${action.gradient} flex items-center justify-center mb-3 group-hover:shadow-lg transition-shadow`}
                  >
                    <action.icon className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="font-semibold mb-1 flex items-center gap-2">
                    {action.title}
                    <ArrowUpRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </h3>
                  <p className="text-xs text-surface-200/50">{action.desc}</p>
                </motion.div>
              </Link>
            ))}
          </div>
        </motion.div>

        {/* Recent Activity */}
        <motion.div variants={fadeUp}>
          <h2 className="text-lg font-semibold mb-4">Recent Activity</h2>
          <div className="glass-card p-8 text-center">
            <Clock className="w-12 h-12 text-surface-200/20 mx-auto mb-3" />
            <h3 className="font-medium text-surface-200/60 mb-1">
              No activity yet
            </h3>
            <p className="text-sm text-surface-200/40 mb-4">
              Create your first resume to get started
            </p>
            <Link href="/dashboard/resumes/new" className="btn-primary inline-flex">
              <Plus className="w-4 h-4" />
              Create Resume
            </Link>
          </div>
        </motion.div>
      </motion.div>
    </>
  );
}
