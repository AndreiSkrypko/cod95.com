import { JsonLd } from "@/components/seo/JsonLd";
import { globalSchemaGraph } from "@/lib/schema";

export function GlobalSiteSchema() {
  return <JsonLd data={globalSchemaGraph()} />;
}