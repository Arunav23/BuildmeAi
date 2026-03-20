"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Bell, Plus, Clock, Trash2 } from "lucide-react";
import Link from "next/link";
import { useNotificationStore } from "@/store/notificationStore";

interface DashboardHeaderProps {
  title: string;
  subtitle?: string;
  action?: {
    label: string;
    href?: string;
    onClick?: () => void;
  };
}

export default function DashboardHeader({ title, subtitle, action }: DashboardHeaderProps) {
  const [notifOpen, setNotifOpen] = useState(false);
  const notifRef = useRef<HTMLDivElement>(null);
  const { notifications, markAllRead, markRead, clearAll } = useNotificationStore();
  const unreadCount = useNotificationStore((s) => s.unreadCount());

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setNotifOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8"
    >
      <div>
        <h1 className="text-2xl font-bold tracking-tight">{title}</h1>
        {subtitle && (
          <p className="text-surface-200/60 text-sm mt-1">{subtitle}</p>
        )}
      </div>

      <div className="flex items-center gap-3">
        <div className="relative hidden sm:block">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-surface-200/40 pointer-events-none z-10" />
          <input
            type="text"
            placeholder="Search..."
            className="input-field input-icon-left w-48 text-sm"
          />
        </div>

        {/* Notification Bell */}
        <div className="relative" ref={notifRef}>
          <button
            onClick={() => setNotifOpen(!notifOpen)}
            className="p-2.5 rounded-xl hover:bg-white/[0.06] transition-colors relative"
          >
            <Bell className="w-5 h-5 text-surface-200/60" />
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 bg-primary-500 rounded-full text-[10px] font-bold text-white flex items-center justify-center animate-pulse">
                {unreadCount > 9 ? "9+" : unreadCount}
              </span>
            )}
          </button>

          <AnimatePresence>
            {notifOpen && (
              <motion.div
                initial={{ opacity: 0, y: 8, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.95 }}
                transition={{ duration: 0.15 }}
                className="absolute right-0 top-12 w-80 glass-card p-0 z-50 overflow-hidden shadow-2xl"
              >
                <div className="flex items-center justify-between p-4 border-b border-white/[0.06]">
                  <h3 className="text-sm font-semibold">Notifications</h3>
                  <div className="flex items-center gap-2">
                    {notifications.length > 0 && (
                      <>
                        <button onClick={markAllRead} className="text-xs text-primary-400 hover:text-primary-300 font-medium">
                          Mark all read
                        </button>
                        <button onClick={clearAll} className="text-xs text-surface-200/30 hover:text-red-400 transition-colors">
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </>
                    )}
                  </div>
                </div>
                <div className="max-h-72 overflow-y-auto">
                  {notifications.length === 0 ? (
                    <div className="p-8 text-center">
                      <Bell className="w-8 h-8 mx-auto text-surface-200/15 mb-2" />
                      <p className="text-surface-200/40 text-sm font-medium">No notifications yet</p>
                      <p className="text-surface-200/25 text-xs mt-1">Actions like save, create, and delete will appear here</p>
                    </div>
                  ) : (
                    notifications.map((n) => (
                      <div
                        key={n.id}
                        onClick={() => markRead(n.id)}
                        className={`flex items-start gap-3 px-4 py-3 hover:bg-white/[0.03] transition-colors border-b border-white/[0.03] last:border-0 cursor-pointer ${
                          !n.read ? "bg-primary-500/5" : ""
                        }`}
                      >
                        <span className="text-lg mt-0.5">{n.icon}</span>
                        <div className="flex-1 min-w-0">
                          <p className={`text-sm font-medium ${!n.read ? "text-white" : "text-surface-200/70"}`}>{n.title}</p>
                          <p className="text-xs text-surface-200/40 truncate">{n.desc}</p>
                          <p className="text-[10px] text-surface-200/30 mt-1 flex items-center gap-1">
                            <Clock className="w-3 h-3" /> {n.time}
                          </p>
                        </div>
                        {!n.read && (
                          <span className="w-2 h-2 bg-primary-500 rounded-full mt-2 flex-shrink-0" />
                        )}
                      </div>
                    ))
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {action && (
          action.href ? (
            <Link href={action.href} className="btn-primary">
              <Plus className="w-4 h-4" />
              {action.label}
            </Link>
          ) : (
            <button onClick={action.onClick} className="btn-primary">
              <Plus className="w-4 h-4" />
              {action.label}
            </button>
          )
        )}
      </div>
    </motion.div>
  );
}
