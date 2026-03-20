"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CreditCard, Check, Sparkles, Crown, ExternalLink } from "lucide-react";
import DashboardHeader from "@/components/DashboardHeader";
import toast from "react-hot-toast";

const fadeUp = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } };

export default function BillingPage() {
  const [loading, setLoading] = useState(false);
  const currentPlan: string = "FREE"; // This would come from the session

  const handleUpgrade = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/stripe/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ priceId: process.env.NEXT_PUBLIC_STRIPE_PRO_PRICE_ID }),
      });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        toast.error("Failed to start checkout");
      }
    } catch {
      toast.error("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <DashboardHeader title="Billing" subtitle="Manage your subscription and billing" />

      <motion.div initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.08 } } }} className="space-y-8">
        {/* Current Plan */}
        <motion.div variants={fadeUp} className="glass-card p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-semibold mb-1">Current Plan</h3>
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-full text-sm font-semibold bg-surface-200/10 text-surface-200/70">
                  {currentPlan === "FREE" ? "Free Plan" : "Pro Plan"}
                </span>
                {currentPlan === "PRO" && <Crown className="w-4 h-4 text-amber-400" />}
              </div>
            </div>
            {currentPlan === "FREE" && (
              <button onClick={handleUpgrade} disabled={loading} className="btn-primary">
                <Sparkles className="w-4 h-4" />
                {loading ? "Processing..." : "Upgrade to Pro"}
              </button>
            )}
          </div>
        </motion.div>

        {/* Plans Comparison */}
        <motion.div variants={fadeUp} className="grid md:grid-cols-2 gap-6">
          {/* Free */}
          <div className={`glass-card p-8 ${currentPlan === "FREE" ? "border-primary-500/30" : ""}`}>
            {currentPlan === "FREE" && <div className="text-xs text-primary-400 font-medium mb-3">CURRENT PLAN</div>}
            <h3 className="text-xl font-bold mb-1">Free</h3>
            <div className="mb-6"><span className="text-3xl font-black">$0</span><span className="text-surface-200/50">/mo</span></div>
            <ul className="space-y-3">
              {["3 downloads/month", "2 basic templates", "Basic ATS scoring", "Manual editing"].map((f) => (
                <li key={f} className="flex items-center gap-2 text-sm text-surface-200/60">
                  <Check className="w-4 h-4 text-surface-200/30 shrink-0" /> {f}
                </li>
              ))}
            </ul>
          </div>

          {/* Pro */}
          <div className={`glass-card p-8 ${currentPlan === "PRO" ? "border-primary-500/30 bg-primary-500/5" : "border-amber-500/20"}`}>
            {currentPlan === "PRO" && <div className="text-xs text-primary-400 font-medium mb-3">CURRENT PLAN</div>}
            <h3 className="text-xl font-bold mb-1 flex items-center gap-2">Pro <Crown className="w-5 h-5 text-amber-400" /></h3>
            <div className="mb-6"><span className="text-3xl font-black gradient-text">$12</span><span className="text-surface-200/50">/mo</span></div>
            <ul className="space-y-3">
              {["Unlimited downloads", "All premium templates", "AI resume optimization", "ATS keyword engine", "Portfolio hosting", "Priority support", "Job targeting", "Version history"].map((f) => (
                <li key={f} className="flex items-center gap-2 text-sm text-surface-200/60">
                  <Check className="w-4 h-4 text-primary-400 shrink-0" /> {f}
                </li>
              ))}
            </ul>
            {currentPlan === "FREE" && (
              <button onClick={handleUpgrade} disabled={loading} className="btn-primary w-full justify-center mt-6">
                <Sparkles className="w-4 h-4" /> {loading ? "Processing..." : "Upgrade Now"}
              </button>
            )}
          </div>
        </motion.div>
      </motion.div>
    </>
  );
}
