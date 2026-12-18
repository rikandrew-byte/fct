"use client";

import { Mail, Phone, MapPin } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";

interface FooterProps {
  lang: string;
  dict: any;
}

export default function Footer({ lang, dict }: FooterProps) {
  const [visitorCount, setVisitorCount] = useState(2103);
  const [onlineCount, setOnlineCount] = useState(1);
  const [mounted, setMounted] = useState(false);

  const d = dict.footer;

  useEffect(() => {
    setMounted(true);

    // Khôi phục con số gần nhất từ lần tải trước (giúp UI không bị giật từ 2103)
    const cachedTotal = localStorage.getItem("fct_last_total");
    if (cachedTotal) {
      setVisitorCount(parseInt(cachedTotal, 10));
    }

    // Gọi API để ghi nhận 1 lượt xem trang thật vào Database
    const recordVisit = async () => {
      try {
        const res = await fetch("/api/visits", { method: "POST" });
        const data = await res.json();
        if (data.total) {
          const realTotal = 2100 + data.total;
          setVisitorCount(realTotal);
          localStorage.setItem("fct_last_total", realTotal.toString());
        }
      } catch (error) {
        console.error("Lỗi đếm lượt truy cập", error);
      }
    };

    recordVisit();
    setOnlineCount(Math.floor(Math.random() * (15 - 5 + 1)) + 5);
  }, []);

  return (
    <footer className="bg-slate-950 pt-14 pb-8 border-t border-slate-800 text-slate-300">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 mb-12">
          {/* Cột 1: Brand */}
          <div className="space-y-4 md:col-span-4">
            <Link href={`/${lang}`} className="flex items-center gap-3">
              <Image
                src="/logo.png"
                alt="FCT Vinh Thinh Logo - Enterprise Security Solutions"
                width={44}
                height={44}
                className="shrink-0"
              />
              <span className="font-bold text-lg text-white tracking-tight">
                FCT Vinh Thinh .,JSC
              </span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              {d.brandDescription}
            </p>
          </div>

          {/* Cột 2: Tin tức và bài viết */}
          <div className="md:col-span-3">
            <h4 className="text-white font-semibold mb-4 text-xs uppercase tracking-wider">
              {d.columns.news}
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li><Link href={`/${lang}/blog`} className="hover:text-cyan-400 transition-colors">{d.newsArticles.softProtection}</Link></li>
              <li><Link href={`/${lang}/blog`} className="hover:text-cyan-400 transition-colors">{d.newsArticles.mobileSecurity}</Link></li>
              <li><Link href={`/${lang}/blog`} className="hover:text-cyan-400 transition-colors">{d.newsArticles.authSecurity}</Link></li>
              <li><Link href={`/${lang}/blog`} className="hover:text-cyan-400 transition-colors">{d.newsArticles.iiotSolutions}</Link></li>
            </ul>
          </div>

          {/* Cột 3: Liên kết nhanh */}
          <div className="md:col-span-2">
            <h4 className="text-white font-semibold mb-4 text-xs uppercase tracking-wider">
              {d.columns.company}
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li><Link href={`/${lang}/about`} className="hover:text-cyan-400 transition-colors">{dict.navbar.about}</Link></li>
              <li><Link href={`/${lang}/products`} className="hover:text-cyan-400 transition-colors">{dict.navbar.products}</Link></li>
              <li><Link href={`/${lang}/projects`} className="hover:text-cyan-400 transition-colors">{dict.navbar.projects}</Link></li>
              <li><Link href={`/${lang}/blog`} className="hover:text-cyan-400 transition-colors">{dict.navbar.news}</Link></li>
            </ul>
          </div>

          {/* Cột 4: Liên hệ */}
          <div className="md:col-span-3">
            <h4 className="text-white font-semibold mb-4 text-xs uppercase tracking-wider">
              {d.columns.contact}
            </h4>
            <ul className="space-y-3.5 text-sm text-slate-400">
              <li className="flex gap-3 items-start">
                <MapPin className="w-4 h-4 text-cyan-500 shrink-0 mt-1" />
                <div>
                  <p className="text-slate-200 font-medium">{d.contactLines.headquarters}</p>
                  <p className="text-xs leading-relaxed mt-0.5">{d.hqAddress}</p>
                </div>
              </li>
              <li className="flex gap-3 items-start">
                <Phone className="w-4 h-4 text-cyan-500 shrink-0 mt-1" />
                <div>
                  <p className="text-slate-200 font-medium">{d.contactLines.hotline}</p>
                  <p className="text-xs mt-0.5">0983 027 776</p>
                </div>
              </li>
              <li className="flex gap-3 items-start">
                <Mail className="w-4 h-4 text-cyan-500 shrink-0 mt-1" />
                <div>
                  <p className="text-slate-200 font-medium">{d.contactLines.supportEmail}</p>
                  <p className="text-xs mt-0.5">andrew@fct.vn</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 border-t border-slate-800/80 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-400">
          <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-8">
            <p className="text-center md:text-left">{d.copyright}</p>
            <div className="flex items-center gap-3 text-slate-400 border-l-0 sm:border-l sm:border-slate-800 sm:pl-6 tabular-nums">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block" />
                <strong className="text-slate-200 font-medium">{mounted ? onlineCount : "--"}</strong> {d.visitorCounter.online}
              </span>
              <span className="text-slate-700">|</span>
              <span>
                {d.visitorCounter.total}: <strong className="text-slate-200 font-medium">{mounted ? visitorCount.toLocaleString(lang === "vi" ? "vi-VN" : "en-US") : "--"}</strong>
              </span>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <Link href={`/${lang}/privacy`} className="hover:text-white transition-colors">
              {d.privacy}
            </Link>
            <Link href={`/${lang}/terms`} className="hover:text-white transition-colors">
              {d.terms}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
