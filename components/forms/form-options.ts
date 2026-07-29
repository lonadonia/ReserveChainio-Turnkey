export const PARTICIPANT_TYPE_OPTIONS = [
  { value: "individual", label: "Individual" },
  { value: "company", label: "Company" },
  { value: "institution", label: "Institution" },
  { value: "industrial_buyer", label: "Industrial buyer" },
  { value: "asset_owner", label: "Asset owner or originator" },
  { value: "adviser", label: "Professional adviser" },
  { value: "other", label: "Other" },
] as const;

export const INTEREST_AREA_OPTIONS = [
  { value: "copper_powder", label: "Ultrafine Copper Powder" },
  { value: "nickel_wire", label: "Ultrafine Nickel Wire" },
  { value: "enterprise_services", label: "Enterprise services" },
  { value: "asset_onboarding", label: "Asset onboarding" },
  { value: "technology_licensing", label: "Technology licensing" },
  { value: "future_programs", label: "Future asset programs" },
] as const;

export const CONTACT_TOPIC_OPTIONS = [
  { value: "general", label: "General enquiry" },
  { value: "enterprise_services", label: "Enterprise services" },
  { value: "asset_onboarding", label: "Asset onboarding" },
  { value: "industrial_buyers", label: "Industrial buyers" },
  { value: "technology_licensing", label: "Technology licensing" },
  { value: "media", label: "Media" },
  { value: "support", label: "Support" },
  { value: "legal", label: "Legal and compliance" },
] as const;
