import { DocumentPage, documentMetadata } from "@/components/documents/DocumentPage";

export const metadata = documentMetadata("two-pager");

export default function TwoPagerPage() {
  return <DocumentPage slug="two-pager" />;
}
