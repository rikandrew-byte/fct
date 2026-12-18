"use client";

import Link from "next/link";
import { X, CheckCircle2, ArrowRight } from "lucide-react";

interface ComparisonRow {
  metric: string;
  before: string;
  after: string;
}

interface SecurityComparisonTableProps {
  lang: string;
  title: string;
  subtitle: string;
  rows: ComparisonRow[];
}

export default function SecurityComparisonTable({
  lang,
  title,
  subtitle,
  rows,
}: SecurityComparisonTableProps) {
  return (
    <section className="bg-slate-50 py-16 sm:py-20 px-6 border-y border-slate-200">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-10 space-y-2.5 max-w-2xl">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight leading-tight">
            {title}
          </h2>
          <p className="text-slate-600 text-sm md:text-base leading-relaxed">
            {subtitle}
          </p>
        </div>

        {/* Comparison Table */}
        <div className="overflow-x-auto border border-slate-200 rounded-lg bg-white">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-900 text-white">
                <th className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-slate-300 w-[28%]">
                  Chỉ số an toàn
                </th>
                <th className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider w-[36%]">
                  <div className="flex items-center gap-2">
                    <X className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                    Trước (Rủi ro)
                  </div>
                </th>
                <th className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider w-[36%]">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    Sau (FCT)
                  </div>
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-200">
              {rows.map((row, idx) => (
                <tr key={idx} className="hover:bg-slate-50/80 transition-colors">
                  <td className="px-5 py-4 text-sm font-semibold text-slate-800 bg-slate-50/60 border-r border-slate-200">
                    {row.metric}
                  </td>
                  <td className="px-5 py-4 text-sm text-slate-600 border-r border-slate-200">
                    <div className="flex items-start gap-2">
                      <X className="w-4 h-4 text-rose-500 mt-0.5 shrink-0" />
                      <span>{row.before}</span>
                    </div>
                  </td>
                  <td className="px-5 py-4 text-sm text-slate-800 bg-emerald-50/30">
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                      <span>{row.after}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* CTA */}
        <div className="mt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-slate-600 text-sm">
            {lang === "en"
              ? "Need an architectural assessment for your current stack?"
              : "Cần đánh giá hiện trạng và phương án nâng cấp bảo mật cho hệ thống?"}
          </p>
          <Link
            href={`/${lang}/contact`}
            className="inline-flex items-center gap-2 bg-cyan-700 hover:bg-cyan-800 text-white px-5 py-2.5 rounded-md font-semibold text-sm transition-colors shrink-0"
          >
            {lang === "en" ? "Request Assessment" : "Đăng ký tư vấn kỹ thuật"}
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
