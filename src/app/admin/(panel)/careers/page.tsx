import { CollectionManager } from "@/components/admin/CollectionManager";

export default function Page() {
  return (
    <CollectionManager
      collectionKey="careers"
      title="Careers"
      description="Open roles and career listings."
      extraFields={[
  {
    "key": "location",
    "label": "Location"
  },
  {
    "key": "department",
    "label": "Department"
  },
  {
    "key": "type",
    "label": "Employment type"
  },
  {
    "key": "applyUrl",
    "label": "Apply URL"
  }
]}
    />
  );
}
