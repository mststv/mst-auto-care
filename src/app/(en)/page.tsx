import type { Metadata } from "next";
import { HomePage } from "@/components/HomePage";

const title = "Paint Protection Film & Car Wraps in Bensalem, PA | MST Auto Wraps";
const description = "Clear & color paint protection film, vinyl car wraps, commercial wraps, window tint and detailing in Bensalem, PA, serving Bucks County, Philadelphia & the Main Line. Free estimates.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/", languages: { en: "/", ru: "/ru/", "x-default": "/" } },
  openGraph: { title, description, url: "/", locale: "en_US", alternateLocale: ["ru_RU"] },
  twitter: { title, description },
};

export default function Home() {
  return <HomePage locale="en" />;
}
