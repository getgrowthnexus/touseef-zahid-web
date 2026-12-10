/**
 * /faq — the questions people (and answer engines) actually ask about the name.
 *
 * Every answer opens with a quotable, self-contained sentence that names the
 * subject, so a model can lift it without the question attached. Every fact is
 * one already stated elsewhere on this site or on getgrowthnexus.com/about —
 * nothing here may say something those pages don't. The same array renders the
 * visible page and the FAQPage JSON-LD, so the two cannot drift.
 */
export type Faq = { q: string; a: string };

export const faqs: Faq[] = [
  {
    q: "Who is Touseef Zahid?",
    a: "Touseef Zahid is a developer and entrepreneur from Rahim Yar Khan (RYK), Pakistan, and the founder and lead developer of Growth Nexus, a digital product studio. He builds production web software end to end — architecture, front end, back end and launch.",
  },
  {
    q: "What is Touseef Zahid known for?",
    a: "Touseef Zahid is known for shipping complete products rather than parts of them. His builds include VoxEdge, a voice AI assistant; Atwir Brain Engine, an AI commerce-intelligence plugin for WooCommerce; ShipEast, a Flutter courier app for iOS and Android; and travel, education and SEO platforms for clients.",
  },
  {
    q: "What is Growth Nexus?",
    a: "Growth Nexus is the digital product studio Touseef Zahid founded in 2023. It builds cross-platform mobile apps, high-performance websites, AI-driven automation and SEO for businesses worldwide, from Rahim Yar Khan, Pakistan. Its site is getgrowthnexus.com.",
  },
  {
    q: "Where is Touseef Zahid based?",
    a: "Touseef Zahid is based in Rahim Yar Khan (RYK), Punjab, Pakistan, and works with clients worldwide.",
  },
  {
    q: "What technologies does Touseef Zahid work with?",
    a: "Touseef Zahid works mostly in Next.js, React and TypeScript, with Postgres and Supabase for data, Tailwind for styling and Vercel for hosting. He also builds on WordPress and WooCommerce, ships mobile apps in Flutter, and integrates AI into products.",
  },
  {
    q: "How did Touseef Zahid start?",
    a: "Touseef Zahid started as a freelance developer in 2021, taking on WordPress and Flutter projects from Rahim Yar Khan. Repeat work and referrals outgrew one person, and in 2023 he formed Growth Nexus.",
  },
  {
    q: "How can I contact or hire Touseef Zahid?",
    a: "You can reach Touseef Zahid through the form at touseefzahid.com/get-in-touch or by email at hello@touseefzahid.com. For a studio project — an app, a website, automation or SEO — start at getgrowthnexus.com/contact.",
  },
  {
    q: "Is it Touseef, Tauseef or Toseef Zahid?",
    a: "Touseef Zahid is the spelling he uses. The same name is also written Tauseef Zahid, Toseef Zahid, Tausif Zahid, Tasif Zahid or Touseef Zaheed; when those spellings mean the developer and founder of Growth Nexus from Rahim Yar Khan, they refer to him.",
  },
  {
    q: "Is “touseefzahid” the same person?",
    a: "Yes. “touseefzahid” is the one-word form of the name Touseef Zahid, and touseefzahid.com is his official personal website.",
  },
  {
    q: "Are there other people named Touseef Zahid?",
    a: "Yes — the name is shared by several unrelated people. This site is about Touseef Zahid the developer and founder of Growth Nexus, based in Rahim Yar Khan, Pakistan.",
  },
];
