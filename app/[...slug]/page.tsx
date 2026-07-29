import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { AssetProgramPage } from "@/components/experiences/AssetProgramPage";
import { DevelopmentStatusPage } from "@/components/experiences/DevelopmentStatusPage";
import { FutureCategoriesPage } from "@/components/experiences/FutureCategoriesPage";
import { GalleryPage } from "@/components/experiences/GalleryPage";
import { GenericPage } from "@/components/experiences/GenericPage";
import { PortalPreview } from "@/components/experiences/PortalPreview";
import {
  PAGE_DEFINITIONS,
  getPageDefinition,
  getPageImage,
} from "@/lib/content/pages";
import { buildMetadata } from "@/lib/seo";

type CatchAllPageProps = {
  params: Promise<{ slug: string[] }>;
};

function routeFromSegments(segments: readonly string[]): string {
  return `/${segments.join("/")}`;
}

export async function generateMetadata({
  params,
}: CatchAllPageProps): Promise<Metadata> {
  const { slug } = await params;
  const route = routeFromSegments(slug);
  return buildMetadata(route);
}

export function generateStaticParams() {
  return PAGE_DEFINITIONS.filter(
    (page) =>
      page.route !== "/" &&
      !page.route.includes("[") &&
      page.route !== "/admin" &&
      page.route !== "/maintenance",
  ).map((page) => ({
    slug: page.route.split("/").filter(Boolean),
  }));
}

export default async function CatchAllPage({ params }: CatchAllPageProps) {
  const { slug } = await params;
  const route = routeFromSegments(slug);
  const page = getPageDefinition(route);

  if (!page || page.route.includes("[")) {
    notFound();
  }

  const image = getPageImage(page);

  if (route === "/assets/copper-powder") {
    return <AssetProgramPage image={image} page={page} slug="copper-powder" />;
  }

  if (route === "/assets/nickel-wire") {
    return <AssetProgramPage image={image} page={page} slug="nickel-wire" />;
  }

  if (route === "/assets/copper-powder/gallery") {
    return <GalleryPage image={image} material="copper" page={page} />;
  }

  if (route === "/assets/nickel-wire/gallery") {
    return <GalleryPage image={image} material="nickel" page={page} />;
  }

  if (route === "/assets/future-categories") {
    return <FutureCategoriesPage image={image} page={page} />;
  }

  if (route === "/development-status") {
    return <DevelopmentStatusPage image={image} page={page} />;
  }

  if (route === "/portal") {
    return <PortalPreview image={image} mode="participant" page={page} />;
  }

  if (route === "/portal/redemption") {
    return <PortalPreview image={image} mode="redemption" page={page} />;
  }

  return <GenericPage image={image} page={page} />;
}
