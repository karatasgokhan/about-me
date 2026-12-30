import type { Locale } from "./profile";

export type Localized<T> = Record<Locale, T>;

export type ProjectStatus = "building" | "live" | "internal";

export type Project = {
  id: string;
  /** Private projects never render links, even if the URLs are filled in. */
  visibility: "private" | "public";
  status: ProjectStatus;
  title: Localized<string>;
  /** One short paragraph: what hurts without this project. */
  problem: Localized<string>;
  /** Two to four bullet points on how it is built. */
  architecture: Localized<string[]>;
  stack: string[];
  repoUrl?: string;
  liveUrl?: string;
  /** Slug of the blog post about it. Links the two: the entry to the post once it is published, and the post to the demo. */
  post?: string;
  /** Screenshot at public/projects/<id>.webp. Shown as a 4:3 crop from the top. */
  screenshot?: { alt: Localized<string> };
};

/**
 * Shown in this order on the projects page, public projects first; the home
 * page shows the first three. While the list is empty both show a short
 * "coming soon" note instead.
 *
 * To open a project up later: set `visibility: "public"` and add `repoUrl`
 * and/or `liveUrl`. The "Source" and "Live" links appear on their own.
 */
export const projects: Project[] = [
  {
    id: "how-many-more",
    visibility: "public",
    status: "live",
    title: { en: "How many more", tr: "How many more" },
    problem: {
      en: "An internal AI assistant is often opened to more people by date or usage rate, even when nobody has time to look into its wrong answers. This small demo tries out an idea: it works out the size of the next group from how many wrong answers the team can look into and reply to in a week.",
      tr: "Kurum içi yapay zeka asistanları çoğu zaman takvime ya da kullanım oranına bakılarak daha çok kişiye açılıyor, yanlış cevaplara bakacak zaman olmasa bile. Bu küçük demo bir fikri deniyor: Sonraki grubun büyüklüğünü, ekibin haftada kaç yanlış cevabı inceleyip dönüş yapabildiğinden hesaplıyor.",
    },
    architecture: {
      en: [
        "A SQL query (SQLite) counts one week of answers, reports and randomly read samples, and calculates the limit.",
        "Python decides whether that number can be used. A week without reports does not count as permission to grow.",
        "The page runs the same Python and SQL in the browser with Pyodide, so there is no server and nothing typed leaves the page. The sample data is fictional.",
      ],
      tr: [
        "Bir SQL sorgusu (SQLite) bir haftanın cevaplarını, bildirimlerini ve rastgele okunan örneklerini sayıp sınırı hesaplıyor.",
        "Bu sayının kullanılıp kullanılamayacağına Python karar veriyor. Bildirim gelmeyen hafta, büyüme izni sayılmıyor.",
        "Sayfa aynı Python ve SQL kodunu Pyodide ile tarayıcıda çalıştırıyor; sunucu yok ve yazılan sayılar sayfadan çıkmıyor. Örnek veriler kurgu.",
      ],
    },
    stack: ["Python", "SQL", "SQLite", "Pyodide"],
    repoUrl: "https://github.com/karatasgokhan/how-many-more",
    liveUrl: "https://karatasgokhan.github.io/how-many-more/",
    post: "enterprise-ai-trust",
    screenshot: {
      alt: {
        en: "The calculator page: the numbers of a fictional week on the left, and on the right the largest group the team can look after, 52 people, with a note that reports alone would have allowed 280.",
        tr: "Hesaplayıcı sayfası: solda kurgu bir haftanın sayıları, sağda ekibin ilgilenebileceği en büyük grup olan 52 kişi ve yalnız bildirimlere bakılsaydı 280 kişiye izin verileceği notu.",
      },
    },
  },
  {
    id: "seen-or-not",
    visibility: "public",
    status: "live",
    title: { en: "Seen or not", tr: "Seen or not" },
    problem: {
      en: "AI support chats can count a silent user as resolved, even one who left before the answer appeared. This small demo tries out an idea: silence counts as resolved only if the answer was seen on screen. It shows both rates side by side.",
      tr: "Yapay zeka destek sohbetlerinde sessiz kalan kullanıcının sorunu çözülmüş sayılabiliyor, kullanıcı cevap gelmeden çıkmış olsa bile. Bu küçük demo bir fikri deniyor: Sessizlik, ancak cevap ekranda görüldüyse çözüm sayılıyor. İki oranı yan yana gösteriyor.",
    },
    architecture: {
      en: [
        "The browser side (TypeScript) checks whether the page and the answer were visible, and whether the whole answer stayed on screen long enough to read.",
        "An optional Python server (FastAPI) streams the answers and keeps only timings and outcomes, never the message text.",
        "The answers are prepared texts by default. With the server running, a local Ollama model can write them.",
      ],
      tr: [
        "Tarayıcı tarafı (TypeScript), sayfanın ve cevabın görünür olup olmadığına ve cevabın tamamının okunacak kadar ekranda kalıp kalmadığına bakıyor.",
        "İsteğe bağlı Python sunucusu (FastAPI) cevapları parça parça gönderiyor; mesaj metnini değil, yalnızca süreleri ve sonucu tutuyor.",
        "Cevaplar varsayılan olarak hazır metinler. Sunucu çalışırken bunları yerel bir Ollama modeli de yazabiliyor.",
      ],
    },
    stack: ["TypeScript", "Python", "FastAPI", "Vite", "Ollama"],
    repoUrl: "https://github.com/karatasgokhan/seen-or-not",
    liveUrl: "https://karatasgokhan.github.io/seen-or-not/",
    post: "ai-chat-latency",
    screenshot: {
      alt: {
        en: "The demo page: a support chat on the left, and on the right the resolution rate counted the usual way (100%) and counting only answers that were seen (50%).",
        tr: "Demo sayfası: solda destek sohbeti, sağda alışılmış yöntemle (%100) ve yalnızca görülen cevaplar sayılarak (%50) hesaplanan çözüm oranı.",
      },
    },
  },
  {
    id: "a11y-seo-auditor",
    visibility: "private",
    status: "building",
    title: { en: "AI A11y & SEO Auditor", tr: "AI A11y & SEO Auditor" },
    problem: {
      en: "Accessibility and SEO scanners list hundreds of findings but rarely say what to fix first, or how, in a given project. This one explains each finding and grounds the fix in the project's own docs.",
      tr: "Erişilebilirlik ve SEO tarayıcıları yüzlerce bulgu listeliyor ama bir projede önce neyin, nasıl düzeltileceğini pek söylemiyor. Bu araç her bulguyu açıklıyor ve çözümü projenin kendi dokümanlarına dayandırıyor.",
    },
    architecture: {
      en: [
        "An SDK scans the live DOM with axe-core against WCAG 2.1 AA, alongside SEO checks.",
        "A local LLM (Ollama) interprets the findings.",
        "A RAG pipeline (Ollama embeddings, pgvector) grounds each suggestion in the project's docs.",
      ],
      tr: [
        "Bir SDK, canlı DOM'u axe-core ile WCAG 2.1 AA'ya göre tarıyor; yanında SEO kontrolleri var.",
        "Bulguları yerel bir LLM (Ollama) yorumluyor.",
        "RAG pipeline'ı (Ollama embeddings, pgvector) her öneriyi projenin dokümanlarına dayandırıyor.",
      ],
    },
    stack: ["Next.js", "Ollama", "pgvector", "axe-core", "RAG"],
  },
];

export const projectLinks = (project: Project) =>
  project.visibility === "public"
    ? { repoUrl: project.repoUrl, liveUrl: project.liveUrl }
    : { repoUrl: undefined, liveUrl: undefined };
