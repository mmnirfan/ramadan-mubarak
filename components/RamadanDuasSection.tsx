'use client'

import { BookOpen, ChevronDown } from 'lucide-react'
import { useLanguage } from '@/lib/i18n'
import { RAMADAN_DUAS } from '@/lib/ramadan-duas'

export function RamadanDuasSection() {
  const { t } = useLanguage()

  return (
    <section className="relative z-10 px-6 py-16" aria-labelledby="ramadan-duas-title">
      <div className="mx-auto max-w-4xl">
        <div className="mb-10 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-4 py-2">
            <BookOpen className="h-4 w-4 text-amber-400" />
            <span className="text-sm font-medium text-amber-200">{t.ramadanDuas.badge}</span>
          </div>
          <h2 id="ramadan-duas-title" className="mb-3 font-display text-3xl font-bold text-white md:text-4xl">
            {t.ramadanDuas.title}
          </h2>
          <p className="text-slate-400">{t.ramadanDuas.subtitle}</p>
        </div>

        <div className="space-y-3">
          {t.ramadanDuas.items.map((question, index) => (
            <details key={question} className="group glass-card overflow-hidden rounded-2xl">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 text-start text-amber-100 transition-colors hover:bg-amber-500/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-amber-400 [&::-webkit-details-marker]:hidden">
                <span className="flex items-center gap-3">
                  <span className="font-body text-xs font-semibold tabular-nums text-amber-500/70">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="font-semibold">{question}</span>
                </span>
                <ChevronDown
                  aria-hidden="true"
                  className="h-5 w-5 shrink-0 text-amber-400 transition-transform duration-200 group-open:rotate-180"
                />
              </summary>
              <div className="border-t border-amber-500/15 px-5 py-7">
                <p lang="ar" dir="rtl" className="font-arabic text-center text-2xl leading-loose text-amber-100 md:text-3xl">
                  {RAMADAN_DUAS[index]}
                </p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
