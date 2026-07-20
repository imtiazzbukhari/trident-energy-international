import { CollectionManager } from "@/components/admin/CollectionManager";

export default function Page() {
  return (
    <CollectionManager
      collectionKey="solutions"
      title="Solutions"
      description="Manage solution pages and portfolio entries."
      extraFields={[]}
    />
  );
}
