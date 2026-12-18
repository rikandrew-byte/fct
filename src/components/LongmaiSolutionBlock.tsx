"use client";

import { Zap, Users, DollarSign, ArrowRight } from "lucide-react";
import Link from "next/link";

interface LongmaiSolutionBlockProps {
  isEn?: boolean;
  lang?: string;
}

export default function LongmaiSolutionBlock({ isEn = false, lang = "vi" }: LongmaiSolutionBlockProps) {
  const content = isEn
    ? {
        badge: "Alternative Solution",
        title: "Longmai PKI/HSM",
        subtitle: "Budget-Optimized Security Infrastructure",
        description:
          "Mid-market enterprises need enterprise-grade security without enterprise-grade complexity. Longmai delivers.",
        features: [
          {
            icon: <Zap className="w-5 h-5 text-cyan-700" />,
            title: "Fast Deployment",
            desc: "Deploy in days, not months. Minimal infrastructure changes, maximum security impact.",
          },
          {
            icon: <Users className="w-5 h-5 text-cyan-700" />,
            title: "Simplified Operations",
            desc: "No cryptography experts needed. Intuitive management console, automated key lifecycle.",
          },
          {
            icon: <DollarSign className="w-5 h-5 text-cyan-700" />,
            title: "Cost-Effective",
            desc: "Predictable licensing model. No hidden fees. Scales with your business growth.",
          },
        ],
        cta: "Explore Longmai Solutions",
        positioning: "Flexible Alternative to Enterprise HSM",
      }
    : {
        badge: "Giải pháp Thay thế",
        title: "Longmai PKI/HSM",
        subtitle: "Hạ tầng Bảo mật Tối ưu Ngân sách",
        description:
          "Doanh nghiệp tầm trung cần bảo mật cấp doanh nghiệp mà không cần độ phức tạp quá mức. Longmai đáp ứng trọn vẹn bài toán này.",
        features: [
          {
            icon: <Zap className="w-5 h-5 text-cyan-700" />,
            title: "Triển khai Nhanh chóng",
            desc: "Triển khai trong vài ngày, không phải vài tháng. Thay đổi hạ tầng tối thiểu, hiệu quả bảo mật tối đa.",
          },
          {
            icon: <Users className="w-5 h-5 text-cyan-700" />,
            title: "Vận hành Đơn giản",
            desc: "Không đòi hỏi chuyên gia mật mã. Giao diện quản lý trực quan, tự động hóa vòng đời khóa.",
          },
          {
            icon: <DollarSign className="w-5 h-5 text-cyan-700" />,
            title: "Chi phí Hợp lý",
            desc: "Mô hình cấp phép minh bạch, không chi phí ẩn, dễ dàng mở rộng theo quy mô doanh nghiệp.",
          },
        ],
        cta: "Khám phá Giải pháp Longmai",
        positioning: "Lựa chọn thay thế linh hoạt cho HSM truyền thống",
      };

  return (
    <section className="py-16 sm:py-20 px-6 bg-slate-50 border-y border-slate-200">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* Left: Editorial Overview & CTA */}
        <div className="lg:col-span-5 space-y-5">
          <span className="inline-block text-xs font-semibold text-cyan-700 uppercase tracking-wider">
            {content.badge}
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight leading-tight">
            {content.title}
          </h2>
          <p className="text-base font-semibold text-slate-700">
            {content.subtitle}
          </p>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            {content.description}
          </p>
          <p className="text-xs text-slate-500">
            {content.positioning}
          </p>
          <div className="pt-2">
            <Link
              href={`/${lang}/products/longmai`}
              className="inline-flex items-center gap-2 px-6 py-3 bg-cyan-700 hover:bg-cyan-800 text-white rounded-md font-semibold text-sm transition-colors"
            >
              {content.cta}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Right: Structured Feature List */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-lg divide-y divide-slate-200">
          {content.features.map((feature, idx) => (
            <div key={idx} className="p-6 flex items-start gap-4">
              <div className="w-10 h-10 rounded-md bg-cyan-50 border border-cyan-200/80 flex items-center justify-center shrink-0">
                {feature.icon}
              </div>
              <div className="space-y-1">
                <h3 className="text-base font-bold text-slate-900">
                  {feature.title}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {feature.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
