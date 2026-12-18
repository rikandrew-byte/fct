"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar } from "lucide-react";

interface Article {
  id: string;
  title: string;
  date: string;
  summary: string;
  category: string;
  image?: string;
}

interface NewsSectionProps {
  lang: string;
  dict: any;
  latestNews: Article[];
}

export default function NewsSection({ lang, dict, latestNews }: NewsSectionProps) {
  const isEn = lang === "en";
  const d = dict.homeNews || {
    badge: isEn ? "Knowledge Hub" : "Khám phá tin tức",
    title: isEn ? "Latest Technical" : "Tin tức",
    subtitle: isEn ? "Insights" : "Công nghệ",
    viewAll: isEn ? "View All Articles" : "Xem tất cả bài viết",
  };

  const safeNews = Array.isArray(latestNews) ? latestNews : [];

  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6 border-b border-slate-200 pb-6">
          <div className="space-y-2">
            <span className="text-xs font-semibold text-cyan-700 uppercase tracking-wider block">
              {d.badge}
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              {d.title} <span className="text-cyan-700">{d.subtitle}</span>
            </h2>
          </div>

          <Link
            href={`/${lang}/blog`}
            className="inline-flex items-center gap-2 px-4 py-2 bg-white hover:bg-slate-50 text-slate-700 hover:text-cyan-700 rounded-md font-semibold text-sm border border-slate-300 transition-colors shrink-0"
          >
            {d.viewAll}
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {safeNews.map((article) => (
            <article
              key={article.id}
              className="group flex flex-col bg-white rounded-lg border border-slate-200 overflow-hidden hover:border-slate-300 transition-colors"
            >
              <Link href={`/${lang}/blog/${article.id}`} className="relative aspect-[16/10] overflow-hidden bg-slate-100 block">
                <Image
                  src={article.image || "/logo.png"}
                  alt={article.title}
                  fill
                  className={`object-cover transition-transform duration-300 group-hover:scale-105 ${!article.image ? "p-12 opacity-20" : ""}`}
                />
                <div className="absolute top-3 left-3">
                  <span className="px-2.5 py-1 bg-white/95 rounded text-[11px] font-semibold text-cyan-800 border border-slate-200">
                    {article.category}
                  </span>
                </div>
              </Link>

              <div className="p-5 flex flex-col flex-1 space-y-3">
                <div className="flex items-center gap-2 text-xs text-slate-400 font-medium">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{article.date}</span>
                </div>

                <h3 className="text-base font-bold text-slate-900 leading-snug group-hover:text-cyan-700 transition-colors line-clamp-2">
                  <Link href={`/${lang}/blog/${article.id}`}>
                    {article.title}
                  </Link>
                </h3>

                <p className="text-slate-600 text-sm leading-relaxed line-clamp-3 flex-1">
                  {article.summary}
                </p>

                <div className="pt-2 border-t border-slate-100">
                  <Link
                    href={`/${lang}/blog/${article.id}`}
                    className="text-xs font-semibold text-cyan-700 hover:text-cyan-800 inline-flex items-center gap-1.5 transition-colors"
                  >
                    {isEn ? "Read Article" : "Đọc bài viết"}
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
