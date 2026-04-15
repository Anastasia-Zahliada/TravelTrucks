import type { Metadata } from "next";
import { CatalogPage } from "@/components/catalog/catalog-page";

export const metadata: Metadata = {
  title: "Catalog",
  description: "Browse all available TravelTrucks campers.",
};

export default function Catalog() {
  return <CatalogPage />;
}
