import type { Metadata } from "next";

import { RegistryExplorer } from "@/components/registry/RegistryExplorer";
import { DemoDataBanner } from "@/components/ui/DemoDataBanner";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getPageDefinition, getPageImage } from "@/lib/content/pages";
import { registryRecords } from "@/lib/data/canonical";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata("/registry");

export default function RegistryPage() {
  const page = getPageDefinition("/registry");

  if (!page) return null;

  return (
    <>
      <PageHero image={getPageImage(page)} page={page} />
      <section className="section-compact">
        <div className="container">
          <DemoDataBanner detail="Published demo records illustrate Registry structure only. Publication does not establish ownership, verification, custody, insurance, reserve, tokenization or availability." />
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Public registry"
            title="Search status-controlled material identities."
            description="Filter one Copper container record and one Nickel coil record by the same states used in their Passports and evidence hubs."
          />
          <RegistryExplorer records={registryRecords} />
        </div>
      </section>
    </>
  );
}
