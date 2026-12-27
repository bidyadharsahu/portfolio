import type { Metadata } from 'next';
import { PROJECTS } from '@/lib/portfolio-data';
import { buildProjectJsonLd } from '@/lib/seo';

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const project = PROJECTS.find((p) => p.slug === params.slug);
  if (!project) {
    return {
      title: 'Project Case Study',
    };
  }

  return {
    title: `${project.title} — Built by Bidyadhar Sahu (Bidya)`,
    description: `${project.headline} ${project.summary}`,
    keywords: [
      'Bidyadhar Sahu',
      'Bidyadhar',
      'Bidya',
      project.title,
      project.category,
      ...project.tech,
    ],
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: {
      title: `${project.title} — Bidyadhar Sahu`,
      description: project.headline,
      url: `/work/${project.slug}`,
      type: 'article',
      images: ['/og-image.png'],
    },
  };
}

export default function ProjectSlugLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { slug: string };
}) {
  const project = PROJECTS.find((p) => p.slug === params.slug);
  const schema = project ? buildProjectJsonLd(project) : null;

  return (
    <>
      {schema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      )}
      {children}
    </>
  );
}
