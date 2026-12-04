import { getPageSchema } from "@/lib/page-schemas";

interface JsonLdProps {
  path?: string;
  schema?: Record<string, any>;
}

export default function JsonLd({ path, schema }: JsonLdProps) {
  const data = schema || (path ? getPageSchema(path) : undefined);
  if (!data) return null;

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
