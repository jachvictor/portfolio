import { useState } from 'react';
import { motion } from 'motion/react';
import { HUMAN_PRINCIPLES, LAB_EXPLORATIONS } from '../data/portfolioData';

export function LabSection() {
  const [activeLabId, setActiveLabId] = useState(LAB_EXPLORATIONS[0].id);
  const activeLab =
    LAB_EXPLORATIONS.find((item) => item.id === activeLabId) ?? LAB_EXPLORATIONS[0];

  return (
    <>
      {/* 04 — CURRENT FOCUS / ACTIVE WORKSHOP LAB */}
      <section
        id="lab"
        className="relative border-t border-white/[0.08] bg-[#05070A] py-24 sm:py-28 lg:py-36"
      >
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="mb-14 flex flex-col justify-between gap-6 border-b border-white/[0.08] pb-10 lg:flex-row lg:items-end">
            <div>
              <div className="mb-4 flex items-center gap-3 font-mono-tech text-xs text-[#858C93]">
                <span className="text-[#0FD759] tabular-nums">04</span>
                <span aria-hidden="true">/</span>
                <span>Current focus &amp; active lab</span>
              </div>
              <h2 className="font-display text-[clamp(2rem,4vw,3.35rem)] font-semibold leading-[1.08] tracking-[-0.025em] text-[#E8ECEA]">
                Inside the workshop.
              </h2>
            </div>
            <p className="max-w-[46ch] text-sm leading-relaxed text-[#858C93] sm:text-base">
              Working notes, open engineering questions, and active lines of exploration as I deepen
              my craft in software systems, AI, and automation.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-stretch">
            {/* Left: Lab Notebook Index */}
            <div className="lg:col-span-5 flex flex-col border-t border-white/[0.09]" role="tablist" aria-label="Lab explorations">
              {LAB_EXPLORATIONS.map((item) => {
                const isActive = item.id === activeLabId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveLabId(item.id)}
                    className={`flex flex-col gap-1.5 border-b border-white/[0.09] px-4 py-5 text-left transition-colors ${
                      isActive
                        ? 'bg-[#0A1720]/80 text-[#E8ECEA]'
                        : 'text-[#858C93] hover:bg-white/[0.015] hover:text-[#E8ECEA]'
                    }`}
                  >
                    <div className="flex items-center justify-between font-mono-tech text-xs">
                      <span className={isActive ? 'text-[#0FD759]' : 'text-[#858C93]'}>
                        {item.index} · {item.area}
                      </span>
                      {isActive && <span className="text-[#0FD759]">Reading</span>}
                    </div>
                    <span className="font-display text-lg font-medium text-[#E8ECEA]">
                      {item.title}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Right: Active Notebook Sheet */}
            <div className="lg:col-span-7 border border-white/[0.09] bg-[#080E14] p-7 sm:p-10 flex flex-col justify-between">
              <motion.div
                key={activeLab.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="font-mono-tech text-xs text-[#0FD759]">
                  {activeLab.index} / {activeLab.area}
                </div>

                <h3 className="mt-3 font-display text-2xl font-semibold text-[#E8ECEA] sm:text-3xl">
                  {activeLab.title}
                </h3>

                <div className="mt-6 border-t border-white/[0.08] pt-5">
                  <span className="block font-mono-tech text-xs text-[#858C93]">
                    Working hypothesis
                  </span>
                  <p className="mt-2 text-base leading-relaxed text-[#E8ECEA]/95">
                    {activeLab.hypothesis}
                  </p>
                </div>

                <div className="mt-6 border-t border-white/[0.08] pt-5">
                  <span className="block font-mono-tech text-xs text-[#858C93]">
                    Notes from practice
                  </span>
                  <ul className="mt-3 space-y-3">
                    {activeLab.notes.map((note, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3 text-sm leading-relaxed text-[#858C93]"
                      >
                        <span className="font-mono-tech text-xs text-[#0FD759] mt-0.5 tabular-nums">
                          0{idx + 1}
                        </span>
                        <span className="text-[#E8ECEA]/85">{note}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>

              <div className="mt-8 border-t border-white/[0.08] pt-5">
                <span className="block font-mono-tech text-xs text-[#67E8F9]">
                  Open question in progress
                </span>
                <p className="mt-2 font-display text-lg text-[#E8ECEA]">
                  &ldquo;{activeLab.currentQuestion}&rdquo;
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 05 — PERSONALITY / HUMAN PRINCIPLES */}
      <section className="relative border-t border-white/[0.08] bg-[#060A0F] py-24 sm:py-28">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="flex items-center gap-3 font-mono-tech text-xs text-[#858C93]">
                <span className="text-[#0FD759] tabular-nums">05</span>
                <span aria-hidden="true">/</span>
                <span>Operating ethos</span>
              </div>
              <h2 className="mt-4 font-display text-3xl font-semibold leading-tight text-[#E8ECEA]">
                How I approach the work.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#858C93]">
                Tools change every few years. The habits behind how you reason, debug, and care
                about craft compound over a career.
              </p>
            </div>

            <div className="lg:col-span-8 divide-y divide-white/[0.08] border-t border-b border-white/[0.08]">
              {HUMAN_PRINCIPLES.map((item, idx) => (
                <motion.div
                  key={item.index}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.4, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                  className="grid grid-cols-1 gap-3 py-7 sm:grid-cols-12 sm:items-baseline"
                >
                  <span className="font-mono-tech text-xs text-[#0FD759] tabular-nums sm:col-span-1">
                    {item.index}
                  </span>
                  <h3 className="font-display text-xl font-medium text-[#E8ECEA] sm:col-span-6">
                    {item.statement}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#858C93] sm:col-span-5">
                    {item.context}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
