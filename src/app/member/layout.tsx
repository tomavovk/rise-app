"use client";

import * as React from "react";
import { Dumbbell, Medal, Trophy, User } from "lucide-react";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { MEMBER_PROFILE } from "./data";
import "./member.css";

const NAV_ITEMS = [
  { href: "/member",             label: "Today",      icon: Dumbbell },
  { href: "/member/scores",      label: "Scores",     icon: Medal    },
  { href: "/member/leaderboard", label: "Leaders",    icon: Trophy   },
  { href: "/member/profile",     label: "Profile",    icon: User     },
] as const;

export default function MemberLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  function isActive(href: string) {
    return href === "/member" ? pathname === "/member" : pathname.startsWith(href);
  }

  return (
    <div className="rssc-m-root">
      <div className="rssc-m-shell">

        {/* Top bar */}
        <header className="rssc-m-topbar">
          <span className="rssc-m-wordmark">
            <span className="rssc-m-wordmark-icon" aria-hidden="true">
              <Dumbbell size={14} strokeWidth={2} />
            </span>
            Rise Stronger
          </span>
          <Link href="/member/profile" className="rssc-m-topbar-avatar" aria-label="Profile">
            {MEMBER_PROFILE.initials}
          </Link>
        </header>

        {/* Page content */}
        <main className="rssc-m-content">
          {children}
        </main>

        {/* Bottom nav */}
        <nav className="rssc-m-bottomnav" aria-label="Main navigation">
          {NAV_ITEMS.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className={`rssc-m-nav-item${isActive(href) ? " rssc-m-nav-item--active" : ""}`}
              aria-current={isActive(href) ? "page" : undefined}
            >
              <Icon size={20} strokeWidth={isActive(href) ? 2.25 : 1.75} />
              <span className="rssc-m-nav-label">{label}</span>
            </Link>
          ))}
        </nav>

      </div>
    </div>
  );
}
