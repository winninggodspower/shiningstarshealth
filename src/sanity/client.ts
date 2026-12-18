import { createClient } from "next-sanity";
import {
  isSanityConfigured,
  sanityApiVersion,
  sanityDataset,
  sanityProjectId,
} from "./env";

export const sanityClient = isSanityConfigured
  ? createClient({
      projectId: sanityProjectId,
      dataset: sanityDataset,
      apiVersion: sanityApiVersion,
      // Disable CDN so webhook-triggered revalidations immediately read fresh published content
      // while Next.js handles caching via revalidate tags.
      useCdn: false,
    })
  : null;
