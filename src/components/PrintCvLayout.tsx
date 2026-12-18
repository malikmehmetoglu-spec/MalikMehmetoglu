import { Locale, PortfolioData } from '../data/portfolioData';

interface PrintCvLayoutProps {
  data: PortfolioData;
  locale: Locale;
}

/**
 * Dedicated ink-friendly white-and-amber A4 resume layout rendered exclusively for @media print.
 */
export function PrintCvLayout({ data, locale }: PrintCvLayoutProps) {
  return (
    <div
      dir={locale === 'ar' ? 'rtl' : 'ltr'}
      className="print-only bg-white text-[#1C130A] font-sans text-[11px] leading-relaxed"
    >
      {/* Top Editorial Header */}
      <div className="border-b-2 border-[#D97706] pb-4 mb-5 flex items-start justify-between gap-6">
        <div>
          <img
            src="/assets/logo/logo-dark.png"
            alt={data.profile.fullName[locale]}
            className="h-9 w-auto object-contain mb-2"
          />
          <p className="text-xs font-semibold text-[#B45309] mt-0.5">
            {data.profile.roles.map((r) => r[locale]).join(' · ')}
          </p>
          <p className="text-[11px] text-[#4A3B2C] mt-2 max-w-[68ch]">
            {data.profile.bio[locale]}
          </p>
        </div>
        <div className="text-end text-[10px] font-mono text-[#4A3B2C] shrink-0 space-y-0.5">
          <div>{data.profile.location[locale]}</div>
          <div>{data.profile.email}</div>
          <div>WhatsApp: +{data.profile.whatsappNumber}</div>
          <div>Behance · Freepik · LinkedIn · GitHub</div>
        </div>
      </div>

      {/* 2-Column A4 Body */}
      <div className="grid grid-cols-12 gap-6">
        {/* Main Column: Experience & Flagship Work */}
        <div className="col-span-8 space-y-5">
          <section>
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#B45309] border-b border-[#E7D7C1] pb-1 mb-2.5">
              {locale === 'en' ? 'Work History & Leadership' : 'الخبرات المهنية'}
            </h2>
            <div className="space-y-3">
              {data.experiences.map((exp) => (
                <div key={exp.id}>
                  <div className="flex justify-between items-baseline">
                    <strong className="text-xs text-[#110B06]">{exp.role[locale]}</strong>
                    <span className="font-mono text-[10px] text-[#78614A]">{exp.period}</span>
                  </div>
                  <div className="text-[10.5px] font-semibold text-[#92400E]">
                    {exp.organization[locale]} · {exp.location[locale]}
                  </div>
                  <p className="text-[10.5px] text-[#3B2E22] mt-0.5">{exp.summary[locale]}</p>
                  <ul className="list-disc ps-4 mt-1 text-[10px] text-[#4A3B2C]">
                    {exp.achievements.map((a, i) => (
                      <li key={i}>{a[locale]}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#B45309] border-b border-[#E7D7C1] pb-1 mb-2.5">
              {locale === 'en' ? 'Flagship Design & Digital Lab Projects' : 'أبرز المشاريع والتطبيقات'}
            </h2>
            <div className="grid grid-cols-2 gap-2.5">
              {data.designProjects.slice(0, 4).map((p) => (
                <div key={p.id} className="border border-[#E7D7C1] rounded p-2">
                  <div className="font-bold text-[11px] text-[#110B06]">{p.title[locale]}</div>
                  <div className="text-[9.5px] text-[#92400E]">
                    {p.discipline} · {p.year}
                  </div>
                  <p className="text-[10px] text-[#4A3B2C] mt-0.5">{p.subtitle[locale]}</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Sidebar Column: Languages, Stack, Certificates, Awards */}
        <div className="col-span-4 space-y-4">
          <section>
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#B45309] border-b border-[#E7D7C1] pb-1 mb-2">
              {locale === 'en' ? 'Languages' : 'اللغات'}
            </h2>
            <div className="space-y-1">
              {data.languages.map((l) => (
                <div key={l.id} className="flex justify-between text-[10.5px]">
                  <span className="font-medium">{l.name[locale]}</span>
                  <span className="font-mono text-[#92400E]">{l.cefr}</span>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#B45309] border-b border-[#E7D7C1] pb-1 mb-2">
              {locale === 'en' ? 'Software & Tech Stack' : 'البرامج والتقنيات'}
            </h2>
            <p className="text-[10px] text-[#3B2E22] leading-relaxed">
              {data.software.map((s) => `${s.name} (${s.proficiency}%)`).join(' · ')}
            </p>
          </section>

          <section>
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#B45309] border-b border-[#E7D7C1] pb-1 mb-2">
              {locale === 'en' ? 'Certificates' : 'الشهادات'}
            </h2>
            <div className="space-y-1.5">
              {data.certificates.map((c) => (
                <div key={c.id}>
                  <div className="font-semibold text-[10.5px]">{c.title[locale]}</div>
                  <div className="text-[9.5px] text-[#6B543E]">
                    {c.issuer[locale]} · {c.date}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#B45309] border-b border-[#E7D7C1] pb-1 mb-2">
              {locale === 'en' ? 'Awards' : 'الجوائز'}
            </h2>
            <div className="space-y-1.5">
              {data.awards.map((a) => (
                <div key={a.id}>
                  <div className="font-semibold text-[10.5px]">{a.title[locale]}</div>
                  <div className="text-[9.5px] text-[#6B543E]">
                    {a.body[locale]} · {a.year}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
