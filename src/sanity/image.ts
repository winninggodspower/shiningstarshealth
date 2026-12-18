import {
  createImageUrlBuilder,
  type SanityImageSource,
} from "@sanity/image-url";
import {
  isSanityConfigured,
  sanityDataset,
  sanityProjectId,
} from "./env";

const builder = isSanityConfigured
  ? createImageUrlBuilder({
      projectId: sanityProjectId,
      dataset: sanityDataset,
    })
  : null;

export function urlFor(source: SanityImageSource) {
  if (!builder) {
    throw new Error(
      "Sanity image builder is unavailable because NEXT_PUBLIC_SANITY_PROJECT_ID is not configured.",
    );
  }
  return builder.image(source);
}
