import { Metadata } from "next";
import newsVi from "@/data/news_vi.json";
import newsEn from "@/data/news_en.json";
import BlogList from "./BlogList";
import { Locale } from "@/config/i18n-config";
import { getDictionary } from "@/lib/get-dictionary";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = (await params) as { lang: Locale };
  const dict = await getDictionary(lang);
  
  return {
    title: `${lang === 'en' ? 'Blog & Insights' : 'Blog & Tin tức'} | FCT Vĩnh Thịnh`,
    description: dict.news.metaDescription,
    openGraph: {
      title: `${lang === 'en' ? 'Blog & Insights' : 'Blog & Tin tức'} - FCT Vĩnh Thịnh`,
      description: dict.news.ogDescription,
      type: "website",
    }
  };
}

export default async function BlogPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = (await params) as { lang: Locale };
  const dict = await getDictionary(lang);
  const newsDataRaw = lang === "en" ? newsEn : newsVi;
  const newsData = (newsDataRaw as any).default || newsDataRaw;

  // SEO: Article Schema for Indexing
  const blogPosts = Array.isArray(newsData) ? newsData.map(item => ({
    "@type": "BlogPosting",
    "headline": item.title,
    "datePublished": item.date,
    "description": item.summary,
    "url": `https://fct.vn/${lang}/blog/${item.id}`,
    "author": {
      "@type": "Organization",
      "name": "FCT Vinh Thinh .,JSC"
    }
  })) : [];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    "name": lang === "en" ? "FCT Vinh Thinh Technical Blog" : "Blog Kỹ thuật FCT Vĩnh Thịnh",
    "description": dict.news.description,
    "publisher": {
      "@type": "Organization",
      "name": "FCT Vinh Thinh .,JSC",
      "logo": {
        "@type": "ImageObject",
        "url": "https://fct.vn/logo.jpg"
      }
    },
    "blogPost": blogPosts
  };

  return (
    <main className="min-h-screen bg-slate-50 selection:bg-cyan-600 selection:text-white">
      {/* ── Hero Section ───────────────────── */}
      <div className="bg-slate-50 border-b border-slate-200 py-14 px-6">
        <div className="max-w-6xl mx-auto space-y-3">
          <span className="inline-block text-xs font-semibold text-cyan-700 tracking-wider uppercase">
            {lang === 'en' ? 'Insights & Articles' : 'Góc nhìn & Bài viết'}
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold text-slate-900 tracking-tight">
            {lang === 'en' ? 'Blog &' : 'Blog &'} <span className="text-cyan-700">{lang === 'en' ? 'Insights' : 'Tin tức'}</span>
          </h1>
          <p className="text-slate-600 max-w-2xl text-base sm:text-lg leading-relaxed">
            {dict.news.description}
          </p>
        </div>
      </div>

      {/* Structured Data JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="max-w-6xl mx-auto py-16 px-6">
        <BlogList lang={lang} dict={dict} />
      </div>
    </main>
  );
}
