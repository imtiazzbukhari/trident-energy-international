import { CollectionManager } from "@/components/admin/CollectionManager";

export default function Page() {
  return (
    <CollectionManager
      collectionKey="resources"
      title="Resources"
      description="Brochures, PDFs, and downloadable resources."
      extraFields={[
        { key: "category", label: "Category" },
        { key: "fileUrl", label: "File", type: "media", accept: "pdf" },
        { key: "fileType", label: "File type" },
      ]}
    />
  );
}
