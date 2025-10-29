import type { Metadata } from "next";
import { generateProviderMetadata } from "@/lib/metadata";
import ClientPage from "./dalia-khan-client";

export const metadata: Metadata = generateProviderMetadata(
  "dalia-khan-bayonne-nj-dentist",
  "/Images/Team/Dalia Khan.webp"
);

export default function Page() {
  return <ClientPage />;
}
