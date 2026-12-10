# Intro video source (Remotion)

Renders `public/video/touseef-zahid-intro*.mp4`, the poster, and the four
graphics in `public/img/touseef-zahid-{entrepreneur-lead-developer,founder-growth-nexus,career-timeline,tech-stack}.webp`.

This folder is its own project: its dependencies are not the site's, and the
site's build and typecheck skip it. Remotion is free for individuals and teams
of up to three people.

```bash
cd tools/video && npm install
mkdir -p public && cp ../../public/img/touseef-zahid-portrait-crop.jpg ../../public/img/touseef-zahid-*.webp public/
npx remotion studio                                   # preview
npx remotion render TouseefZahidIntro out/touseef-zahid-intro.mp4 --codec=h264 --crf=26 --muted
npx remotion render TouseefZahidIntroVertical out/touseef-zahid-intro-vertical.mp4 --codec=h264 --crf=26 --muted
npx remotion still TouseefZahidIntro out/poster.jpg --frame=60
npx remotion render TouseefZahidIntroCard out/g --frames=60,175,325,790 --image-format=png
```

Every word on screen is a fact already on the site. If the facts change, change
them in `src/Scenes.tsx` and `src/content/video.ts` (the transcript) together.
