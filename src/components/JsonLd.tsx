/**
 * Renders a JSON-LD graph. type="application/ld+json" is data, not executed
 * script, so it is safe under the CSP. Server component.
 */
export default function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
