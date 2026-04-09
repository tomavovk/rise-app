"use client";

import * as React from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  BarChart2,
  Bell,
  Calendar,
  CreditCard,
  Dumbbell,
  LayoutDashboard,
  LogOut,
  Menu,
  Settings2,
  Users,
  X,
} from "lucide-react";

import { Input } from "@/design-system/components/Input";
import { NavItem } from "@/design-system/components/NavItem";
import { AppHeader, AppShell, AppSidebar } from "@/design-system/patterns/AppShell";

import { NotificationsDropdown, type AdminNotification } from "./NotificationsDropdown";
import { SearchDropdown } from "./SearchDropdown";

import "./admin.css";

const NAV_ITEMS = [
  { href: "/admin",             label: "Home",        icon: LayoutDashboard },
  { href: "/admin/members",     label: "Members",     icon: Users           },
  { href: "/admin/classes",     label: "Classes",     icon: Calendar        },
  { href: "/admin/billing",     label: "Billing",     icon: CreditCard      },
  { href: "/admin/programming", label: "Programming", icon: Dumbbell        },
  { href: "/admin/reports",     label: "Reports",     icon: BarChart2       },
] as const;

const SECTION_TITLES: { prefix: string; label: string }[] = [
  { prefix: "/admin/members",     label: "Members"     },
  { prefix: "/admin/classes",     label: "Classes"     },
  { prefix: "/admin/billing",     label: "Billing"     },
  { prefix: "/admin/programming", label: "Programming" },
  { prefix: "/admin/reports",     label: "Reports"     },
  { prefix: "/admin/settings",    label: "Settings"    },
  { prefix: "/admin/search",      label: "Search"      },
  { prefix: "/admin",             label: "Home"        }, // must be last — most general
];

const INITIAL_NOTIFICATIONS: AdminNotification[] = [
  {
    id: "attendance-risk",
    title: "Jordan Mitchell is trending at risk",
    meta: "Attendance is down to 62%. Follow up before the next class.",
    time: "8m ago",
    href: "/admin/members/1",
    type: "member",
    tone: "warning",
    read: false,
  },
  {
    id: "payment-failed",
    title: "Marcus Webb has a failed payment",
    meta: "Card declined on Apr 1. Review billing before the next retry.",
    time: "42m ago",
    href: "/admin/billing?view=action-queue&account=billing-marcus-webb",
    type: "billing",
    tone: "danger",
    read: false,
  },
  {
    id: "hold-follow-up",
    title: "Tom Bracken hold follow-up is coming up",
    meta: "Return date is May 5. Confirm whether the membership should resume.",
    time: "Today",
    href: "/admin/members/5",
    type: "hold",
    tone: "neutral",
    read: true,
  },
  {
    id: "class-capacity",
    title: "09:15 CrossFit is at capacity",
    meta: "Class is full at 12/12. Review waitlist or coach coverage.",
    time: "Today",
    href: "/admin/classes",
    type: "class",
    tone: "info",
    read: true,
  },
];

function getPageTitle(pathname: string): string {
  return SECTION_TITLES.find((s) => pathname.startsWith(s.prefix))?.label ?? "Admin";
}

function isNavActive(href: string, pathname: string): boolean {
  if (href === "/admin") return pathname === "/admin";
  return pathname.startsWith(href);
}

