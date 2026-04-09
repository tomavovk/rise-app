"use client";

import * as React from "react";
import { ChevronDown, ChevronUp, ChevronsUpDown, UserPlus } from "lucide-react";

import { Badge } from "@/design-system/components/Badge";
import { Button } from "@/design-system/components/Button";
import { Select } from "@/design-system/components/Select";
import { PageHeader, PageLayout } from "@/design-system/patterns/PageLayout";
import { TablePattern } from "@/design-system/patterns/TablePattern";

import { AddMemberModal } from "./AddMemberModal";
import { FLAG_CONFIG, MEMBERS, STATUS_CONFIG, TYPE_LABEL } from "./data";

import "./members.css";

// ─── Sort helpers ─────────────────────────────────────────────────────────────

type SortKey = "name" | "lastSeen" | "joined";
type SortDir = "asc" | "desc";

const MONTHS: Record<string, number> = {
  Jan: 0, Feb: 1, Mar: 2, Apr: 3, May: 4, Jun: 5,
  Jul: 6, Aug: 7, Sep: 8, Oct: 9, Nov: 10, Dec: 11,
};

function parseLastSeen(s: string): number {
  const [mon, day] = s.split(" ");
  return new Date(2026, MONTHS[mon] ?? 0, parseInt(day) || 1).getTime();
}

function parseJoined(s: string): number {
  const [mon, year] = s.split(" ");
  return new Date(parseInt(year) || 2024, MONTHS[mon] ?? 0, 1).getTime();
}

