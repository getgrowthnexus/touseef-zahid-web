#!/usr/bin/env node
/**
 * Tells IndexNow (Bing, Yandex, Seznam, Naver — and through Bing, ChatGPT
 * search and Copilot) that the site's pages changed, so they recrawl in hours
 * instead of weeks. Run it after a deploy that changes content:
 *
 *   node scripts/indexnow.mjs
 *
 * It reads every <loc> from the live sitemap. The key is public by design: the
 * file public/<key>.txt proves the site owns it; it grants nothing else.
 */
const HOST = "www.touseefzahid.com";
const KEY = "e0f33585f8725ca388e4eab62566bf8c";

const xml = await (await fetch(`https://${HOST}/sitemap.xml`)).text();
const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)]
  .map((m) => m[1])
  .filter((u) => !/\.(jpe?g|png|webp)$/i.test(u));

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({
    host: HOST,
    key: KEY,
    keyLocation: `https://${HOST}/${KEY}.txt`,
    urlList,
  }),
});
console.log(`IndexNow: ${res.status} for ${urlList.length} URLs`);
if (res.status >= 300) process.exit(1);
