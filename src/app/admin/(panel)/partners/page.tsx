import { CollectionManager } from "@/components/admin/CollectionManager";

export default function Page() {
  return (
    <CollectionManager
      collectionKey="partners"
      title="Partners"
      description="Partner logos and partner relationships."
      extraFields={[
        { key: "website", label: "Website" },
        { key: "logo", label: "Logo", type: "media", accept: "image" },
      ]}
    />
  );
}
