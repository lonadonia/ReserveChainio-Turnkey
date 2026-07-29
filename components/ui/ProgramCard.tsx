/* eslint-disable @next/next/no-img-element -- Card media is pre-cropped and pre-encoded as a local AVIF asset. */
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import type { AssetProgram } from "@/lib/domain/types";

import { StatusBadge } from "./StatusBadge";

type ProgramCardProps = {
  program: AssetProgram;
};

export function ProgramCard({ program }: ProgramCardProps) {
  const materialClass =
    program.materialKind === "copper_powder"
      ? "material-copper"
      : program.materialKind === "nickel_wire"
        ? "material-nickel"
        : "";

  return (
    <article className={`program-card ${materialClass}`}>
      <Link className="program-card__media" href={program.route}>
        <img
          src={
            program.cardImagePath ??
            "/images/generated/future-assets/future-other-assets-illustrative-card.avif"
          }
          alt={`Illustrative visual for ${program.name}`}
          width="960"
          height="1200"
          loading="lazy"
        />
        <span className="program-card__caption">Illustrative visual</span>
      </Link>
      <div className="program-card__body">
        <StatusBadge status={program.developmentState} />
        <h3>
          <Link href={program.route}>{program.name}</Link>
        </h3>
        <p>{program.summary}</p>
        <div className="program-card__actions">
          <Link className="card__link" href={program.route}>
            Open evidence hub <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
          {program.scope === "current" ? (
            <span className="badge">Initial program</span>
          ) : (
            <span className="badge">Future / pre-launch</span>
          )}
        </div>
      </div>
    </article>
  );
}
