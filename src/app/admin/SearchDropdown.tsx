"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Calendar, Clock, CreditCard, Search, Users } from "lucide-react";

import { searchIndex, type SearchResult } from "./search/data";

// ─── History helpers ──────────────────────────────────────────────────────────

const HISTORY_KEY = "rssc_search_history";
const MAX_HISTORY = 5;

function readHistory(): string[] {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem(HISTORY_KEY) ?? "[]");
  } catch {
    return [];
  }
}

function pushHistory(query: string) {
  const prev = readHistory().filter((q) => q !== query);
  localStorage.setItem(HISTORY_KEY, JSON.stringify([query, ...prev].slice(0, MAX_HISTORY)));
}

function clearHistory() {
  localStorage.removeItem(HISTORY_KEY);
}

// ─── Component ────────────────────────────────────────────────────────────────

type Props = {
  query: string;
  onQueryChange: (q: string) => void;
  onClose: () => void;
};

export function SearchDropdown({ query, onQueryChange, onClose }: Props) {
  const router = useRouter();
  const trimmed = query.trim();

  const [history, setHistory] = React.useState<string[]>([]);

  React.useEffect(() => {
    setHistory(readHistory());
  }, []);

  const results = trimmed ? searchIndex(trimmed) : [];
  const members  = results.filter((r) => r.type === "member");
  const classes  = results.filter((r) => r.type === "class");
  const payments = results.filter((r) => r.type === "payment");

  const hasResults  = results.length > 0;
  const showHistory = !trimmed && history.length > 0;
  const noResults   = Boolean(trimmed) && !hasResults;

  if (!trimmed && !showHistory) return null;

  function navigate(href: string) {
    if (trimmed) {
      pushHistory(trimmed);
      setHistory(readHistory());
    }
    onClose();
    router.push(href);
  }

  function submitSearch() {
    if (!trimmed) return;
    pushHistory(trimmed);
    setHistory(readHistory());
    onClose();
    router.push(`/admin/search?q=${encodeURIComponent(trimmed)}`);
  }

  function handleHistoryClick(q: string) {
    onQueryChange(q);
  }

  function handleClearHistory() {
    clearHistory();
    setHistory([]);
  }

  return (
    <div className="rssc-search-dropdown" role="listbox" aria-label="Search suggestions">
      {/* ── Recent searches ── */}
      {showHistory && (
        <div className="rssc-search-dd-section">
          <div className="rssc-search-dd-section-head">
            <span className="rssc-search-dd-section-label">Recent</span>
            <button
              type="button"
              className="rssc-search-dd-clear"
              onClick={handleClearHistory}
            >
              Clear
            </button>
          </div>
          {history.map((q) => (
            <button
              key={q}
              type="button"
              role="option"
              aria-selected="false"
              className="rssc-search-dd-row rssc-search-dd-row--history"
              onClick={() => handleHistoryClick(q)}
            >
              <Clock size={13} strokeWidth={1.75} className="rssc-search-dd-icon rssc-search-dd-icon--muted" />
              <span className="rssc-search-dd-row-title">{q}</span>
            </button>
          ))}
        </div>
      )}

      {/* ── Live results ── */}
      {hasResults && (
        <>
          {members.length > 0 && (
            <ResultSection
              label="Members"
              icon={<Users size={12} strokeWidth={1.75} />}
              items={members}
              query={trimmed}
              onNavigate={navigate}
            />
          )}
          {classes.length > 0 && (
            <ResultSection
              label="Classes"
              icon={<Calendar size={12} strokeWidth={1.75} />}
              items={classes}
              query={trimmed}
              onNavigate={navigate}
            />
          )}
          {payments.length > 0 && (
            <ResultSection
              label="Payments"
              icon={<CreditCard size={12} strokeWidth={1.75} />}
              items={payments}
              query={trimmed}
              onNavigate={navigate}
            />
          )}
          <div className="rssc-search-dd-footer">
            <button
              type="button"
              className="rssc-search-dd-see-all"
              onClick={submitSearch}
            >
              <Search size={12} strokeWidth={1.75} />
              See all results for "<strong>{trimmed}</strong>"
            </button>
          </div>
        </>
      )}

      {/* ── No results ── */}
      {noResults && (
        <div className="rssc-search-dd-empty">
          No results for "<strong>{trimmed}</strong>"
        </div>
      )}
    </div>
  );
}

// ─── Result section ───────────────────────────────────────────────────────────

function ResultSection({
  label,
  icon,
  items,
  query,
  onNavigate,
}: {
  label: string;
  icon: React.ReactNode;
  items: SearchResult[];
  query: string;
  onNavigate: (href: string) => void;
}) {
  return (
    <div className="rssc-search-dd-section">
      <div className="rssc-search-dd-section-head">
        <span className="rssc-search-dd-icon rssc-search-dd-icon--section">{icon}</span>
        <span className="rssc-search-dd-section-label">{label}</span>
      </div>
      {items.slice(0, 4).map((item) => (
        <button
          key={item.id}
          type="button"
          role="option"
          aria-selected="false"
          className="rssc-search-dd-row"
          onClick={() => onNavigate(item.href)}
        >
          <span className="rssc-search-dd-row-title">
            <Highlight text={item.title} query={query} />
          </span>
          {item.meta && (
            <span className="rssc-search-dd-row-meta">{item.meta}</span>
          )}
        </button>
      ))}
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
      <mark className="rssc-search-highlight">{text.slice(idx, idx + query.length)}</mark>
      {text.slice(idx + query.length)}
    </>
  );
}
