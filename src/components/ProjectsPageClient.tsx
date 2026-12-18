"use client";

import {
  Shield,
  Zap,
  TrendingUp,
  Globe,
  Lock,
  Cpu,
  Database,
  Building2,
  Factory,
  CreditCard,
  Cloud,
} from "lucide-react";
import { useState } from "react";
import ContactModal from "@/components/ContactModal";

interface Project {
  id: string;
  title: string;
  industry: string;
  tech: string[];
  challenge: string;
  solution: string;
  result: string;
}

interface ProjectsPageClientProps {
  lang: string;
  dict: any;
  projectsData: Project[];
}

const iconMap: Record<string, any> = {
  "Tài chính - Ngân hàng": CreditCard,
  "Finance & Banking": CreditCard,
  "Viễn thông": Globe,
  "Telecommunications": Globe,
  "Công nghiệp - Sản xuất": Factory,
  "Manufacturing & Industry": Factory,
  "Chính phủ": Building2,
  "Government": Building2,
  "Dữ liệu": Database,
  "Data Centers": Database,
  "Công nghệ": Cpu,
  "Technology": Cpu,
  "Cloud": Cloud,
  "Bảo mật": Lock,
  "Security": Lock,
};

export default function ProjectsPageClient({ lang, dict, projectsData }: ProjectsPageClientProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const d = dict.projects;

  const stats = [
    { label: d.stats.projects || "Dự án triển khai", value: "150+", sub: "Total Deployed" },
    { label: d.stats.partners || "Đối tác Tier-1", value: "40+", sub: "Tier-1 Partners" },
    { label: d.stats.roi || "Tỷ lệ tối ưu", value: "30%", sub: "Efficiency Increase" },
  ];

  return (
    <main className="bg-white min-h-screen">
      {/* Header Area */}
      <div className="bg-slate-50 py-14 sm:py-16 px-6 border-b border-slate-200">
        <div className="max-w-6xl mx-auto">
          <div className="space-y-4 max-w-3xl">
            <span className="inline-block text-xs font-semibold tracking-wider uppercase text-cyan-700">
              {d.badge}
            </span>
            <h1 className="text-3xl sm:text-5xl font-bold text-slate-900 tracking-tight leading-tight">
              {d.titlePart1} <span className="text-cyan-700">{d.titlePart2}</span>
            </h1>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-2xl">
              {d.description}
            </p>
          </div>
        </div>
      </div>

      {/* Metrics Strip */}
      <section className="px-6 pt-10">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 border border-slate-200 rounded-lg divide-y md:divide-y-0 md:divide-x divide-slate-200 bg-slate-50/50">
            {stats.map((stat) => (
              <div key={stat.label} className="p-6 text-center">
                <p className="text-3xl font-bold text-slate-900 mb-1 tabular-nums">{stat.value}</p>
                <p className="text-xs font-semibold uppercase tracking-wider text-cyan-700">{stat.label}</p>
                <p className="text-[11px] font-medium text-slate-400 mt-0.5">{stat.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies Grid */}
      <section className="max-w-6xl mx-auto py-12 px-6 bg-white">
        <div className="grid grid-cols-1 gap-8">
          {(Array.isArray(projectsData) ? projectsData : []).map((project) => {
            const Icon = iconMap[project.industry] || Shield;

            return (
              <article
                key={project.id}
                className="bg-white border border-slate-200 rounded-lg p-6 sm:p-8 space-y-6 hover:border-slate-300 transition-colors"
              >
                {/* Header */}
                <div className="space-y-3 border-b border-slate-100 pb-5">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-md bg-cyan-50 border border-cyan-200 flex items-center justify-center text-cyan-700">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-cyan-700">
                        {d.list.field}
                      </p>
                      <p className="text-sm font-semibold text-slate-800">{project.industry}</p>
                    </div>
                  </div>

                  <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
                    {project.title}
                  </h2>

                  <div className="flex flex-wrap gap-2 pt-1">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-0.5 rounded bg-slate-100 border border-slate-200 text-xs font-medium text-slate-600"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Challenge & Solution */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="bg-slate-50 border border-slate-200 p-5 rounded-md space-y-2">
                    <div className="flex items-center gap-2 text-slate-800 font-semibold text-xs uppercase tracking-wider">
                      <Zap className="w-4 h-4 text-amber-600" /> {d.list.challenge}
                    </div>
                    <p className="text-slate-600 text-sm leading-relaxed">{project.challenge}</p>
                  </div>

                  <div className="bg-white border border-cyan-200 p-5 rounded-md space-y-2">
                    <div className="flex items-center gap-2 text-cyan-700 font-semibold text-xs uppercase tracking-wider">
                      <Shield className="w-4 h-4" /> {d.list.solution}
                    </div>
                    <p className="text-slate-700 text-sm leading-relaxed">{project.solution}</p>
                  </div>
                </div>

                {/* Result */}
                <div className="p-5 rounded-md bg-emerald-50/50 border border-emerald-200 flex items-center gap-4">
                  <TrendingUp className="w-6 h-6 text-emerald-700 shrink-0" />
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-emerald-800 mb-0.5">
                      {d.list.result}
                    </p>
                    <p className="text-sm sm:text-base font-semibold text-slate-900">{project.result}</p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-14 px-6 bg-slate-50 border-t border-slate-200">
        <div className="max-w-4xl mx-auto p-8 sm:p-12 bg-slate-900 rounded-lg text-center space-y-5 border border-slate-800">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">{d.cta.title}</h2>
          <p className="text-slate-300 text-sm sm:text-base max-w-xl mx-auto">
            {d.cta.description}
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <button
              onClick={() => setIsModalOpen(true)}
              className="bg-cyan-700 hover:bg-cyan-800 text-white px-6 py-3 rounded-md font-semibold text-sm transition-colors"
            >
              {d.cta.requestConsult}
            </button>
            <a
              href={`/${lang}/contact`}
              className="border border-slate-700 hover:border-slate-500 text-slate-200 hover:text-white px-6 py-3 rounded-md font-semibold text-sm transition-colors"
            >
              {d.cta.downloadProfile}
            </a>
          </div>
        </div>
      </section>

      <ContactModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} dict={dict} />
    </main>
  );
}
