"use client";

import { Smartphone, Database, Code } from "lucide-react";

interface PainCard {
  tag: string;
  title: string;
  pain: string;
  consequence: string;
}

interface PainPointsSectionProps {
  dict: {
    painPoints: {
      title: string;
      subtitle: string;
      cards: PainCard[];
    };
  };
}

const CARD_ICONS = [
  <Smartphone key="smartphone" className="w-5 h-5 text-cyan-700" />,
  <Database key="database" className="w-5 h-5 text-cyan-700" />,
  <Code key="code" className="w-5 h-5 text-cyan-700" />,
];

export default function PainPointsSection({ dict }: PainPointsSectionProps) {
  const { title, subtitle, cards } = dict.painPoints;

  return (
    <section className="bg-white py-16 sm:py-20 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="max-w-3xl mb-10 sm:mb-12 space-y-3">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 tracking-tight leading-tight">
            {title}
          </h2>
          <p className="text-slate-600 text-base leading-relaxed">
            {subtitle}
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cards.map((card, index) => (
            <div
              key={index}
              className="border border-slate-200 border-t-2 border-t-cyan-700 bg-white rounded-lg p-6 flex flex-col gap-4"
            >
              {/* Tag + Icon */}
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 text-xs font-semibold text-cyan-800 bg-cyan-50 border border-cyan-200/80 px-2.5 py-1 rounded">
                  {CARD_ICONS[index]}
                  {card.tag}
                </span>
              </div>

              {/* Title */}
              <h3 className="text-lg font-bold text-slate-900 leading-snug">
                {card.title}
              </h3>

              {/* Challenge */}
              <div className="space-y-1">
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  Thách thức thực tế
                </p>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {card.pain}
                </p>
              </div>

              {/* Business Impact */}
              <div className="mt-auto pt-4 border-t border-slate-100 space-y-1">
                <p className="text-xs font-semibold text-rose-700 uppercase tracking-wider">
                  Rủi ro hệ thống
                </p>
                <p className="text-slate-700 text-sm leading-relaxed">
                  {card.consequence}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
