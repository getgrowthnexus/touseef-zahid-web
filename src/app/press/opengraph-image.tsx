import { ogCard, ogSize } from "@/lib/ogCard";
import { site } from "@/lib/tokens";

export const alt = `Press kit & bio — ${site.name}, ${site.role}`;
export const size = ogSize;
export const contentType = "image/png";

export default function OpengraphImage() {
  return ogCard("Press kit & bio");
}
