import type { Metadata } from "next";
import MeriMayaClient from "./MeriMayaClient";

export const metadata: Metadata = {
  title: "Meri Maya",
  robots: {
    index: false,
    follow: false,
  },
};

export default function MeriMayaPage() {
  return <MeriMayaClient />;
}
