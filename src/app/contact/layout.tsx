import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Hire an AI Automation Systems Expert",
  description:
    "Hire Abdul Hannan to design and automate your med spa's lead capture, booking, reminders and follow-up. Tell me what to automate and get a plan.",
  alternates: { canonical: "/contact" },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
