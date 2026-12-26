import type { EntryId, Locale } from "./profile";
import type { ProjectStatus } from "./projects";

type EntryCopy = {
  org: string;
  role: string;
  summary: string;
};

export type Dictionary = {
  meta: { title: string; description: string };
  skip: string;
  masthead: { role: string; place: string; language: string };
  nav: string;
  theme: { toLight: string; toDark: string };
  intro: {
    /** One line, set in the serif italic. Wrap one word in *asterisks* to underline it. */
    tagline: string;
  };
  about: {
    heading: string;
    /** {years} is replaced with whole years since the first job. */
    body: string;
    /** A short personal note under the intro. */
    personal: string;
    diffTitle: string;
    diff: { before: string; after: string }[];
    removed: string;
    added: string;
  };
  career: {
    heading: string;
    ongoing: string;
    /** Shown in place of an end date for an entry on hold */
    paused: string;
    more: string;
    entries: Record<EntryId, EntryCopy>;
  };
  projects: {
    heading: string;
    /** One line under the page title, and the page's meta description. */
    intro: string;
    all: string;
    status: Record<ProjectStatus, string>;
    /** Shown instead of links while a project is private */
    privateNote: string;
    source: string;
    live: string;
    article: string;
    /** Shown while the project list is empty. */
    soon: string;
  };
  blog: {
    heading: string;
    /** One line under the page title, and the page's meta description. */
    intro: string;
    /** Shown on the list page while there are no posts. */
    empty: string;
    all: string;
    filter: string;
    allTags: string;
    /** {n} is replaced with whole minutes. */
    readingTime: string;
    updated: string;
    draft: string;
    toc: string;
    /** The box on a post that has a demo */
    demo: {
      /** {title} is replaced with the project's title. */
      heading: string;
      body: string;
      open: string;
      code: string;
    };
    sources: string;
    more: string;
    newer: string;
    older: string;
  };
  skills: {
    heading: string;
    /** What I have done on a real product, and where. */
    items: { title: string; where: string }[];
  };
  contact: {
    heading: string;
    body: string;
    email: string;
    footer: string;
  };
};

