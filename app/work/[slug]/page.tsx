import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getProject, projects, projectSlugs } from "@/data/projects";
import { CaseStudyView } from "@/components/sections/CaseStudyView";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projectSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: Params): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  return { title: p.title, description: p.summary };
}

export default async function Page({ params }: Params) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();

  const idx = projects.findIndex((x) => x.slug === slug);
  const prev = projects[(idx - 1 + projects.length) % projects.length];
  const next = projects[(idx + 1) % projects.length];

  return (
    <CaseStudyView
      project={p}
      prev={{ slug: prev.slug, title: prev.title }}
      next={{ slug: next.slug, title: next.title }}
    />
  );
}
