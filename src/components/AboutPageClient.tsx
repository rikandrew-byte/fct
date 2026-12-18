"use client";

import Link from "next/link";
import {
  Shield,
  Award,
  Globe,
  CheckCircle2,
  MapPin,
  Phone,
  Mail,
  ArrowRight,
  Building2,
  PackageCheck,
  HeartHandshake,
  ExternalLink,
  Users,
} from "lucide-react";
import { partners } from "@/data/partners";

interface Milestone {
  year: string;
  title: string;
  desc: string;
}

interface Stat {
  value: string;
  label: string;
}

interface ValueItem {
  title: string;
  desc: string;
}

interface AboutPageClientProps {
  lang: string;
  dict: any;
}

const valueIcons = [Shield, HeartHandshake, PackageCheck, Globe];
const valueColors = [
  "bg-cyan-50 text-cyan-800",
  "bg-sky-50 text-sky-600",
  "bg-amber-50 text-amber-600",
  "bg-emerald-50 text-emerald-600",
];

export default function AboutPageClient({ lang, dict }: AboutPageClientProps) {
  const d = dict.aboutPage;
  const isEn = lang === "en";

  return (
    <main className="min-h-screen selection:bg-cyan-600 selection:text-white overflow-x-hidden bg-white">
      {/* ── Hero ─────────────────────────────────────────────────────── */}
      <section className="border-b border-slate-200 bg-slate-50 py-14 sm:py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-10 sm:gap-14 items-center justify-between">
            {/* Text */}
            <div className="flex-1 space-y-5">
              <span className="inline-block text-xs font-semibold tracking-wider uppercase text-cyan-700">
                {d.hero.badge}
              </span>
              <h1 className="text-3xl sm:text-5xl font-bold text-slate-900 tracking-tight leading-[1.15]">
                {d.hero.title}{" "}
                <span className="text-cyan-700">{d.hero.subtitle}</span>
              </h1>
              <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-xl">
                {d.hero.description}
              </p>
              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                <a href={`/${lang}/products`} className="inline-flex items-center justify-center gap-2 bg-cyan-700 hover:bg-cyan-800 text-white font-semibold text-sm px-6 py-3 rounded-md transition-colors">
                  {d.hero.ctaProducts}
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a href={`/${lang}/contact`} className="inline-flex items-center justify-center gap-2 border border-slate-300 hover:border-slate-400 text-slate-700 font-semibold text-sm px-6 py-3 rounded-md bg-white transition-colors">
                  {d.hero.ctaExperts}
                </a>
              </div>
            </div>

            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-4 shrink-0 w-full lg:w-auto">
              {d.stats.map((s: Stat) => (
                <div
                  key={s.label}
                  className="bg-white border border-slate-200 rounded-lg p-6 text-center"
                >
                  <p className="text-3xl font-bold text-slate-900 mb-1 tabular-nums">{s.value}</p>
                  <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Giới thiệu ──────────────────────────────────────────────── */}
      <section className="bg-white py-16 px-6 border-b border-slate-200">
        <div className="max-w-5xl mx-auto space-y-6">
          <div className="flex items-center gap-2.5">
            <Building2 className="w-5 h-5 text-cyan-700" />
            <span className="text-xs font-semibold uppercase tracking-wider text-cyan-700">
              {d.intro.badge}
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight leading-tight max-w-3xl">
            {d.intro.title}
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 text-slate-600 text-base leading-relaxed">
            <div className="space-y-4">
              <p dangerouslySetInnerHTML={{ __html: d.intro.content1 }} />
              <p>{d.intro.content2}</p>
            </div>
            <div className="space-y-4">
              <p dangerouslySetInnerHTML={{ __html: d.intro.content3 }} />
              <p>{d.intro.content4}</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Giá trị cốt lõi ─────────────────────────────────────────── */}
      <section className="bg-slate-50 py-16 px-6 border-b border-slate-200">
        <div className="max-w-5xl mx-auto">
          <div className="space-y-2 mb-10 max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-wider text-cyan-700 block">
              {d.values.badge}
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              {d.values.title}
            </h2>
            <p className="text-slate-600 text-base">
              {d.values.description}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {d.values.items.map((v: ValueItem, idx: number) => {
              const Icon = valueIcons[idx] || Shield;
              return (
                <div
                  key={v.title}
                  className="bg-white rounded-lg p-6 border border-slate-200 flex gap-5"
                >
                  <div
                    className={`w-11 h-11 rounded-md flex items-center justify-center shrink-0 ${valueColors[idx]}`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="text-lg font-bold text-slate-900">{v.title}</h3>
                    <p className="text-slate-600 text-sm leading-relaxed">{v.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Lĩnh vực chuyên môn ──────────────────────────────────────── */}
      <section className="bg-white py-16 px-6 border-b border-slate-200">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div className="space-y-4">
              <span className="text-xs font-semibold uppercase tracking-wider text-cyan-700 block">
                {d.expertise.badge}
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight leading-tight">
                {d.expertise.title}
              </h2>
              <p className="text-slate-600 text-base leading-relaxed">
                {d.expertise.description}
              </p>
            </div>
            <ul className="space-y-3.5">
              {d.expertise.list.map((item: string, idx: number) => (
                <li key={idx} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-cyan-700 shrink-0 mt-0.5" />
                  <span className="text-slate-700 text-sm sm:text-base leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ── Timeline ────────────────────────────────────────────────── */}
      <section className="bg-slate-50 py-16 px-6 border-b border-slate-200">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-2 mb-12">
            <span className="text-xs font-semibold uppercase tracking-wider text-cyan-700 block">
              {d.journey.badge}
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              {d.journey.title}
            </h2>
          </div>

          <div className="relative border-l-2 border-slate-200 pl-6 sm:pl-8 space-y-6">
            {d.journey.milestones.map((m: Milestone) => (
              <div key={m.year} className="relative bg-white border border-slate-200 rounded-lg p-5">
                <div className="absolute -left-[33px] sm:-left-[41px] top-6 w-3.5 h-3.5 rounded-full bg-cyan-700 border-2 border-white" />
                <div className="flex flex-wrap items-center gap-3 mb-1.5">
                  <span className="text-xs font-bold text-cyan-800 bg-cyan-50 border border-cyan-200 px-2.5 py-0.5 rounded">
                    {m.year}
                  </span>
                  <h3 className="font-bold text-slate-900 text-base">{m.title}</h3>
                </div>
                <p className="text-slate-600 text-sm leading-relaxed">{m.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Đối tác chiến lược ───────────────────────────────────────── */}
      <section className="bg-white py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="mb-12 space-y-2 max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-wider text-cyan-700 block">
              {d.partners.badge}
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              {d.partners.title}
            </h2>
            <p className="text-slate-600 text-base">
              {d.partners.description}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {partners.map((p) => {
              const Icon = p.icon;
              return (
                <div
                  key={p.id}
                  className="bg-white rounded-lg overflow-hidden border border-slate-200 hover:border-slate-300 transition-colors flex flex-col"
                >
                  <div className={`h-1 w-full ${p.accentBar}`} />
                  <div className="p-6 flex flex-col flex-1 gap-4">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-3.5">
                        <div
                          className={`w-11 h-11 rounded-md flex items-center justify-center shrink-0 ${p.iconBg}`}
                        >
                          <Icon className={`w-5 h-5 ${p.iconColor}`} />
                        </div>
                        <div>
                          <h3 className="text-lg font-bold text-slate-900 leading-tight">
                            {p.name}
                          </h3>
                          <p className="text-xs text-slate-500 mt-0.5">{p.fullName}</p>
                        </div>
                      </div>
                      <span
                        className={`text-[11px] font-semibold px-2.5 py-1 rounded shrink-0 ${p.badgeBg}`}
                      >
                        {p.tier}
                      </span>
                    </div>
                    <p className="text-slate-600 text-sm leading-relaxed flex-1">
                      {p.description}
                    </p>
                    <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                      <Link
                        href={`/${lang}/products`}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-700 hover:text-cyan-800 transition-colors"
                      >
                        {d.partners.viewProducts}
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                      <a
                        href={p.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-800 transition-colors"
                      >
                        Website <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── CTA Liên hệ ─────────────────────────────────────────────── */}
      <section className="bg-slate-50 py-16 px-6 border-t border-slate-200">
        <div className="max-w-5xl mx-auto w-full bg-slate-900 rounded-lg p-8 sm:p-12 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight leading-tight">
              {d.cta.title}
            </h2>
            <p className="text-slate-300 text-sm sm:text-base max-w-md">
              {d.cta.description}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <a
              href="tel:0983027776"
              id="about-contact-call"
              className="inline-flex items-center justify-center gap-2 bg-cyan-700 hover:bg-cyan-800 text-white px-6 py-3 rounded-md font-semibold text-sm transition-colors"
            >
              <Phone className="w-4 h-4" />
              0983 027 776
            </a>
            <a
              href="mailto:andrew@fct.vn"
              id="about-contact-email"
              className="inline-flex items-center justify-center gap-2 border border-slate-700 hover:border-slate-500 text-slate-200 hover:text-white px-6 py-3 rounded-md font-semibold text-sm transition-colors"
            >
              <Mail className="w-4 h-4" />
              andrew@fct.vn
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
