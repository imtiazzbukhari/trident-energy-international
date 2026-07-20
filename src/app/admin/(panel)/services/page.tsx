import { CollectionManager } from "@/components/admin/CollectionManager";

export default function Page() {
  return (
    <CollectionManager
      collectionKey="services"
      title="Services"
      description="Manage service offerings and their public pages."
      extraFields={[]}
    />
  );
}
