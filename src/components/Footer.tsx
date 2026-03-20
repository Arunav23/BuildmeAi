"use client";

import { Heart, Code2 } from "lucide-react";

export default function Footer() {
  return (
    <footer className="w-full border-t border-white/[0.04] bg-surface-950/50 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-center gap-1.5">
        <span className="text-xs text-surface-200/30 flex items-center gap-1.5">
          <Code2 className="w-3 h-3" />
          Developed with
          <Heart className="w-3 h-3 text-red-400/50" />
          by
          <span className="text-surface-200/50 font-medium">Arunav Mehta</span>
        </span>
      </div>
    </footer>
  );
}
