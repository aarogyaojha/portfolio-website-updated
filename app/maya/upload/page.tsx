import type { Metadata } from "next";
import MayaClient from "../MayaClient";

export const metadata: Metadata = {
  title: "Upload Portrait · Maya",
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

export default function MayaUploadPage() {
  return <MayaClient allowUpload />;
}
