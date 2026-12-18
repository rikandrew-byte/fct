"use client";

import { ShieldCheck, Zap, Globe } from "lucide-react";

interface AboutSectionProps {
  lang: string;
  dict: any;
}

export default function AboutSection({ dict }: AboutSectionProps) {
  const features = [
    {
      icon: <ShieldCheck className="w-5 h-5 text-cyan-700" />,
      title: dict.about.features[0].title,
      description: dict.about.features[0].description,
    },
    {
      icon: <Zap className="w-5 h-5 text-cyan-700" />,
      title: dict.about.features[1].title,
      description: dict.about.features[1].description,
    },
    {
      icon: <Globe className="w-5 h-5 text-cyan-700" />,
      title: dict.about.features[2].title,
      description: dict.about.features[2].description,
    },
  ];

  const content = dict.about;

  return (
    <section className="py-16 md:py-20 bg-white border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left: Editorial Intro */}
          <div className="lg:col-span-5 space-y-4">
            <span className="text-xs font-semibold text-cyan-700 uppercase tracking-wider block">
              {content.badge}
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 leading-tight tracking-tight">
              {content.title}{" "}
              <span className="text-cyan-700">{content.subtitle}</span>
            </h2>
            <p className="text-slate-600 text-base leading-relaxed">
              {content.description}
            </p>
          </div>

          {/* Right: 3 Structured Pillars */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-6">
            {features.map((feature, idx) => (
              <div
                key={idx}
                className="border border-slate-200 rounded-lg p-5 bg-slate-50/50 space-y-3"
              >
                <div className="w-9 h-9 rounded-md bg-white border border-slate-200 flex items-center justify-center">
                  {feature.icon}
                </div>
                <h3 className="text-base font-bold text-slate-900">{feature.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
