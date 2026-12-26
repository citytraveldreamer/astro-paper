import { defineAstroPaperConfig } from "./src/types/config";

export default defineAstroPaperConfig({
  site: {
    url: "https://new.citytraveldreamer.com/",
    title: "都市遊魂",
    description:
      "躲在相機背後的安靜觀察者，用鏡頭記錄不擁擠的都會質感、品味角落與慢活旅居足跡。",
    author: "都市遊魂",
    profile: "https://work.citytraveldreamer.com/",
    ogImage: "default-og.jpg",
    lang: "zh-HK",
    timezone: "Asia/Hong_Kong",
    dir: "ltr",
    googleVerification: "6_kQEovU3op9VLk71G86UyMzA1xsfvq4kPXMJbDrCjw",
  },
  posts: {
    perPage: 6,
    perIndex: 5, // 1 篇全寬頭條 + 下方 2x2 共 4 篇雜誌卡片（日後文章變多可改 7）
    scheduledPostMargin: 15 * 60 * 1000,
  },
  features: {
    lightAndDarkMode: false, // 隱藏深淺色切換鈕，全站統一暖紙白編輯部視覺
    dynamicOgImage: true,
    showArchives: true,
    showBackButton: true,
    editPost: {
      enabled: false,
    },
    search: "pagefind",
  },
  socials: [
    { name: "mail", url: "mailto:citytraveldreamer@gmail.com" },
    { name: "facebook", url: "https://www.facebook.com/citytraveldreamer" },
    { name: "instagram", url: "https://www.instagram.com/citytraveldreamer" },
    { name: "youtube", url: "https://www.youtube.com/@citytraveldreamer" },
  ],
  shareLinks: [
    { name: "whatsapp", url: "https://wa.me/?text=" },
    { name: "facebook", url: "https://www.facebook.com/sharer.php?u=" },
    { name: "x", url: "https://x.com/intent/post?url=" },
    { name: "telegram", url: "https://t.me/share/url?url=" },
    { name: "mail", url: "mailto:?subject=See%20this%20post&body=" },
  ],
});
