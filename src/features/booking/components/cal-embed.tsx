"use client";

import { ExternalLink } from "lucide-react";

interface CalEmbedProps {
  url: string;
  prefillNotes?: string;
}

/**
 * Plug-and-play Cal.com embed.
 * Accepts any full Cal.com scheduling link (account URL or specific event URL),
 * strips extra query parameters cleanly, and appends embed theming and notes.
 */
export function CalEmbed({ url, prefillNotes }: CalEmbedProps) {
  let directUrl = url.trim();
  let embedUrl = directUrl;

  try {
    const parsed = new URL(directUrl);
    const segments = parsed.pathname.split("/").filter(Boolean);
    directUrl = `${parsed.origin}${parsed.pathname}`;

    const params = new URLSearchParams(parsed.search);
    params.set("embed", "true");
    params.set("theme", "light");
    params.set("primaryColor", "0b7ea3");

    if (segments.length >= 2) {
      params.set("layout", "month_view");
    }

    if (prefillNotes) {
      params.set("notes", prefillNotes);
    }

    embedUrl = `${directUrl}?${params.toString()}`;
  } catch {
    // Preserve raw string fallback if a malformed URL is temporarily entered in env
  }

  return (
    <div className="space-y-3">
      <div className="overflow-hidden rounded-2xl border border-border/80 bg-white">
        <iframe
          title="Schedule an appointment via Cal.com"
          src={embedUrl}
          loading="lazy"
          className="h-[640px] w-full border-0"
        />
      </div>

      <p className="flex items-center justify-end gap-1.5 text-xs text-ink-subtle">
        <span>Having trouble viewing the calendar?</span>
        <a
          href={directUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 font-semibold text-brand-primary hover:underline"
        >
          <span>Open scheduler in new tab</span>
          <ExternalLink className="h-3 w-3" />
        </a>
      </p>
    </div>
  );
}
