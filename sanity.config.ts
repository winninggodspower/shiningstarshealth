import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { sanityDataset, sanityProjectId } from "./src/sanity/env";
import { schema } from "./src/sanity/schemaTypes";
import { structure } from "./src/sanity/structure";

export default defineConfig({
  name: "shining-stars-studio",
  title: "Shining Stars Healthcare CMS",
  basePath: "/studio",
  projectId: sanityProjectId || "unconfigured",
  dataset: sanityDataset,
  plugins: [structureTool({ structure })],
  schema,
});
