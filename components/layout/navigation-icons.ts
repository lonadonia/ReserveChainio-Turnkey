import {
  Activity,
  BadgeCheck,
  Blocks,
  BookOpen,
  Boxes,
  Building2,
  ClipboardCheck,
  ClipboardList,
  Database,
  FileKey2,
  FileText,
  Gavel,
  Landmark,
  LayoutDashboard,
  LifeBuoy,
  type LucideIcon,
  Mail,
  MapPinned,
  Network,
  Newspaper,
  PackageOpen,
  Presentation,
  Route,
  Scale,
  ScrollText,
  ShieldAlert,
  ShieldCheck,
  Truck,
  Users,
  Vault,
  Workflow,
} from "lucide-react";

/**
 * Navigation iconography lives here rather than in `lib/content/navigation.ts`:
 * that file stays the single source of labels, order and destinations, and this
 * is a presentation concern owned by the header.
 *
 * Matching is longest-prefix first, so a section fallback covers any route added
 * later without leaving a gap in the menu.
 */
const ICONS_BY_HREF: ReadonlyArray<readonly [string, LucideIcon]> = [
  // Platform
  ["/platform/how-it-works", Route],
  ["/platform/infrastructure", Network],
  ["/platform/technology", Blocks],
  ["/platform/security", ShieldCheck],
  ["/platform/verification", ClipboardCheck],
  ["/platform/custody", Vault],
  ["/platform/proof-of-reserves", Scale],
  ["/platform/digital-asset-passports", FileKey2],
  ["/platform/tokenization", Workflow],
  ["/platform/redemption", PackageOpen],
  ["/platform", Route],

  // Assets and records
  ["/assets/copper-powder", Boxes],
  ["/assets/nickel-wire", Boxes],
  ["/assets/future-categories", MapPinned],
  ["/assets", Boxes],
  ["/registry", Database],

  // Enterprise
  ["/enterprise/licensing", Gavel],
  ["/enterprise/tokenization", Workflow],
  ["/enterprise", Building2],
  ["/asset-owners", FileKey2],
  ["/industrial-buyers", Truck],

  // Participation
  ["/participation/eligibility", BadgeCheck],
  ["/participation/restricted-jurisdictions", ShieldAlert],
  ["/participation/acquisition-process", ClipboardList],
  ["/participation/discount-methodology", Scale],
  ["/participation", Users],
  ["/waitlist", ClipboardList],

  // Company
  ["/about", Landmark],
  ["/governance", Gavel],
  ["/development-status", Activity],
  ["/news", Newspaper],
  ["/contact", Mail],
  ["/support", LifeBuoy],

  // Resources and legal
  ["/resources/whitepaper", FileText],
  ["/resources/investor-presentation", Presentation],
  ["/resources/documentation", BookOpen],
  ["/resources/faq", LifeBuoy],
  ["/resources", BookOpen],
  ["/legal", ScrollText],

  // Portal
  ["/portal/redemption", PackageOpen],
  ["/portal", LayoutDashboard],
];

const SORTED_ICONS = [...ICONS_BY_HREF].sort(
  (a, b) => b[0].length - a[0].length,
);

export function navigationIcon(href: string): LucideIcon {
  for (const [prefix, icon] of SORTED_ICONS) {
    if (href === prefix || href.startsWith(`${prefix}/`)) return icon;
  }
  return Boxes;
}
