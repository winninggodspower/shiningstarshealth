import type { Metadata } from "next";
import { BlogListing } from "@/features/blog/components/blog-listing";
import { BLOG_ARTICLES, getBlogCategories } from "@/features/blog/data/articles";
import { CLINIC_INFO } from "@/shared/config/clinic";

export const metadata: Metadata = {
  title: "Blog & Patient Insights",
  description: `Patient education guides on primary care, preventive wellness, ADHD testing, anxiety, depression, and pharmacogenomic insights by ${CLINIC_INFO.providerName} at ${CLINIC_INFO.name}.`,
};

export default function BlogPage() {
  return (
    <BlogListing
      articles={BLOG_ARTICLES}
      categories={getBlogCategories()}
    />
  );
}
