import Image from "next/image";
import { site } from "@/lib/tokens";
import { now } from "@/content/now";
import { statement } from "@/content/about";

/**
 * The page opening: a small portrait and the "now" pill, the name as the one
 * <h1>, the About statement as the line that says who this is, then role ·
 * location. Server component, zero JS.
 */
export default function Intro() {
  return (
    <section className="page section pt-[clamp(2.5rem,7vw,6rem)]">
      <div className="max-w-measure">
        <div className="flex flex-wrap items-center gap-4">
          <Image
            src={site.portraitCrop}
            alt="Portrait of Touseef Zahid"
            width={64}
            height={64}
            priority
            className="size-16 rounded-full object-cover object-[50%_20%] grayscale"
          />
          <p className="pill">{now.building}</p>
        </div>
        <h1 className="mt-8 text-d1">{site.name}</h1>
        <p className="mt-6 max-w-[34ch] text-lead text-ink-2">{statement}</p>
        <p className="mt-4 text-small text-muted">
          {site.role} <span aria-hidden="true">·</span> {site.location}
        </p>
      </div>
    </section>
  );
}
