import type { Metadata } from "next";
import HomeClient from "@/components/HomeClient";

export const metadata: Metadata = {
  title: "Professional Drone Photography & Aerial Cinematography",
};

export default function HomePage() {
  return <HomeClient />;
}
