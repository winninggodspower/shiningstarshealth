import { revalidatePath, revalidateTag } from "next/cache";
import { type NextRequest, NextResponse } from "next/server";
import { parseBody } from "next-sanity/webhook";
import { BLOG_CACHE_TAG } from "@/features/blog/api/articles";

interface SanityWebhookPayload {
  _type?: string;
  slug?: {
    current?: string;
  };
}

const VALID_TYPES = new Set(["post", "author", "category"]);

export async function POST(request: NextRequest) {
  const secret = process.env.SANITY_REVALIDATE_SECRET?.trim();

  if (!secret) {
    return NextResponse.json(
      { message: "Revalidation webhook secret is not configured." },
      { status: 503 },
    );
  }

  const { isValidSignature, body } = await parseBody<SanityWebhookPayload>(
    request,
    secret,
  );

  if (!isValidSignature) {
    return NextResponse.json(
      { message: "Invalid webhook signature." },
      { status: 401 },
    );
  }

  if (!body?._type || !VALID_TYPES.has(body._type)) {
    return NextResponse.json(
      {
        revalidated: false,
        message: "Ignored unsupported document type.",
      },
      { status: 200 },
    );
  }

  const slug = body.slug?.current?.trim();

  revalidateTag(BLOG_CACHE_TAG, { expire: 0 });
  if (slug) {
    revalidateTag(`blog:${slug}`, { expire: 0 });
    revalidatePath(`/blog/${slug}`);
  }

  revalidatePath("/");
  revalidatePath("/blog");
  revalidatePath("/sitemap.xml");

  return NextResponse.json({
    revalidated: true,
    type: body._type,
    slug: slug || null,
    now: Date.now(),
  });
}