function SidebarContent({ pathname }: { pathname: string }) {
  return (
    <AppSidebar
      header={
        <div className="rssc-admin-wordmark">
          <span className="rssc-admin-wordmark__icon" aria-hidden="true">
            <Dumbbell size={16} strokeWidth={1.9} />
          </span>
          <span className="rssc-admin-wordmark__text">Rise Stronger</span>
        </div>
      }
      groups={[
        {
          items: NAV_ITEMS.map(({ href, label, icon: Icon }) => (
            <NavItem
              key={href}
              href={href}
              label={label}
              icon={<Icon size={16} strokeWidth={1.75} />}
              active={isNavActive(href, pathname)}
            />
          )),
        },
      ]}
      footer={
        <div className="rssc-admin-sidebar-footer">
          <NavItem
            href="/admin/settings"
            label="Settings"
            icon={<Settings2 size={16} strokeWidth={1.75} />}
            active={isNavActive("/admin/settings", pathname)}
          />
          <NavItem
            href="/login"
            label="Log out"
            icon={<LogOut size={16} strokeWidth={1.75} />}
          />
        </div>
      }
    />
  );
}

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname  = usePathname();
  const router    = useRouter();

  const [drawerOpen,      setDrawerOpen]      = React.useState(false);
  const [search,          setSearch]          = React.useState("");
  const [dropdownOpen,    setDropdownOpen]    = React.useState(false);
  const [notificationsOpen, setNotificationsOpen] = React.useState(false);
  const [accountOpen,     setAccountOpen]     = React.useState(false);
  const [notifications,   setNotifications]   = React.useState(INITIAL_NOTIFICATIONS);

  const searchContainerRef = React.useRef<HTMLDivElement>(null);
  const notificationsRef   = React.useRef<HTMLDivElement>(null);
  const accountRef         = React.useRef<HTMLDivElement>(null);

  const pageTitle = getPageTitle(pathname);

  // Close drawer on route change
  React.useEffect(() => {
    setDrawerOpen(false);
  }, [pathname]);

  // Close all dropdowns on route change
  React.useEffect(() => {
    setDropdownOpen(false);
    setNotificationsOpen(false);
    setAccountOpen(false);
    setSearch("");
  }, [pathname]);

  // Close dropdowns on outside click
  React.useEffect(() => {
    if (!dropdownOpen && !notificationsOpen && !accountOpen) return;
    function handleClick(e: MouseEvent) {
      const target = e.target as Node;
      if (!searchContainerRef.current?.contains(target)) setDropdownOpen(false);
      if (!notificationsRef.current?.contains(target))   setNotificationsOpen(false);
      if (!accountRef.current?.contains(target))         setAccountOpen(false);
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [dropdownOpen, notificationsOpen, accountOpen]);

  React.useEffect(() => {
    if (!notificationsOpen) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setNotificationsOpen(false);
      }
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [notificationsOpen]);

  function handleSearchKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Escape") {
      setDropdownOpen(false);
      (e.target as HTMLInputElement).blur();
      return;
    }
    if (e.key === "Enter") {
      const q = search.trim();
      if (!q) return;
      setDropdownOpen(false);
      router.push(`/admin/search?q=${encodeURIComponent(q)}`);
    }
  }

  function handleSearchChange(e: React.ChangeEvent<HTMLInputElement>) {
    setSearch(e.target.value);
    if (!dropdownOpen) setDropdownOpen(true);
  }

  function handleSearchFocus() {
    setDropdownOpen(true);
  }

  function handleNotificationToggle() {
    setNotificationsOpen((current) => !current);
    setDropdownOpen(false);
  }

  function handleMarkAllNotificationsRead() {
    setNotifications((prev) => prev.map((notification) => ({ ...notification, read: true })));
  }

  function handleOpenNotification(id: string) {
    setNotifications((prev) =>
      prev.map((notification) =>
        notification.id === id ? { ...notification, read: true } : notification
      )
    );
  }

  const showDropdown = dropdownOpen;
  const unreadNotificationsCount = notifications.filter((notification) => !notification.read).length;

  const header = (
    <AppHeader
      leading={
        <>
          <button
            className="rssc-admin-menu-btn"
            aria-label="Open navigation menu"
            onClick={() => setDrawerOpen(true)}
            type="button"
          >
            <Menu size={18} strokeWidth={1.75} />
          </button>
          <span className="rssc-admin-page-title">{pageTitle}</span>
        </>
      }
      trailing={
        <>
          <div
            ref={searchContainerRef}
            className={`rssc-admin-search${showDropdown ? " rssc-admin-search--open" : ""}`}
          >
            <Input
              variant="search"
              inputSize="sm"
              placeholder="Search members, classes, payments…"
              value={search}
              onChange={handleSearchChange}
              onFocus={handleSearchFocus}
              onKeyDown={handleSearchKeyDown}
              onClear={() => { setSearch(""); setDropdownOpen(false); }}
              fullWidth
              aria-expanded={showDropdown}
              aria-haspopup="listbox"
              aria-autocomplete="list"
              autoComplete="off"
            />
            {showDropdown && (
              <SearchDropdown
                query={search}
                onQueryChange={(q) => { setSearch(q); }}
                onClose={() => setDropdownOpen(false)}
              />
            )}
          </div>
          <div
            ref={notificationsRef}
            className={`rssc-admin-notifications${notificationsOpen ? " rssc-admin-notifications--open" : ""}`}
          >
            <button
              className="rssc-admin-icon-btn"
              aria-label="Notifications"
              aria-expanded={notificationsOpen}
              aria-haspopup="dialog"
              type="button"
              onClick={handleNotificationToggle}
            >
              <Bell size={18} strokeWidth={1.75} />
              {unreadNotificationsCount > 0 && <span className="rssc-admin-icon-btn-badge" aria-hidden="true" />}
            </button>
            {notificationsOpen && (
              <NotificationsDropdown
                notifications={notifications}
                onClose={() => setNotificationsOpen(false)}
                onMarkAllRead={handleMarkAllNotificationsRead}
                onOpenNotification={handleOpenNotification}
              />
            )}
          </div>
          <div ref={accountRef} className="rssc-admin-account-wrap">
            <button
              className="rssc-admin-avatar"
              aria-label="Admin account menu"
              aria-expanded={accountOpen}
              aria-haspopup="menu"
              type="button"
              onClick={() => { setAccountOpen((o) => !o); setNotificationsOpen(false); setDropdownOpen(false); }}
            >
              KM
            </button>
            {accountOpen && (
              <div className="rssc-admin-account-menu" role="menu">
                <div className="rssc-admin-account-menu-user">
                  <span className="rssc-admin-account-menu-name">Katie Martin</span>
                  <span className="rssc-admin-account-menu-role">General Manager</span>
                </div>
                <div className="rssc-admin-account-menu-divider" />
                <a
                  href="/admin/account"
                  className="rssc-admin-account-menu-item"
                  role="menuitem"
                  onClick={() => setAccountOpen(false)}
                >
                  Account settings
                </a>
                <div className="rssc-admin-account-menu-divider" />
                <a
                  href="/login"
                  className="rssc-admin-account-menu-item rssc-admin-account-menu-item--danger"
                  role="menuitem"
                >
                  Log out
                </a>
              </div>
            )}
          </div>
        </>
      }
    />
  );

  return (
    <>
      {drawerOpen && (
        <div
          className="rssc-admin-overlay"
          onClick={() => setDrawerOpen(false)}
          aria-hidden="true"
        />
      )}

      <div
        className={`rssc-admin-drawer${drawerOpen ? " rssc-admin-drawer--open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
      >
        <button
          className="rssc-admin-drawer-close"
          aria-label="Close navigation menu"
          onClick={() => setDrawerOpen(false)}
          type="button"
        >
          <X size={18} strokeWidth={1.75} />
        </button>
        <SidebarContent pathname={pathname} />
      </div>

      <AppShell sidebar={<SidebarContent pathname={pathname} />} header={header}>
        {children}
      </AppShell>
    </>
  );
}
