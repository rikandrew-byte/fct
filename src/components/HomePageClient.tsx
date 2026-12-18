"use client";

import Link from "next/link";
import { ShieldAlert, Cpu, ArrowRight, ShieldCheck, CheckCircle2 } from "lucide-react";
import AboutSection from "@/components/AboutSection";
import Testimonials from "@/components/Testimonials";
import NewsSection from "@/components/NewsSection";
import PainPointsSection from "@/components/PainPointsSection";
import TrustMetrics from "@/components/TrustMetrics";
import SecurityComparisonTable from "@/components/SecurityComparisonTable";
import LongmaiSolutionBlock from "@/components/LongmaiSolutionBlock";

interface HomePageClientProps {
  lang: string;
  dict: {
    hero: any;
    trust: any;
    solutions: any;
    homeNews?: any;
    painPoints: any;
    trustMetrics: any;
    securityComparison: any;
  };
  latestNews: {
    id: string;
    title: string;
    date: string;
    summary: string;
    category: string;
    image?: string;
  }[];
}

export default function HomePageClient({ lang, dict, latestNews }: HomePageClientProps) {
  const isEn = lang === "en";

  const partnerMatrix = [
    {
      name: "Thales Sentinel",
      role: isEn ? "Software Licensing & Monetization" : "Quản lý Bản quyền & Bảo vệ Phần mềm",
      href: `/${lang}/products/thales-sentinel`,
      tag: "LDK / RMS",
    },
    {
      name: "Guardsquare",
      role: isEn ? "Mobile App Shielding & RASP" : "Bảo mật Ứng dụng Di động & RASP",
      href: `/${lang}/products/guardsquare`,
      tag: "DexGuard / iXGuard",
    },
    {
      name: "Canary Labs",
      role: isEn ? "Industrial Time-Series Historian" : "Hệ thống Dữ liệu Công nghiệp IIoT",
      href: `/${lang}/products/canary-labs`,
      tag: "SCADA / Historian",
    },
    {
      name: "Longmai Technology",
      role: isEn ? "PKI Tokens & Cryptographic Hardware" : "Token PKI & Hạ tầng Chữ ký số",
      href: `/${lang}/products/longmai`,
      tag: "FIPS 140-2 L3",
    },
    {
      name: "Guardant",
      role: isEn ? "Hardware Dongles & IP Protection" : "Khóa cứng & Bảo vệ Sở hữu Trí tuệ",
      href: `/${lang}/products/guardant`,
      tag: "Code / Sign",
    },
  ];

  return (
    <main className="min-h-screen bg-white text-slate-900 font-sans selection:bg-cyan-700 selection:text-white overflow-x-hidden">
      {/* Hero Section — Editorial Split Layout */}
      <section className="border-b border-slate-200 bg-white py-14 sm:py-20 lg:py-24 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left: Editorial Copy */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-cyan-700">
              <span className="w-2 h-2 rounded-full bg-cyan-600 inline-block" />
              {dict.hero.badge}
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-[3.25rem] font-bold tracking-tight leading-[1.12] text-slate-900">
              {dict.hero.title}{" "}
              <span className="text-cyan-700">{dict.hero.subtitle}</span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed">
              {dict.hero.description}
            </p>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <Link
                href={`/${lang}/contact`}
                className="inline-flex items-center justify-center gap-2 bg-cyan-700 hover:bg-cyan-800 text-white font-semibold text-sm px-6 py-3 rounded-md transition-colors"
              >
                {dict.hero.cta1}
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href={`/${lang}/whitepaper`}
                className="inline-flex items-center justify-center gap-2 border border-slate-300 hover:border-slate-400 hover:bg-slate-50 text-slate-700 font-semibold text-sm px-6 py-3 rounded-md bg-white transition-colors"
              >
                {dict.hero.cta2}
              </Link>
            </div>

            <div className="pt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-slate-500 border-t border-slate-100">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-cyan-700" />
                FIPS 140-2 Level 3
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-cyan-700" />
                Common Criteria EAL4+
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-cyan-700" />
                {isEn ? "Authorized Vietnam Partner" : "Đối tác Ủy quyền tại Việt Nam"}
              </span>
            </div>
          </div>

          {/* Right: Structured Partner & Capability Panel */}
          <div className="lg:col-span-5">
            <div className="bg-slate-50 border border-slate-200 rounded-lg overflow-hidden">
              <div className="px-5 py-3.5 border-b border-slate-200 bg-white flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-700">
                  {isEn ? "Core Technology Stack" : "Hệ sinh thái Giải pháp"}
                </span>
                <span className="text-[11px] font-medium text-cyan-700">
                  {isEn ? "5 Global Vendors" : "5 Hãng Công nghệ"}
                </span>
              </div>

              <div className="divide-y divide-slate-200">
                {partnerMatrix.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="group px-5 py-3.5 flex items-center justify-between gap-4 hover:bg-white transition-colors"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-slate-900 group-hover:text-cyan-700 transition-colors">
                        {item.name}
                      </p>
                      <p className="text-xs text-slate-500 truncate mt-0.5">
                        {item.role}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="text-[11px] font-medium text-slate-500 bg-white border border-slate-200 px-2 py-0.5 rounded">
                        {item.tag}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-cyan-700 group-hover:translate-x-0.5 transition-all" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust & Sectors Strip */}
      <section className="border-b border-slate-200 bg-slate-50/70 py-6">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap justify-center md:justify-start gap-x-8 gap-y-2 text-slate-600 font-medium text-xs uppercase tracking-wider">
            {dict.trust.sectors.map((sector: string) => (
              <span key={sector}>{sector}</span>
            ))}
          </div>
          <p className="text-xs font-semibold text-cyan-800 whitespace-nowrap">
            {dict.trust.commitment}
          </p>
        </div>
      </section>

      {/* Pain Points / Enterprise Challenges Section */}
      <PainPointsSection dict={dict} />

      {/* Security Comparison Table */}
      <SecurityComparisonTable
        lang={lang}
        title={dict.securityComparison.title}
        subtitle={dict.securityComparison.subtitle}
        rows={dict.securityComparison.rows}
      />

      {/* Trust Metrics Section */}
      <TrustMetrics dict={dict} />

      {/* About Section */}
      <AboutSection lang={lang} dict={dict} />

      {/* Solutions Section */}
      <section className="max-w-6xl mx-auto px-6 py-16 md:py-20">
        <div className="mb-10 border-b border-slate-200 pb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-semibold text-cyan-700 uppercase tracking-wider block mb-2">
              {dict.solutions.badge}
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
              {dict.solutions.title}{" "}
              <span className="text-cyan-700">{dict.solutions.subtitle}</span>
            </h2>
          </div>
          <Link
            href={`/${lang}/products`}
            className="text-sm font-semibold text-cyan-700 hover:text-cyan-800 inline-flex items-center gap-1.5 shrink-0"
          >
            {isEn ? "View all solutions" : "Xem tất cả sản phẩm"}
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: Guardsquare */}
          <Link href={`/${lang}/products/guardsquare`} className="group md:col-span-2">
            <article className="bg-white border border-slate-200 hover:border-cyan-700/60 rounded-lg p-7 sm:p-8 h-full flex flex-col gap-4 transition-colors">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-800 bg-cyan-50 border border-cyan-200 px-2.5 py-1 rounded">
                  <ShieldAlert className="w-3.5 h-3.5" />
                  Enterprise Mobile Security
                </span>
                <span className="text-xs font-medium text-slate-400">Guardsquare</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
                {dict.solutions.mobileSecurity.title}
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed flex-1">
                {dict.solutions.mobileSecurity.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {["DexGuard", "iXGuard", "Android & iOS", "RASP", "ProGuard"].map((tag) => (
                  <span key={tag} className="text-xs font-medium text-slate-600 bg-slate-100 px-2.5 py-0.5 rounded">
                    {tag}
                  </span>
                ))}
              </div>
              <div className="flex items-center gap-1.5 text-cyan-700 font-semibold text-sm pt-1">
                <span>{isEn ? "Explore solution" : "Khám phá giải pháp"}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </article>
          </Link>

          {/* Card 2: Longmai */}
          <Link href={`/${lang}/products/longmai`} className="group md:col-span-1">
            <article className="bg-white border border-slate-200 hover:border-cyan-700/60 rounded-lg p-7 h-full flex flex-col gap-4 transition-colors">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 bg-slate-100 border border-slate-200 px-2.5 py-1 rounded">
                  <Cpu className="w-3.5 h-3.5" />
                  {isEn ? "Hardware Security" : "Bảo mật Cứng"}
                </span>
                <span className="text-xs font-medium text-slate-400">Longmai</span>
              </div>
              <h3 className="text-xl font-bold text-slate-900 tracking-tight">
                {dict.solutions.hardwareSecurity.title}
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed flex-1">
                {dict.solutions.hardwareSecurity.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {["Smart X1", "Smart X3", "3DES", "FIPS 140-2"].map((tag) => (
                  <span key={tag} className="text-xs font-medium text-slate-600 bg-slate-100 px-2.5 py-0.5 rounded">
                    {tag}
                  </span>
                ))}
              </div>
              <div className="flex items-center gap-1.5 text-slate-800 group-hover:text-cyan-700 font-semibold text-sm pt-1 transition-colors">
                <span>{isEn ? "Learn more" : "Tìm hiểu thêm"}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </article>
          </Link>

          {/* Card 3: Thales Sentinel */}
          <Link href={`/${lang}/products/thales-sentinel`} className="group md:col-span-3">
            <article className="bg-slate-900 border border-slate-800 hover:border-cyan-500/70 rounded-lg p-7 sm:p-8 transition-colors">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                <div className="space-y-3 flex-1">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-300 bg-cyan-950/80 border border-cyan-800 px-2.5 py-1 rounded">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      Enterprise License Management
                    </span>
                    <span className="text-xs font-medium text-slate-400">Thales Sentinel</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                    {dict.solutions.licenseManagement.title}
                  </h3>
                  <p className="text-slate-300 text-sm leading-relaxed max-w-2xl">
                    {dict.solutions.licenseManagement.description}
                  </p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {["Sentinel LDK", "Sentinel RMS", "HSM", "FIPS 140-2 L3", "CC EAL4+", "AES-256"].map((tag) => (
                      <span key={tag} className="text-xs font-medium text-slate-300 bg-slate-800 border border-slate-700 px-2.5 py-0.5 rounded">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex items-center gap-1.5 text-cyan-400 font-semibold text-sm shrink-0">
                  <span>{isEn ? "Explore solution" : "Khám phá giải pháp"}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </article>
          </Link>
        </div>
      </section>

      {/* Longmai Solution Block */}
      <LongmaiSolutionBlock isEn={isEn} lang={lang} />

      {/* News Section */}
      <NewsSection lang={lang} dict={dict} latestNews={latestNews} />

      {/* Customer Quotes */}
      <Testimonials />
    </main>
  );
}
