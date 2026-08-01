"use client";

import Link from "next/link";
import { ArrowRight, Search, SlidersHorizontal } from "lucide-react";
import { useMemo, useState } from "react";

import { StatusBadge } from "@/components/ui/StatusBadge";
import type { AssetRegistryRecord } from "@/lib/domain/types";
import { titleCaseStatus } from "@/lib/utils";

type RegistryExplorerProps = {
  records: readonly AssetRegistryRecord[];
};

type Filters = {
  query: string;
  material: string;
  recordType: string;
  verification: string;
  custody: string;
  passport: string;
  tokenization: string;
  publication: string;
  scope: string;
};

const initialFilters: Filters = {
  query: "",
  material: "",
  recordType: "",
  verification: "",
  custody: "",
  passport: "",
  tokenization: "",
  publication: "",
  scope: "",
};

function options(records: readonly AssetRegistryRecord[], key: keyof AssetRegistryRecord) {
  return [
    ...new Set(
      records
        .map((record) => record[key])
        .filter((value): value is string => typeof value === "string"),
    ),
  ];
}

export function RegistryExplorer({ records }: RegistryExplorerProps) {
  const [filters, setFilters] = useState<Filters>(initialFilters);

  const filtered = useMemo(() => {
    const query = filters.query.trim().toLowerCase();
    return records.filter((record) => {
      const searchable = [
        record.assetId,
        record.programName,
        record.lotId,
        record.batchId,
        record.containerId,
        record.coilId,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      return (
        (!query || searchable.includes(query)) &&
        (!filters.material || record.materialKind === filters.material) &&
        (!filters.recordType || record.recordType === filters.recordType) &&
        (!filters.verification ||
          record.verificationState === filters.verification) &&
        (!filters.custody || record.custodyState === filters.custody) &&
        (!filters.passport || record.passportState === filters.passport) &&
        (!filters.tokenization ||
          record.tokenizationState === filters.tokenization) &&
        (!filters.publication ||
          record.publicationState === filters.publication) &&
        (!filters.scope || record.scope === filters.scope)
      );
    });
  }, [filters, records]);

  const update = (key: keyof Filters, value: string) => {
    setFilters((current) => ({ ...current, [key]: value }));
  };

  const selects: readonly [
    keyof Filters,
    string,
    keyof AssetRegistryRecord,
  ][] = [
    ["material", "Asset class", "materialKind"],
    ["recordType", "Record type", "recordType"],
    ["verification", "Verification", "verificationState"],
    ["custody", "Custody", "custodyState"],
    ["passport", "Passport", "passportState"],
    ["tokenization", "Tokenization", "tokenizationState"],
    ["publication", "Publication", "publicationState"],
    ["scope", "Current / future", "scope"],
  ];

  return (
    <section aria-label="Registry search and records">
      <div className="filter-bar">
        <div className="filter-bar__field filter-bar__search">
          <label htmlFor="registry-query">Search records</label>
          <div className="input-with-icon">
            <Search aria-hidden="true" />
            <input
              className="input"
              id="registry-query"
              type="search"
              value={filters.query}
              placeholder="Asset, lot, batch, container or coil ID"
              onChange={(event) => update("query", event.target.value)}
            />
          </div>
        </div>
        {selects.map(([key, label, recordKey]) => (
          <div className="filter-bar__field" key={key}>
            <label htmlFor={`registry-${key}`}>{label}</label>
            <select
              className="select"
              id={`registry-${key}`}
              value={filters[key]}
              onChange={(event) => update(key, event.target.value)}
            >
              <option value="">All</option>
              {options(records, recordKey).map((value) => (
                <option key={value} value={value}>
                  {titleCaseStatus(value)}
                </option>
              ))}
            </select>
          </div>
        ))}
        <div className="filter-bar__actions">
          <button
            className="button button-secondary"
            type="button"
            onClick={() => setFilters(initialFilters)}
          >
            <SlidersHorizontal size={15} aria-hidden="true" />
            Reset filters
          </button>
        </div>
      </div>

      <p className="registry-result-count" aria-live="polite">
        Showing {filtered.length} of {records.length} illustrative records
      </p>

      {filtered.length > 0 ? (
        <>
          <div
            className="data-table-wrap"
            role="region"
            aria-label="Filtered public registry records"
            tabIndex={0}
          >
            <table className="data-table">
              <caption className="sr-only">
                Filtered illustrative registry records and controlled status
                fields
              </caption>
              <thead>
                <tr>
                  <th>Asset ID</th>
                  <th>Program</th>
                  <th>Record type</th>
                  <th>Verification</th>
                  <th>Custody</th>
                  <th>Passport</th>
                  <th>Tokenization</th>
                  <th>Publication</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((record) => (
                  <tr key={record.id}>
                    <td>
                      <Link
                        className="mono"
                        href={`/registry/assets/${record.assetId}`}
                      >
                        {record.assetId}
                      </Link>
                    </td>
                    <td>{record.programName}</td>
                    <td>{titleCaseStatus(record.recordType)}</td>
                    <td>
                      <StatusBadge status={record.verificationState} />
                    </td>
                    <td>
                      <StatusBadge status={record.custodyState} />
                    </td>
                    <td>
                      <StatusBadge status={record.passportState} />
                    </td>
                    <td>
                      <StatusBadge status={record.tokenizationState} />
                    </td>
                    <td>
                      <StatusBadge status={record.publicationState} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mobile-data-list">
            {filtered.map((record) => (
              <article className="card" key={`mobile-${record.id}`}>
                <span className="eyebrow">{titleCaseStatus(record.recordType)}</span>
                <h3 className="mono">{record.assetId}</h3>
                <p>{record.programName}</p>
                <div className="status-stack">
                  <div className="status-row">
                    <span>Verification</span>
                    <StatusBadge status={record.verificationState} />
                  </div>
                  <div className="status-row">
                    <span>Custody</span>
                    <StatusBadge status={record.custodyState} />
                  </div>
                  <div className="status-row">
                    <span>Tokenization</span>
                    <StatusBadge status={record.tokenizationState} />
                  </div>
                </div>
                <Link
                  className="card__link"
                  href={`/registry/assets/${record.assetId}`}
                >
                  Open record <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </>
      ) : (
        <div className="no-data">
          <div className="no-data__inner">
            <Search aria-hidden="true" />
            <h2>No illustrative records match these filters.</h2>
            <p>Reset one or more filters to inspect the demo records.</p>
          </div>
        </div>
      )}
    </section>
  );
}
