import { StudioPageClient } from "@/features/blog/components/studio-page-client";
import { isSanityConfigured } from "@/sanity/env";

export const dynamic = "force-static";

export { metadata, viewport } from "next-sanity/studio";

export default function StudioPage() {
  if (!isSanityConfigured) {
    return (
      <main
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "2rem",
          backgroundColor: "#f7fafc",
          fontFamily:
            'ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
          color: "#0f172a",
        }}
      >
        <div
          style={{
            maxWidth: "36rem",
            width: "100%",
            backgroundColor: "#ffffff",
            border: "1px solid #e2e8f0",
            borderRadius: "1rem",
            padding: "2rem",
            boxShadow: "0 18px 40px -28px rgba(15, 23, 42, 0.25)",
          }}
        >
          <h1 style={{ fontSize: "1.5rem", margin: "0 0 0.75rem" }}>
            Sanity Studio is not configured yet
          </h1>
          <p
            style={{
              margin: "0 0 1.25rem",
              lineHeight: 1.6,
              color: "#334155",
              fontSize: "0.95rem",
            }}
          >
            Connect a free Sanity project to start writing and publishing
            articles here. Until then, the blog continues to display the starter
            patient-education guides.
          </p>
          <ol
            style={{
              margin: 0,
              paddingLeft: "1.25rem",
              lineHeight: 1.75,
              color: "#334155",
              fontSize: "0.92rem",
            }}
          >
            <li>
              Create a free project at{" "}
              <a
                href="https://www.sanity.io/manage"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "#0b7ea3", fontWeight: 600 }}
              >
                sanity.io/manage
              </a>{" "}
              and copy your Project ID.
            </li>
            <li>
              Add <code>NEXT_PUBLIC_SANITY_PROJECT_ID</code> and{" "}
              <code>NEXT_PUBLIC_SANITY_DATASET=production</code> to{" "}
              <code>.env</code> and your hosting environment variables.
            </li>
            <li>
              Under <strong>API &rarr; CORS origins</strong>, add{" "}
              <code>http://localhost:3000</code> and your production domain with{" "}
              <strong>Allow credentials</strong> enabled.
            </li>
          </ol>
        </div>
      </main>
    );
  }

  return <StudioPageClient />;
}
