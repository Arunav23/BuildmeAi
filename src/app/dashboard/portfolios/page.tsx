"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Globe, Plus, ExternalLink, Trash2, Eye, Edit } from "lucide-react";
import Link from "next/link";
import DashboardHeader from "@/components/DashboardHeader";
import toast from "react-hot-toast";
import { formatDate } from "@/utils/helpers";

interface Portfolio {
  id: string;
  title: string;
  slug: string;
  theme: string;
  isPublished: boolean;
  updatedAt: string;
}

const fadeUp = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } };

export default function PortfoliosPage() {
  const [portfolios, setPortfolios] = useState<Portfolio[]>([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);

  useEffect(() => {
    fetchPortfolios();
  }, []);

  const fetchPortfolios = async () => {
    try {
      const res = await fetch("/api/portfolios");
      const data = await res.json();
      setPortfolios(data.portfolios || []);
    } catch {
      toast.error("Failed to load portfolios");
    } finally {
      setLoading(false);
    }
  };

  const createPortfolio = async () => {
    setCreating(true);
    try {
      const res = await fetch("/api/portfolios", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: "My Portfolio" }),
      });
      const data = await res.json();
      if (res.ok) {
        toast.success("Portfolio created!");
        setPortfolios((prev) => [data.portfolio, ...prev]);
      } else {
        toast.error(data.error || "Failed to create");
      }
    } catch {
      toast.error("Failed to create portfolio");
    } finally {
      setCreating(false);
    }
  };

  const deletePortfolio = async (id: string) => {
    if (!confirm("Delete this portfolio?")) return;
    try {
      await fetch(`/api/portfolios/${id}`, { method: "DELETE" });
      setPortfolios((prev) => prev.filter((p) => p.id !== id));
      toast.success("Portfolio deleted");
    } catch {
      toast.error("Failed to delete");
    }
  };

  return (
    <>
      <DashboardHeader
        title="My Portfolios"
        subtitle="Create and manage your online portfolios"
        action={{ label: "New Portfolio", onClick: createPortfolio }}
      />

      {loading ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2].map((i) => (
            <div key={i} className="glass-card p-5 animate-pulse">
              <div className="h-32 bg-white/5 rounded mb-4" />
              <div className="h-4 bg-white/5 rounded w-3/4" />
            </div>
          ))}
        </div>
      ) : portfolios.length === 0 ? (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-12 text-center">
          <Globe className="w-16 h-16 text-surface-200/15 mx-auto mb-4" />
          <h3 className="text-xl font-semibold mb-2">No portfolios yet</h3>
          <p className="text-sm text-surface-200/50 mb-6">Create your online portfolio with a unique URL and custom theme.</p>
          <button onClick={createPortfolio} disabled={creating} className="btn-primary inline-flex">
            <Plus className="w-4 h-4" /> {creating ? "Creating..." : "Create Portfolio"}
          </button>
        </motion.div>
      ) : (
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{ visible: { transition: { staggerChildren: 0.06 } } }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {portfolios.map((portfolio) => (
            <motion.div key={portfolio.id} variants={fadeUp} className="glass-card overflow-hidden">
              <div className="h-32 bg-gradient-to-br from-emerald-600/20 to-teal-500/10 relative flex items-center justify-center">
                <Globe className="w-12 h-12 text-white/10" />
                <span className={`absolute top-3 right-3 px-2 py-0.5 rounded text-xs font-medium ${portfolio.isPublished ? "bg-green-500/20 text-green-400" : "bg-yellow-500/20 text-yellow-400"}`}>
                  {portfolio.isPublished ? "Published" : "Draft"}
                </span>
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-sm mb-0.5">{portfolio.title}</h3>
                <p className="text-xs text-surface-200/40 mb-3 flex items-center gap-1">
                  <ExternalLink className="w-3 h-3" />
                  /p/{portfolio.slug}
                </p>
                <div className="flex items-center gap-2">
                  <Link href={`/dashboard/portfolios/${portfolio.id}`} className="btn-primary text-xs py-1.5 px-3">
                    <Edit className="w-3 h-3" /> Edit
                  </Link>
                  <a href={`/p/${portfolio.slug}`} target="_blank" className="btn-secondary text-xs py-1.5 px-3">
                    <Eye className="w-3 h-3" /> View
                  </a>
                  <button onClick={() => deletePortfolio(portfolio.id)} className="p-1.5 rounded-lg hover:bg-red-500/10 text-red-400">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      )}
    </>
  );
}
