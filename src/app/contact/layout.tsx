import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Abdul Hannan about an automation project or a development role.",
  alternates: { canonical: "/contact" },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
