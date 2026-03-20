import { create } from "zustand";

export interface Notification {
  id: string;
  title: string;
  desc: string;
  icon: string;
  time: string;
  read: boolean;
}

interface NotificationStore {
  notifications: Notification[];
  addNotification: (title: string, desc: string, icon?: string) => void;
  markAllRead: () => void;
  markRead: (id: string) => void;
  clearAll: () => void;
  unreadCount: () => number;
}

function timeAgo(): string {
  return "Just now";
}

export const useNotificationStore = create<NotificationStore>((set, get) => ({
  notifications: [],

  addNotification: (title: string, desc: string, icon = "✅") => {
    const notif: Notification = {
      id: crypto.randomUUID(),
      title,
      desc,
      icon,
      time: timeAgo(),
      read: false,
    };
    set((state) => ({
      notifications: [notif, ...state.notifications].slice(0, 20),
    }));
  },

  markAllRead: () => {
    set((state) => ({
      notifications: state.notifications.map((n) => ({ ...n, read: true })),
    }));
  },

  markRead: (id: string) => {
    set((state) => ({
      notifications: state.notifications.map((n) =>
        n.id === id ? { ...n, read: true } : n
      ),
    }));
  },

  clearAll: () => set({ notifications: [] }),

  unreadCount: () => get().notifications.filter((n) => !n.read).length,
}));
