import { ogCard, ogSize } from "@/lib/ogCard";
import { site } from "@/lib/tokens";

export const alt = `Get in touch — ${site.name}, ${site.role}`;
export const size = ogSize;
export const contentType = "image/png";

export default function OpengraphImage() {
  return ogCard("Get in touch");
}
