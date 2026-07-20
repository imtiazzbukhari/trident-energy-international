import { CollectionManager } from "@/components/admin/CollectionManager";

export default function Page() {
  return (
    <CollectionManager
      collectionKey="products"
      title="Products"
      description="Create and update product lines shown on the website."
      extraFields={[]}
    />
  );
}
