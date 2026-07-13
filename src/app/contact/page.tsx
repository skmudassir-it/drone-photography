import type { Metadata } from "next";
import ContactClient from "@/components/ContactClient";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get a free quote for drone photography services. We serve the San Francisco Bay Area. Response within 2 hours.",
};

export default function ContactPage() {
  return <ContactClient />;
}
