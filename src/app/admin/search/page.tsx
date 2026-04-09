"use client";

import * as React from "react";
import { useSearchParams } from "next/navigation";
import { Calendar, CreditCard, Users } from "lucide-react";

import { EmptyState } from "@/design-system/components/EmptyState";
import { PageHeader, PageLayout } from "@/design-system/patterns/PageLayout";

import { searchIndex, type SearchResult } from "./data";

import "./search.css";

// ─── Page ─────────────────────────────────────────────────────────────────────

function SearchResults() {
  const searchParams = useSearchParams();
  const query = searchParams.get("q") ?? "";
  const trimmed = query.trim();

  const results  = searchIndex(trimmed);
  const members  = results.filter((r) => r.type === "member");
  const classes  = results.filter((r) => r.type === "class");
  const payments = results.filter((r) => r.type === "payment");
  const total    = results.length;

  return (
    <PageLayout
      header={
        <PageHeader
          title={trimmed ? `Results for "${trimmed}"` : "Search"}
          description={
            trimmed
              ? `${total} result${total !== 1 ? "s" : ""} found`
              : "Enter a search term in the bar above"
          }
        />
      }
    >
      <div className="rssc-search-page">
        {trimmed && total === 0 ? (
          <EmptyState
            title="No results found"
            description={`Nothing matched "${trimmed}". Try a different term.`}
          />
        ) : trimmed ? (
          <>
            {members.length > 0 && (
              <SearchSection
                label="Members"
                icon={<Users size={14} strokeWidth={1.75} />}
                items={members}
                query={trimmed}
              />
            )}
            {classes.length > 0 && (
              <SearchSection
                label="Classes"
                icon={<Calendar size={14} strokeWidth={1.75} />}
                items={classes}
                query={trimmed}
              />
            )}
            {payments.length > 0 && (
              <SearchSection
                label="Payments"
                icon={<CreditCard size={14} strokeWidth={1.75} />}
                items={payments}
                query={trimmed}
              />
            )}
          </>
        ) : null}
      </div>
    </PageLayout>
  );
}

export default function SearchPage() {
  return (
    <React.Suspense fallback={null}>
      <SearchResults />
    </React.Suspense>
  );
}

// ─── Section ──────────────────────────────────────────────────────────────────

function SearchSection({
  label,
  icon,
  items,
  query,
}: {
  label: string;
  icon: React.ReactNode;
  items: SearchResult[];
  query: string;
}) {
  return (
    <div className="rssc-search-page-section">
      <div className="rssc-search-page-section-head">
        <span className="rssc-search-page-section-icon">{icon}</span>
        <span className="rssc-search-page-section-label">{label}</span>
        <span className="rssc-search-page-section-count">{items.length}</span>
      </div>
      <div className="rssc-search-page-list">
        {items.map((item) => (
          <a key={item.id} href={item.href} className="rssc-search-page-row">
            <span className="rssc-search-page-row-title">
              <Highlight text={item.title} query={query} />
            </span>
            {item.meta && (
              <span className="rssc-search-page-row-meta">{item.meta}</span>
            )}
          </a>
        ))}
      </div>
    </div>
  );
}

// ─── Highlight ────────────────────────────────────────────────────────────────

function Highlight({ text, query }: { text: string; query: string }) {
  const idx = text.toLowerCase().indexOf(query.toLowerCase());
  if (idx === -1) return <>{text}</>;
  return (
    <>
      {text.slice(0, idx)}
      <mark className="rssc-search-page-highlight">{text.slice(idx, idx + query.length)}</mark>
      {text.slice(idx + query.length)}
    </>
  );
}
