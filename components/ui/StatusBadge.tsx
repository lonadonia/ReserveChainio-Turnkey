import { cn, statusClass, titleCaseStatus } from "@/lib/utils";

type StatusBadgeProps = {
  status: string;
  label?: string;
  className?: string;
};

export function StatusBadge({
  status,
  label,
  className,
}: StatusBadgeProps) {
  return (
    <span className={cn("status-badge", statusClass(status), className)}>
      {label ?? titleCaseStatus(status)}
    </span>
  );
}
