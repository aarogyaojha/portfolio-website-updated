import type { Metadata } from "next";
import MayaClient from "./MayaClient";

export const metadata: Metadata = {
  title: "Love letter portrait",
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

export default function MayaPage() {
  return <MayaClient />;
}