const en: Dictionary = {
  meta: {
    title: "Gökhan Karataş, Full-Stack & AI Engineer",
    description:
      "Full-stack and AI engineer, working across agency, product and enterprise teams since 2018. React, Next.js, NestJS and TypeScript; RAG, local LLMs and AI agents; web performance, migrations and test automation.",
  },
  skip: "Skip to content",
  masthead: { role: "Full-Stack & AI Engineer", place: "Türkiye", language: "Language" },
  nav: "Sections",
  theme: { toLight: "Switch to light theme", toDark: "Switch to dark theme" },
  intro: { tagline: "I make frontends *faster*, and harder to break." },
  about: {
    heading: "About",
    body: "Software developer, {years} years in. Frontend first, with NestJS on the backend when a product needs the whole stack. I started on agency sites, moved on to internal software for customs and logistics, and now build internal platforms for Vodafone Türkiye end to end, among them an AI search visibility (GEO) platform and a real user monitoring (RUM) platform. I care about web performance, and I use local LLMs, RAG and agentic workflows in real projects.",
    personal: "I like to stay current, I still find the software world fascinating, and I enjoy meeting the people in it.",
    diffTitle: "How I leave a codebase",
    diff: [
      { before: "Angular", after: "React" },
      { before: "client-side rendering", after: "Next.js with SSR" },
      { before: "“it works on my machine”", after: "Jest, Cypress, Puppeteer" },
      { before: "guessing at performance", after: "real user monitoring" },
      { before: "writing every line by hand", after: "pairing with AI tools" },
    ],
    removed: "Removed:",
    added: "Added:",
  },
  career: {
    heading: "Experience",
    ongoing: "now",
    paused: "on hold",
    more: "Full record on LinkedIn",
    entries: {
      bsc: {
        org: "Bilecik Şeyh Edebali Üniversitesi",
        role: "BSc, Management Information Systems",
        summary:
          "Where the business side comes from: information systems, plus the computer club and the rock music society.",
      },
      gulenayva: {
        org: "Gülenayva İnteraktif Medya Ajansı",
        role: "Frontend Developer",
        summary:
          "Where I learned the craft. Responsive, cross-browser client sites, CSS animation, and lazy-loaded WebP images to help SEO and speed.",
      },
      msc: {
        org: "İstanbul Ticaret Üniversitesi",
        role: "MSc, Computer Engineering",
        summary:
          "Started alongside full-time work. Coursework is complete; enrolment is on hold at the thesis stage (topic: steganography).",
      },
      atez: {
        org: "ATEZ Yazılım Teknolojileri",
        role: "Frontend Developer",
        summary:
          "Internal web applications for a company that connects customs authorities, operators and logistics providers. Data-heavy, multi-language interfaces on Tailwind CSS, Ant Design and IBM Carbon, with UI tests automated in Jest, Cypress and Puppeteer.",
      },
      vodafone: {
        org: "Vodafone, via Kafein Technology Solutions",
        role: "Software Developer",
        summary:
          "Built an internal AI search visibility (GEO) platform that tracks how the brand shows up in ChatGPT, Gemini, Perplexity and Claude, scoring reference rate and share of voice with LLM-as-judge. Built a real user monitoring (RUM) platform: vanilla JS sensors collect Core Web Vitals, NestJS, TimescaleDB and Redis store them, and a local LLM (Ollama) or LiteLLM turns them into insights. Also: a Next.js app with SSR on Vodafone's UI framework, the Angular to React migration, a highlight and guided-tour engine with a no-code builder for Adobe Target, NestJS internal tools, and a staged roadmap for measuring AI-assisted coding across teams.",
      },
    },
  },
  projects: {
    heading: "Projects",
    intro: "Side projects, and small demos that try out ideas from the blog.",
    all: "All projects",
    status: { building: "building", live: "live", internal: "internal" },
    privateNote: "private repo",
    source: "Source",
    live: "Live",
    article: "Article",
    soon: "I'm building a few projects in private repos. Details on each will be here soon.",
  },
  blog: {
    heading: "Blog",
    intro: "Notes on AI, security, data breaches, GEO and performance.",
    empty: "The first post is on its way.",
    all: "All posts",
    filter: "Filter by topic",
    allTags: "All",
    readingTime: "{n} min read",
    updated: "updated",
    draft: "draft",
    toc: "Contents",
    demo: {
      heading: "Demo: {title}",
      body: "This post has a working demo.",
      open: "Open the demo",
      code: "Code on GitHub",
    },
    sources: "Sources",
    more: "More posts",
    newer: "Newer",
    older: "Older",
  },
  skills: {
    heading: "Skills",
    items: [
      { title: "AI search visibility (GEO) with LLM-as-judge", where: "Vodafone" },
      { title: "Real user monitoring and Core Web Vitals", where: "Vodafone" },
      { title: "No-code guided tours for Adobe Target", where: "Vodafone" },
      { title: "Migrating a major Angular app to React", where: "Vodafone" },
      { title: "Server-side rendering with Next.js", where: "Vodafone" },
      { title: "Image performance with lazy-loaded WebP", where: "Gülenayva" },
      { title: "Unit testing with Jest", where: "Vodafone, ATEZ" },
      { title: "UI test automation with Cypress and Puppeteer", where: "ATEZ" },
      { title: "Styling with styled-components, Tailwind CSS and Sass", where: "all teams" },
      { title: "Building on Ant Design and Carbon", where: "ATEZ" },
      { title: "Multi-language products with i18n", where: "ATEZ" },
      { title: "APIs with NestJS", where: "Vodafone, personal" },
      { title: "Full-stack delivery, end to end", where: "Vodafone, personal" },
      { title: "Local LLMs (Ollama), RAG and agentic workflows", where: "Vodafone, personal" },
      { title: "Accessibility (WCAG 2.1 AA) and SEO auditing", where: "personal" },
      { title: "Rolling out AI-assisted coding across teams", where: "Vodafone" },
    ],
  },
  contact: {
    heading: "Contact",
    body: "The full history is on LinkedIn. For anything else, write to me.",
    email: "Email",
    footer: "Built with Next.js.",
  },
};

