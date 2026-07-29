import type { Metadata } from "next";

import { HomePage } from "@/components/experiences/HomePage";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata("/");

export default function Page() {
  return <HomePage />;
}
