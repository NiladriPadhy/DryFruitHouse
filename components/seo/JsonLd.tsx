/**
 * Renders a JSON-LD structured-data script tag (Principle IV / FR-025).
 * Server component — emits static markup into the page.
 */
export function JsonLd({ data }: { data: Record<string, unknown> | Record<string, unknown>[] }) {
  return (
    <script
      type="application/ld+json"
      // Data comes from local typed content, not user input.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
