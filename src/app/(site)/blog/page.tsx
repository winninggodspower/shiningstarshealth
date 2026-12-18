import type { Metadata } from "next";
import { getAllArticles, getBlogCategories } from "@/features/blog/api/articles";
import { BlogListing } from "@/features/blog/components/blog-listing";
import { CLINIC_INFO } from "@/shared/config/clinic";

export const metadata: Metadata = {
  title: "Blog & Patient Insights",
  description: `Patient education guides on primary care, preventive wellness, ADHD testing, anxiety, depression, and pharmacogenomic insights by ${CLINIC_INFO.providerName} at ${CLINIC_INFO.name}.`,
};

export default async function BlogPage() {
  const articles = await getAllArticles();

  return (
    <BlogListing
      articles={articles}
      categories={getBlogCategories(articles)}
    />
  );
}
