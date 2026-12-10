import { ogCard, ogSize } from "@/lib/ogCard";
import { site } from "@/lib/tokens";

export const alt = `Who is Touseef Zahid? — ${site.name}, ${site.role}`;
export const size = ogSize;
export const contentType = "image/png";

export default function OpengraphImage() {
  return ogCard("Who is Touseef Zahid?");
}
