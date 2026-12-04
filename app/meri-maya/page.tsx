import type { Metadata } from "next";
import MeriMayaClient from "./MeriMayaClient";

export const metadata: Metadata = {
  title: "Meri Maya",
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
      nosnippet: true,
    },
  },
};

export default function MeriMayaPage() {
  return <MeriMayaClient />;
}
