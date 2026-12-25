import { createFileRoute, Link } from "@tanstack/react-router";
import { pageHead, siteUrl } from "@/lib/seo";
import { PageHeading } from "@/components/association/site-shell";
import { association } from "@/lib/association";

const videoId = "n9aWW2o8E9c";
const videoTitle = "الخير بقى أقرب وأسهل مع جمعية الخير للجميع | إطلاق موقعنا";
const videoThumb = `https://i.ytimg.com/vi/${videoId}/mqdefault.jpg`;
const videoEmbed = `https://www.youtube-nocookie.com/embed/${videoId}`;
const videoWatch = `https://www.youtube.com/watch?v=${videoId}`;
const uploadDate = "2026-12-06T03:37:58-08:00";
const duration = "PT2M42S";

const descriptionParagraphs = [
  "يسعدنا نعلن عن إطلاق موقعنا الإلكتروني، علشان نكون أقرب لكل إنسان حابب يعمل خير ويكون سبب في إسعاد غيره.",
  "من خلال موقعنا تقدر تسجل الحالات المستحقة للمساعدة، أو تتبرع من خلال متجر الجمعية، أو تنضم لينا كمتطوع، وكمان تتابع أنشطة ومبادرات الجمعية. كل ده في مكان واحد وبخطوات بسيطة وسهلة.",
  "معًا نصنع فرقًا.. ومعًا يصل الخير للجميع.",
];

const shortDescription = "فيديو إطلاق موقع جمعية الخير للجميع: التسجيل للحالات المستحقة، والتبرع من متجر الجمعية، والتطوع، ومتابعة أنشطة الجمعية ومبادراتها في مكان واحد.";

const videoObject = {
  "@context": "https://schema.org",
  "@type": "VideoObject",
  name: videoTitle,
  description: shortDescription,
  thumbnailUrl: [videoThumb],
  uploadDate,
  duration,
  embedUrl: videoEmbed,
  url: `${siteUrl}/video/`,
  inLanguage: "ar",
  publisher: {
    "@type": "Organization",
    name: "جمعية الخير للجميع",
    logo: {
      "@type": "ImageObject",
      url: `${siteUrl}/__l5e/assets-v1/46314987-cce7-4160-bac6-931402811b12/association-logo.jpg`,
    },
  },
};

export const Route = createFileRoute("/video")({
  head: () => {
    const base = pageHead("/video", videoTitle, shortDescription, "VideoObject");
    return {
      meta: [
        ...base.meta,
        { property: "og:type", content: "video.other" },
        { property: "og:image", content: videoThumb },
        { property: "og:image:alt", content: videoTitle },
        { property: "og:video", content: videoEmbed },
        { name: "twitter:card", content: "player" },
        { name: "twitter:image", content: videoThumb },
      ],
      links: base.links,
      scripts: [
        ...base.scripts,
        { type: "application/ld+json", children: JSON.stringify(videoObject) },
      ],
    };
  },
  component: VideoPage,
});

function VideoPage() {
  return <>
    <PageHeading title={videoTitle} description="فيديو إطلاق موقع الجمعية — ديسمبر ٢٠٢٦." />
    <div className="mx-auto max-w-3xl px-5 py-12">
      <div className="overflow-hidden rounded-xl border bg-card">
        <iframe
          className="block aspect-[9/16] w-full"
          src={videoEmbed}
          title={videoTitle}
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      </div>

      <p className="mt-6 text-sm text-muted-foreground">
        منشور على قناة الجمعية على يوتيوب في ٦ ديسمبر ٢٠٢٦ · مدة الفيديو ٢ دقيقة و٤٢ ثانية ·{" "}
        <a className="text-primary underline" href={videoWatch} target="_blank" rel="noopener noreferrer">مشاهدة على يوتيوب</a>
      </p>

      <h2 className="mt-10 text-2xl font-extrabold">عن الفيديو</h2>
      <div className="mt-4 space-y-4 leading-8">
        {descriptionParagraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      </div>

      <p className="mt-6 rounded-lg border bg-secondary p-5 text-sm leading-7 text-muted-foreground">
        هذا هو وصف الفيديو كما نُشر على يوتيوب. الصور داخل الفيديو توضيحية بالذكاء الاصطناعي، وقد ذُكر في الوصف عنوان الموقع السابق؛ الموقع الحالي هو هذا الذي تقرأه الآن.
      </p>

      <div className="mt-8 flex flex-wrap gap-3">
        <a className="rounded-full bg-accent px-6 py-3 font-bold text-accent-foreground" href={videoWatch} target="_blank" rel="noopener noreferrer">شاهد الفيديو على يوتيوب</a>
        <Link className="rounded-full border px-6 py-3 font-bold" to="/contact">تواصل معنا وتبرع</Link>
        <a className="rounded-full border px-6 py-3 font-bold" href={`tel:${association.phone}`}>اتصل: <bdi>{association.phone}</bdi></a>
      </div>
    </div>
  </>;
}
