import { OG_SIZE, ogCard } from "@/lib/og";

export const alt = "House Affair: real estate consultants and builders in Palam Vihar, Gurugram";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return ogCard({ eyebrow: "Buy · Sell · Build · Consult", title: "Trusted real estate consultants and builders in Palam Vihar, Gurugram" });
}
