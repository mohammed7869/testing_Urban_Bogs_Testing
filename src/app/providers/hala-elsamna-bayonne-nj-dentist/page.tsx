import type { Metadata } from "next";
import { generateProviderMetadata } from "@/lib/metadata";
import ClientPage from "./hala-elsamna-client";

export const metadata: Metadata = generateProviderMetadata(
  "hala-elsamna-bayonne-nj-dentist",
  "/Images/Team/Hala Elsamna.webp"
);

export default function Page() {
  return <ClientPage />;
}
