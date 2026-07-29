import Link from "next/link";
import { ChevronRight } from "lucide-react";

type BreadcrumbsProps = {
  route: string;
  current: string;
};

export function Breadcrumbs({ route, current }: BreadcrumbsProps) {
  const segments = route.split("/").filter(Boolean);
  const conciseCurrent = current.split("|")[0]?.trim() ?? current;

  return (
    <nav className="breadcrumb" aria-label="Breadcrumb">
      <Link href="/">Home</Link>
      {segments.slice(0, -1).map((segment, index) => {
        const href = `/${segments.slice(0, index + 1).join("/")}`;
        return (
          <span key={href} style={{ display: "contents" }}>
            <ChevronRight aria-hidden="true" />
            <Link href={href}>{segment.replaceAll("-", " ")}</Link>
          </span>
        );
      })}
      <ChevronRight aria-hidden="true" />
      <span aria-current="page">{conciseCurrent}</span>
    </nav>
  );
}
