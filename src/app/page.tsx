import { notFound } from "next/navigation";

import { HomePage } from "@/components/home-page";
import { buildSemanticPage } from "@/lib/content/transform";
import { fetchPageBySlug } from "@/lib/wordpress/api";

export const revalidate = 300;

export default async function Home() {
  const page = await fetchPageBySlug("home");

  if (!page) {
    notFound();
  }

  const semantic = buildSemanticPage({
    id: page.id,
    slug: page.slug,
    title: page.title.rendered,
    excerpt: page.excerpt.rendered,
    contentHtml: page.content.rendered,
  });

  return <HomePage page={semantic} />;
}
