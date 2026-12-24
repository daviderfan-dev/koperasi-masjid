import { client } from "./client";

export interface ManagementMember {
  name: string;
  role: string;
}

export interface ManagementData {
  title?: string;
  subtitle?: string;
  pengurus?: ManagementMember[];
  pengawas?: ManagementMember[];
}

export async function getManagementData(): Promise<ManagementData | null> {
  return client.fetch(
    `*[_type == "managementSection" && _id == "managementSection"][0]{
      title,
      subtitle,
      pengurus[]{ name, role },
      pengawas[]{ name, role }
    }`,
    {},
    { next: { revalidate: 60 } }
  );
}