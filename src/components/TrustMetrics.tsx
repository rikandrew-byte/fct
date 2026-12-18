"use client";

interface Metric {
  value: string;
  label: string;
  description: string;
}

interface TrustMetricsProps {
  dict: {
    trustMetrics: {
      title: string;
      subtitle: string;
      metrics: Metric[];
    };
  };
}

export default function TrustMetrics({ dict }: TrustMetricsProps) {
  const { title, subtitle, metrics } = dict.trustMetrics;

  return (
    <section className="bg-white py-14 sm:py-16 px-6 border-b border-slate-200">
      <div className="max-w-6xl mx-auto">
        <div className="max-w-2xl mb-10 space-y-2">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            {title}
          </h2>
          <p className="text-slate-600 text-sm md:text-base leading-relaxed">
            {subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-slate-200 rounded-lg divide-y sm:divide-y-0 sm:divide-x divide-slate-200 bg-slate-50/40">
          {metrics.map((metric, index) => (
            <div key={index} className="p-6 flex flex-col gap-2">
              <div className="text-3xl font-bold text-slate-900 tracking-tight tabular-nums">
                {metric.value}
              </div>
              <div className="text-xs font-semibold uppercase tracking-wider text-cyan-700">
                {metric.label}
              </div>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mt-1">
                {metric.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