function sortMembers(members: typeof MEMBERS, key: SortKey, dir: SortDir) {
  return [...members].sort((a, b) => {
    let cmp = 0;
    if (key === "name")     cmp = a.name.localeCompare(b.name);
    if (key === "lastSeen") cmp = parseLastSeen(a.lastSeen) - parseLastSeen(b.lastSeen);
    if (key === "joined")   cmp = parseJoined(a.joined)     - parseJoined(b.joined);
    return dir === "asc" ? cmp : -cmp;
  });
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function MembersPage() {
  const [statusFilter, setStatusFilter] = React.useState("");
  const [typeFilter,   setTypeFilter]   = React.useState("");
  const [addOpen,      setAddOpen]      = React.useState(false);
  const [sortKey,      setSortKey]      = React.useState<SortKey>("name");
  const [sortDir,      setSortDir]      = React.useState<SortDir>("asc");

  function handleSort(key: SortKey) {
    if (sortKey === key) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDir("asc");
    }
  }

  const filtered = MEMBERS.filter((m) => {
    const matchStatus = !statusFilter || m.status === statusFilter;
    const matchType   = !typeFilter   || m.type   === typeFilter;
    return matchStatus && matchType;
  });

  const sorted = sortMembers(filtered, sortKey, sortDir);

  return (
    <>
      <PageLayout
        className="rssc-members-layout"
        header={
          <PageHeader
            title="Members"
            description={`${filtered.length} of ${MEMBERS.length} members`}
            actions={
              <Button
                variant="primary"
                size="md"
                leadingIcon={<UserPlus size={16} strokeWidth={1.75} />}
                onClick={() => setAddOpen(true)}
              >
                Add member
              </Button>
            }
          />
        }
      >
        <TablePattern
          filters={
            <>
              <Select
                inputSize="sm"
                placeholder="All statuses"
                value={statusFilter}
                onValueChange={(v) => setStatusFilter(v as string)}
                options={[
                  { value: "active",    label: "Active"    },
                  { value: "on-hold",   label: "On hold"   },
                  { value: "cancelled", label: "Cancelled" },
                ]}
              />
              <Select
                inputSize="sm"
                placeholder="All types"
                value={typeFilter}
                onValueChange={(v) => setTypeFilter(v as string)}
                options={[
                  { value: "regular",  label: "Regular"  },
                  { value: "senior",   label: "Senior"   },
                  { value: "student",  label: "Student"  },
                  { value: "open-gym", label: "Open gym" },
                ]}
              />
            </>
          }
          table={
            <div className="rssc-members-table">
              <div className="rssc-table__scroll">
                <table>
                  <thead>
                    <tr>
                      <th>
                        <SortableHeader label="Member" sortKey="name" current={sortKey} dir={sortDir} onSort={handleSort} />
                      </th>
                      <th>Type</th>
                      <th>Status</th>
                      <th>Flags</th>
                      <th>
                        <SortableHeader label="Last seen" sortKey="lastSeen" current={sortKey} dir={sortDir} onSort={handleSort} />
                      </th>
                      <th>
                        <SortableHeader label="Joined" sortKey="joined" current={sortKey} dir={sortDir} onSort={handleSort} />
                      </th>
                      <th aria-label="Actions" />
                    </tr>
                  </thead>
                  <tbody>
                    {sorted.length === 0 ? (
                      <tr>
                        <td colSpan={7}>
                          <div className="rssc-members-empty">
                            No members match your filters.
                          </div>
                        </td>
                      </tr>
                    ) : (
                      sorted.map((member) => {
                        const status = STATUS_CONFIG[member.status];
                        return (
                          <tr
                            key={member.id}
                            onClick={() =>
                              (window.location.href = `/admin/members/${member.id}`)
                            }
                          >
                            <td>
                              <div className="rssc-members-name-cell">
                                <span className="rssc-members-name">{member.name}</span>
                                <span className="rssc-members-email">{member.email}</span>
                              </div>
                            </td>
                            <td>
                              <span className="rssc-members-type">
                                {TYPE_LABEL[member.type]}
                              </span>
                            </td>
                            <td>
                              <Badge variant={status.variant} size="sm" dot>
                                {status.label}
                              </Badge>
                            </td>
                            <td>
                              <div className="rssc-members-flags">
                                {member.flags.map((flag) => {
                                  const cfg = FLAG_CONFIG[flag];
                                  return (
                                    <Badge key={flag} variant={cfg.variant} size="sm">
                                      {cfg.label}
                                    </Badge>
                                  );
                                })}
                              </div>
                            </td>
                            <td>
                              <span className="rssc-members-type">{member.lastSeen}</span>
                            </td>
                            <td>
                              <span className="rssc-members-type">{member.joined}</span>
                            </td>
                            <td>
                              <a
                                href={`/admin/members/${member.id}`}
                                className="rssc-members-view-link"
                                onClick={(e) => e.stopPropagation()}
                              >
                                View →
                              </a>
                            </td>
                          </tr>
                        );
                      })
                    )}
                  </tbody>
                </table>
              </div>
              <div className="rssc-members-footer">
                <span className="rssc-members-count">
                  {sorted.length} member{sorted.length !== 1 ? "s" : ""}
                </span>
              </div>
            </div>
          }
        />
      </PageLayout>

      <AddMemberModal open={addOpen} onClose={() => setAddOpen(false)} />
    </>
  );
}

// ─── Sortable header ──────────────────────────────────────────────────────────

function SortableHeader({
  label,
  sortKey,
  current,
  dir,
  onSort,
}: {
  label: string;
  sortKey: SortKey;
  current: SortKey;
  dir: SortDir;
  onSort: (key: SortKey) => void;
}) {
  const active = current === sortKey;
  return (
    <button
      type="button"
      className={`rssc-members-sort-btn${active ? " rssc-members-sort-btn--active" : ""}`}
      onClick={() => onSort(sortKey)}
      aria-sort={active ? (dir === "asc" ? "ascending" : "descending") : "none"}
    >
      {label}
      <span className="rssc-members-sort-icon" aria-hidden="true">
        {active
          ? dir === "asc"
            ? <ChevronUp size={12} strokeWidth={2} />
            : <ChevronDown size={12} strokeWidth={2} />
          : <ChevronsUpDown size={12} strokeWidth={1.75} />
        }
      </span>
    </button>
  );
}
