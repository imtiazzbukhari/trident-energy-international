import { CollectionManager } from "@/components/admin/CollectionManager";

export default function Page() {
  return (
    <CollectionManager
      collectionKey="industries"
      title="Industries"
      description="Manage industry cards and landing pages."
      extraFields={[]}
    />
  );
}
