import { CollectionManager } from "@/components/admin/CollectionManager";

export default function Page() {
  return (
    <CollectionManager
      collectionKey="projects"
      title="Projects"
      description="Case studies and project highlights."
      extraFields={[
  {
    "key": "client",
    "label": "Client"
  },
  {
    "key": "location",
    "label": "Location"
  },
  {
    "key": "year",
    "label": "Year"
  },
  {
    "key": "outcome",
    "label": "Outcome",
    "type": "textarea"
  }
]}
    />
  );
}
