"use client";

import * as React from "react";
import { Bell, CalendarClock, CreditCard, PauseCircle, Users } from "lucide-react";
import { useRouter } from "next/navigation";

type NotificationTone = "warning" | "danger" | "info" | "neutral";

export type AdminNotification = {
  id: string;
  href: string;
  meta: string;
  read: boolean;
  time: string;
  title: string;
  tone: NotificationTone;
  type: "member" | "billing" | "hold" | "class";
};

type Props = {
  notifications: AdminNotification[];
  onClose: () => void;
  onMarkAllRead: () => void;
  onOpenNotification: (id: string) => void;
};

const TYPE_ICON: Record<AdminNotification["type"], React.ReactNode> = {
  member: <Users size={13} strokeWidth={1.75} />,
  billing: <CreditCard size={13} strokeWidth={1.75} />,
  hold: <PauseCircle size={13} strokeWidth={1.75} />,
  class: <CalendarClock size={13} strokeWidth={1.75} />,
};

export function NotificationsDropdown({
  notifications,
  onClose,
  onMarkAllRead,
  onOpenNotification,
}: Props) {
  const router = useRouter();
  const unreadCount = notifications.filter((notification) => !notification.read).length;

  function handleOpen(notification: AdminNotification) {
    onOpenNotification(notification.id);
    onClose();
    router.push(notification.href);
  }

  return (
    <div
      className="rssc-notifications-dropdown"
      role="dialog"
      aria-modal="false"
      aria-label="Notifications"
    >
      <div className="rssc-notifications-header">
        <div className="rssc-notifications-heading">
          <span className="rssc-notifications-title">Notifications</span>
          <span className="rssc-notifications-count">{unreadCount} unread</span>
        </div>
        <button
          type="button"
          className="rssc-notifications-mark-read"
          onClick={onMarkAllRead}
          disabled={unreadCount === 0}
        >
          Mark all read
        </button>
      </div>

      {notifications.length > 0 ? (
        <div className="rssc-notifications-list">
          {notifications.map((notification) => (
            <button
              key={notification.id}
              type="button"
              className="rssc-notifications-item"
              data-read={notification.read || undefined}
              onClick={() => handleOpen(notification)}
            >
              <div className={`rssc-notifications-item-icon rssc-notifications-item-icon--${notification.tone}`}>
                {TYPE_ICON[notification.type]}
              </div>
              <div className="rssc-notifications-item-copy">
                <div className="rssc-notifications-item-topline">
                  <span className="rssc-notifications-item-title">{notification.title}</span>
                  <span className="rssc-notifications-item-time">{notification.time}</span>
                </div>
                <span className="rssc-notifications-item-meta">{notification.meta}</span>
              </div>
              {!notification.read && <span className="rssc-notifications-item-unread" aria-hidden="true" />}
            </button>
          ))}
        </div>
      ) : (
        <div className="rssc-notifications-empty">
          <Bell size={16} strokeWidth={1.75} />
          <span>No notifications right now.</span>
        </div>
      )}
    </div>
  );
}