const tr: Dictionary = {
  meta: {
    title: "Gökhan Karataş, Full-Stack & AI Engineer",
    description:
      "2018'den beri ajans, ürün ve kurumsal ekiplerde çalışan full stack ve yapay zekâ mühendisi. React, Next.js, NestJS ve TypeScript; RAG, yerel LLM'ler ve AI ajanları; web performansı, migrasyon ve test otomasyonu.",
  },
  skip: "İçeriğe geç",
  masthead: { role: "Full-Stack & AI Engineer", place: "Türkiye", language: "Dil" },
  nav: "Bölümler",
  theme: { toLight: "Açık temaya geç", toDark: "Koyu temaya geç" },
  intro: { tagline: "Arayüzleri *hızlandırıyor*, kırılmalarını zorlaştırıyorum." },
  about: {
    heading: "Hakkımda",
    body: "{years} yıldır yazılım geliştiriyorum. Ağırlıklı olarak frontend tarafında çalışıyorum; ürün uçtan uca bir çözüm gerektirdiğinde backend'de NestJS kullanıyorum. Kariyerime ajans projeleriyle başladım, ardından gümrük ve lojistik alanında kurum içi yazılımlar geliştirdim. Şu anda Vodafone Türkiye için, aralarında bir AI Search Visibility (GEO) platformu ve bir Real User Monitoring (RUM) platformu olan iç platformları uçtan uca geliştiriyorum. Web performansına odaklanıyorum; yerel LLM'leri, RAG'i ve agentic workflow'ları gerçek projelerde kullanıyorum.",
    personal: "Güncel kalmayı seviyorum, yazılım dünyasını hâlâ büyüleyici buluyorum ve bu dünyadaki insanlarla tanışmaktan keyif alıyorum.",
    diffTitle: "Bir kod tabanını nasıl bırakırım",
    diff: [
      { before: "Angular", after: "React" },
      { before: "istemci tarafı render", after: "Next.js ile SSR" },
      { before: "“bende çalışıyor”", after: "Jest, Cypress, Puppeteer" },
      { before: "performansı tahmin etmek", after: "gerçek kullanıcı ölçümü" },
      { before: "her satırı elle yazmak", after: "yapay zekâ araçlarıyla çalışmak" },
    ],
    removed: "Çıkarılan:",
    added: "Eklenen:",
  },
  career: {
    heading: "Deneyim",
    ongoing: "şimdi",
    paused: "kayıt donduruldu",
    more: "Tüm kayıt LinkedIn'de",
    entries: {
      bsc: {
        org: "Bilecik Şeyh Edebali Üniversitesi",
        role: "Lisans, Yönetim Bilişim Sistemleri",
        summary:
          "İş tarafını buradan aldım: bilişim sistemleri, yanında bilgisayar kulübü ve rock müzik topluluğu.",
      },
      gulenayva: {
        org: "Gülenayva İnteraktif Medya Ajansı",
        role: "Frontend Developer",
        summary:
          "Zanaatı burada öğrendim. Responsive ve tarayıcılar arası uyumlu müşteri siteleri, CSS animasyonları, SEO ve hız için lazy-load edilen WebP görseller.",
      },
      msc: {
        org: "İstanbul Ticaret Üniversitesi",
        role: "Yüksek Lisans, Bilgisayar Mühendisliği",
        summary:
          "Tam zamanlı çalışırken başladım. Dersleri tamamladım; tez aşamasında kaydımı dondurdum (konu: steganografi).",
      },
      atez: {
        org: "ATEZ Yazılım Teknolojileri",
        role: "Frontend Developer",
        summary:
          "Gümrük idarelerini, operatörleri ve lojistik sağlayıcıları birbirine bağlayan bir şirket için kurum içi web uygulamaları. Tailwind CSS, Ant Design ve IBM Carbon ile yoğun veri içeren, çok dilli arayüzler; Jest, Cypress ve Puppeteer ile otomatikleşen arayüz testleri.",
      },
      vodafone: {
        org: "Vodafone, Kafein Technology Solutions üzerinden",
        role: "Software Developer",
        summary:
          "Markanın ChatGPT, Gemini, Perplexity ve Claude'daki görünürlüğünü takip eden, reference rate ve share of voice'u LLM-as-judge ile ölçen kurum içi AI Search Visibility (GEO) platformunu geliştirdim. Vanilla JS sensörleriyle Core Web Vitals toplayan, NestJS, TimescaleDB ve Redis üzerinde çalışan, yerel LLM (Ollama) veya LiteLLM ile içgörü üreten Real User Monitoring (RUM) platformunu geliştirdim. Ayrıca: Vodafone'un UI framework'ü üzerinde SSR'lı bir Next.js uygulaması, Angular'dan React'e geçiş, Adobe Target için no-code builder içeren highlight ve guided tour altyapısı, NestJS ile iç araçlar ve ekiplerde AI destekli kod kullanımını ölçmek için aşamalı bir yol haritası.",
      },
    },
  },
  projects: {
    heading: "Projeler",
    intro: "Kişisel projelerim ve blogdaki fikirleri denediğim küçük demolar.",
    all: "Tüm projeler",
    status: { building: "geliştiriliyor", live: "yayında", internal: "kurum içi" },
    privateNote: "kapalı repo",
    source: "Kaynak",
    live: "Canlı",
    article: "Yazı",
    soon: "Şu anda kapalı repolarda birkaç proje üzerinde çalışıyorum. Ayrıntılar yakında burada olacak.",
  },
  blog: {
    heading: "Blog",
    intro: "Yapay zeka, güvenlik, veri ihlalleri, GEO ve performans üzerine notlar.",
    empty: "İlk yazı yolda.",
    all: "Tüm yazılar",
    filter: "Konuya göre filtrele",
    allTags: "Tümü",
    readingTime: "{n} dk okuma",
    updated: "güncellendi",
    draft: "taslak",
    toc: "İçindekiler",
    demo: {
      heading: "Demo: {title}",
      body: "Bu yazının çalışan bir demosu var.",
      open: "Demoyu aç",
      code: "Kodu GitHub'da",
    },
    sources: "Kaynaklar",
    more: "Diğer yazılar",
    newer: "Sonraki",
    older: "Önceki",
  },
  skills: {
    heading: "Yetkinlikler",
    items: [
      { title: "LLM-as-judge ile AI arama görünürlüğü (GEO)", where: "Vodafone" },
      { title: "Real user monitoring ve Core Web Vitals", where: "Vodafone" },
      { title: "Adobe Target için no-code guided tour'lar", where: "Vodafone" },
      { title: "Büyük bir Angular uygulamasını React'e taşıma", where: "Vodafone" },
      { title: "Next.js ile sunucu tarafı render", where: "Vodafone" },
      { title: "Lazy-load edilen WebP ile görsel performansı", where: "Gülenayva" },
      { title: "Jest ile birim testleri", where: "Vodafone, ATEZ" },
      { title: "Cypress ve Puppeteer ile arayüz test otomasyonu", where: "ATEZ" },
      { title: "styled-components, Tailwind CSS ve Sass ile stil", where: "tüm ekipler" },
      { title: "Ant Design ve Carbon üzerine arayüz geliştirme", where: "ATEZ" },
      { title: "i18n ile çok dilli ürünler", where: "ATEZ" },
      { title: "NestJS ile API geliştirme", where: "Vodafone, kişisel" },
      { title: "Uçtan uca full stack teslimat", where: "Vodafone, kişisel" },
      { title: "Yerel LLM (Ollama), RAG ve agentic workflow'lar", where: "Vodafone, kişisel" },
      { title: "Erişilebilirlik (WCAG 2.1 AA) ve SEO denetimi", where: "kişisel" },
      { title: "Ekiplerde AI destekli kodlamayı yaygınlaştırma", where: "Vodafone" },
    ],
  },
  contact: {
    heading: "İletişim",
    body: "Tüm geçmiş LinkedIn'de. Geri kalan her şey için bana yaz.",
    email: "E-posta",
    footer: "Next.js ile yapıldı.",
  },
};

const dictionaries: Record<Locale, Dictionary> = { en, tr };

export const getDictionary = (locale: Locale): Dictionary => dictionaries[locale];
