import { introVideo as v } from "@/content/video";

/**
 * The /about intro video. Native <video>, no player library: `preload="none"`
 * so the 1.9 MB file is fetched only when someone presses play, and the poster
 * holds the layout so nothing shifts. The transcript is real page text (a
 * closed <details> still ships its contents in the HTML), which is what lets
 * search and answer engines read what the video says.
 */
export default function IntroVideo() {
  return (
    <figure>
      <video
        controls
        playsInline
        preload="none"
        poster={v.poster}
        width={v.width}
        height={v.height}
        className="media aspect-video h-auto w-full border border-rule"
        aria-label={v.title}
      >
        <source src={v.src} type="video/mp4" />
      </video>
      <figcaption className="mt-3 text-small text-muted">
        <details>
          <summary className="cursor-pointer">Transcript</summary>
          <div className="mt-3 space-y-2 text-ink-2">
            {v.transcript.map((line) => (
              <p key={line.slice(0, 24)}>{line}</p>
            ))}
          </div>
        </details>
      </figcaption>
    </figure>
  );
}
