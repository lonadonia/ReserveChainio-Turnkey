/**
 * The single navigation source consumed by both desktop and mobile navigation.
 *
 * Labels and order follow the authoritative ReserveChain developer brief. Avoid
 * creating a second mobile-only list: responsive components should render this
 * same structure in a different presentation.
 */

export type NavigationItem = Readonly<{
  label: string;
  href: string;
  description?: string;
}>;

export type NavigationGroup = Readonly<{
  label: string;
  items: readonly NavigationItem[];
}>;

export const PRIMARY_NAVIGATION = [
  {
    label: "Platform",
    items: [
      {
        label: "Overview",
        href: "/platform/how-it-works",
        description: "The evidence-first physical-to-digital lifecycle.",
      },
      {
        label: "How ReserveChain Works",
        href: "/platform/how-it-works",
        description: "Nine controlled stages from physical asset to planned redemption.",
      },
      {
        label: "Platform Infrastructure",
        href: "/platform/infrastructure",
        description: "The proposed registry, evidence, control and access architecture.",
      },
      {
        label: "Technology",
        href: "/platform/technology",
        description: "Canonical records, audit events, integrations and system boundaries.",
      },
      {
        label: "Security",
        href: "/platform/security",
        description: "Current and planned safeguards for identities, data and operations.",
      },
      {
        label: "Independent Verification",
        href: "/platform/verification",
        description: "A publication-gated framework for evidence and external review.",
      },
      {
        label: "Custody & Vault Structure",
        href: "/platform/custody",
        description: "The proposed segregation, identification and chain-of-custody model.",
      },
      {
        label: "Proof of Reserves",
        href: "/platform/proof-of-reserves",
        description: "An illustrative reconciliation module with pending source data.",
      },
      {
        label: "Digital Asset Passports",
        href: "/platform/digital-asset-passports",
        description: "Structured identity, evidence links and controlled change history.",
      },
      {
        label: "Tokenization",
        href: "/platform/tokenization",
        description: "A planned architecture dependent on approved evidence and legal structure.",
      },
      {
        label: "Physical Redemption",
        href: "/platform/redemption",
        description: "A future, eligibility-controlled physical release workflow.",
      },
    ],
  },
  {
    label: "Assets",
    items: [
      {
        label: "Explore Real-World Assets",
        href: "/assets",
        description: "Explore initial programs and clearly separated future categories.",
      },
      {
        label: "All Asset Programs",
        href: "/assets/programs",
        description: "A status-controlled directory of proposed asset programs.",
      },
      {
        label: "Initial Asset Programs",
        href: "/assets/initial-programs",
        description: "Copper Powder and Nickel Wire in prelaunch development.",
      },
      {
        label: "Industrial Metal Programs",
        href: "/assets/industrial-metals",
        description: "Program architecture for evidence-intensive industrial materials.",
      },
      {
        label: "Ultrafine Copper Powder",
        href: "/assets/copper-powder",
        description: "An illustrative evidence hub with pending technical fields.",
      },
      {
        label: "Ultrafine Nickel Wire 0.025 mm",
        href: "/assets/nickel-wire",
        description: "A diameter-aware illustrative program and evidence structure.",
      },
      {
        label: "Future Asset Categories",
        href: "/assets/future-categories",
        description: "Concept categories that are not active asset programs.",
      },
      {
        label: "Asset Registry",
        href: "/registry",
        description: "Search illustrative records and inspect their publication states.",
      },
    ],
  },
  {
    label: "Enterprise",
    items: [
      {
        label: "Enterprise Services",
        href: "/enterprise",
        description: "Modular support for asset-data and evidence infrastructure.",
      },
      {
        label: "Enterprise Tokenization Services",
        href: "/enterprise/tokenization",
        description: "A proposed, dependency-led enterprise engagement model.",
      },
      {
        label: "Technology Licensing & White-Label",
        href: "/enterprise/licensing",
        description: "Planned configurable modules for qualified enterprise use cases.",
      },
      {
        label: "Asset Owners & Originators",
        href: "/asset-owners",
        description: "Prepare asset records, documentation and control requirements.",
      },
      {
        label: "Industrial Buyers",
        href: "/industrial-buyers",
        description: "A planned evidence-led procurement and inquiry journey.",
      },
    ],
  },
  {
    label: "Participation",
    items: [
      {
        label: "Early Participation Program",
        href: "/participation",
        description: "Prelaunch information and registration-of-interest context.",
      },
      {
        label: "Program Overview",
        href: "/participation/overview",
        description: "Current status, safeguards, dependencies and limitations.",
      },
      {
        label: "How Token Acquisition Will Work",
        href: "/participation/acquisition-process",
        description: "A disabled illustration of a possible future controlled process.",
      },
      {
        label: "20% Discount Methodology",
        href: "/participation/discount-methodology",
        description: "A proposed concept that is not final, active or available.",
      },
      {
        label: "Eligibility & KYC",
        href: "/participation/eligibility",
        description: "Planned KYC, KYB, AML, sanctions and review controls.",
      },
      {
        label: "Restricted Jurisdictions",
        href: "/participation/restricted-jurisdictions",
        description: "Current prelaunch posture and future configurable restrictions.",
      },
      {
        label: "Join the Waitlist",
        href: "/waitlist",
        description: "Register interest without reserving assets, price or allocation.",
      },
      {
        label: "Investor Presentation",
        href: "/resources/investor-presentation",
        description: "View the publication status of the planned presentation.",
      },
    ],
  },
  {
    label: "Company",
    items: [
      {
        label: "About ReserveChain",
        href: "/about",
        description: "Purpose, operating principles and evidence-first positioning.",
      },
      {
        label: "Corporate Development Status",
        href: "/development-status",
        description: "A transparent view of completed, active and pending workstreams.",
      },
      {
        label: "Governance",
        href: "/governance",
        description: "The proposed oversight, responsibility and policy architecture.",
      },
      {
        label: "News & Announcements",
        href: "/news",
        description: "Only approved project notices are eligible for publication.",
      },
      {
        label: "Contact",
        href: "/contact",
        description: "Route institutional, enterprise and support enquiries.",
      },
    ],
  },
  {
    label: "Resources",
    items: [
      {
        label: "Resources",
        href: "/resources",
        description: "A status-aware directory of ReserveChain materials.",
      },
      {
        label: "Documentation",
        href: "/resources/documentation",
        description: "Planned versioned platform, asset, evidence and legal documents.",
      },
      {
        label: "Whitepaper",
        href: "/resources/whitepaper",
        description: "In preparation and not yet published.",
      },
      {
        label: "FAQ",
        href: "/resources/faq",
        description: "Answers grounded in current development and legal status.",
      },
      {
        label: "Risk Disclosure",
        href: "/legal/risk-disclosure",
        description: "Material platform, asset, regulatory and participation risks.",
      },
      {
        label: "Anti-Fraud Notice",
        href: "/legal/anti-fraud",
        description: "Recognize impersonation, phishing and payment scams.",
      },
      {
        label: "Legal & Disclosures",
        href: "/legal",
        description: "Operator status, terms, privacy, restrictions and legal notices.",
      },
      {
        label: "Support",
        href: "/support",
        description: "Find guidance or route a support request.",
      },
    ],
  },
  {
    label: "Portal",
    items: [
      {
        label: "Participant Portal",
        href: "/portal",
        description: "Read-only preview; account and financial functions are inactive.",
      },
      {
        label: "Redemption Portal",
        href: "/portal/redemption",
        description: "Read-only preview of a future controlled workflow.",
      },
    ],
  },
] as const satisfies readonly NavigationGroup[];

export const HEADER_ACTIONS = {
  primary: { label: "EXPLORE ASSETS", href: "/assets" },
  secondary: { label: "JOIN WAITLIST", href: "/waitlist" },
  portal: { label: "PORTAL", href: "/portal" },
} as const;

export const MOBILE_NAVIGATION = PRIMARY_NAVIGATION;

export const FOOTER_NAVIGATION = [
  ...PRIMARY_NAVIGATION,
  {
    label: "Legal",
    items: [
      { label: "Legal & Disclosures", href: "/legal" },
      { label: "Risk Disclosure", href: "/legal/risk-disclosure" },
      { label: "Anti-Fraud Notice", href: "/legal/anti-fraud" },
      { label: "Privacy", href: "/legal/privacy" },
      { label: "Terms", href: "/legal/terms" },
    ],
  },
] as const satisfies readonly NavigationGroup[];

export const flattenNavigation = (
  groups: readonly NavigationGroup[] = PRIMARY_NAVIGATION,
): readonly NavigationItem[] => groups.flatMap((group) => group.items);

export const PRIMARY_NAVIGATION_HREFS = [
  ...new Set(flattenNavigation().map((item) => item.href)),
] as const;
