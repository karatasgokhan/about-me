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
    more: string;
    entries: Record<EntryId, EntryCopy>;
  };
  projects: {
    heading: string;
    status: Record<ProjectStatus, string>;
    /** Shown instead of links while a project is private */
    privateNote: string;
    source: string;
    live: string;
    /** Shown while the project list is empty. */
    soon: string;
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
    body: "Software developer, {years} years in. Frontend first, with NestJS on the backend when a product needs the whole stack. I started on agency sites, moved on to internal software for customs and logistics, and now work on large-scale web products in telecom, where I was part of the team that moved a major app from Angular to React. Lately I also build with AI: RAG, local LLMs and agents.",
    personal: "I like to stay current, I still find the software world fascinating, and I enjoy meeting the people in it.",
    diffTitle: "How I leave a codebase",
    diff: [
      { before: "Angular", after: "React" },
      { before: "client-side rendering", after: "Next.js with SSR" },
      { before: "“it works on my machine”", after: "Jest, Cypress, Puppeteer" },
      { before: "writing every line by hand", after: "pairing with AI tools" },
    ],
    removed: "Removed:",
    added: "Added:",
  },
  career: {
    heading: "Experience",
    ongoing: "now",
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
        summary: "Done alongside full-time work, to put engineering depth under the day job.",
      },
      atez: {
        org: "ATEZ Yazılım Teknolojileri",
        role: "Frontend Developer",
        summary:
          "Internal web applications for a company that connects customs authorities, operators and logistics providers. Multi-language interfaces, with UI tests automated in Jest and Cypress.",
      },
      vodafone: {
        org: "Vodafone, via Kafein Technology Solutions",
        role: "Software Developer",
        summary:
          "Worked on moving a major project from Angular to React and built a new Next.js app on Vodafone's UI framework, with server-side rendering for faster loads and Jest unit tests behind it. I also build tools for Vodafone's teams end to end, with NestJS on the backend.",
      },
    },
  },
  projects: {
    heading: "Projects",
    status: { building: "building", live: "live", internal: "internal" },
    privateNote: "private repo",
    source: "Source",
    live: "Live",
    soon: "I'm building a few projects in private repos. Details on each will be here soon.",
  },
  skills: {
    heading: "Skills",
    items: [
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
      { title: "RAG, local LLMs and AI agents", where: "now" },
      { title: "AI-assisted development", where: "now" },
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
    body: "{years} yıldır yazılım geliştiriyorum. Ağırlıklı olarak frontend tarafında çalışıyorum; ürün uçtan uca bir çözüm gerektirdiğinde backend'de NestJS kullanıyorum. Kariyerime ajans projeleriyle başladım, ardından gümrük ve lojistik alanında kurum içi yazılımlar geliştirdim. Şu anda telekom sektöründe büyük ölçekli web ürünleri üzerinde çalışıyorum; bu süreçte büyük bir uygulamanın Angular'dan React'e taşınmasında görev aldım. Son dönemde yapay zekâyla da geliştiriyorum: RAG, yerel LLM'ler ve ajanlar.",
    personal: "Güncel kalmayı seviyorum, yazılım dünyasını hâlâ büyüleyici buluyorum ve bu dünyadaki insanlarla tanışmaktan keyif alıyorum.",
    diffTitle: "Bir kod tabanını nasıl bırakırım",
    diff: [
      { before: "Angular", after: "React" },
      { before: "istemci tarafı render", after: "Next.js ile SSR" },
      { before: "“bende çalışıyor”", after: "Jest, Cypress, Puppeteer" },
      { before: "her satırı elle yazmak", after: "yapay zekâ araçlarıyla çalışmak" },
    ],
    removed: "Çıkarılan:",
    added: "Eklenen:",
  },
  career: {
    heading: "Deneyim",
    ongoing: "şimdi",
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
        summary: "Tam zamanlı çalışırken tamamladım; günlük işin altına mühendislik derinliği koymak için.",
      },
      atez: {
        org: "ATEZ Yazılım Teknolojileri",
        role: "Frontend Developer",
        summary:
          "Gümrük idarelerini, operatörleri ve lojistik sağlayıcıları birbirine bağlayan bir şirket için kurum içi web uygulamaları. Çok dilli arayüzler, Jest ve Cypress ile otomatikleşen arayüz testleri.",
      },
      vodafone: {
        org: "Vodafone, Kafein Technology Solutions üzerinden",
        role: "Software Developer",
        summary:
          "Büyük bir projenin Angular'dan React'e taşınmasında geliştirme yaptım ve Vodafone'un UI framework'ü üzerinde yeni bir Next.js uygulaması geliştirdim: daha hızlı yükleme için SSR, arkasında Jest birim testleri. Ayrıca Vodafone ekiplerinin kullandığı araçları, backend'de NestJS ile uçtan uca geliştiriyorum.",
      },
    },
  },
  projects: {
    heading: "Projeler",
    status: { building: "geliştiriliyor", live: "yayında", internal: "kurum içi" },
    privateNote: "kapalı repo",
    source: "Kaynak",
    live: "Canlı",
    soon: "Şu anda kapalı repolarda birkaç proje üzerinde çalışıyorum. Ayrıntılar yakında burada olacak.",
  },
  skills: {
    heading: "Yetkinlikler",
    items: [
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
      { title: "RAG, yerel LLM'ler ve AI ajanları", where: "şimdi" },
      { title: "Yapay zekâ destekli geliştirme", where: "şimdi" },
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
