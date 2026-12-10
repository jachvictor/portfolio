import { useState } from 'react';
import { motion } from 'motion/react';
import { EVOLUTION_CHAPTERS } from '../data/portfolioData';

export function AboutSection() {
  const [activeIndex, setActiveIndex] = useState(2);
  const current = EVOLUTION_CHAPTERS[activeIndex];

  return (
    <section
      id="about"
      className="relative border-t border-white/[0.08] bg-[#05070A] py-24 sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        {/* Section Kicker */}
        <div className="mb-10 flex items-center gap-3 font-mono-tech text-xs text-[#858C93]">
          <span className="text-[#0FD759] tabular-nums">01</span>
          <span aria-hidden="true">/</span>
          <span>Beyond the code</span>
        </div>

        {/* Oversized Editorial Statement */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-[1040px]"
        >
          <h2 className="font-display text-[clamp(2rem,4.4vw,3.9rem)] font-semibold leading-[1.08] tracking-[-0.025em] text-[#E8ECEA]">
            I don&apos;t just want to make software work.
          </h2>
          <p className="mt-4 font-display text-[clamp(1.5rem,3vw,2.65rem)] font-normal leading-[1.22] tracking-[-0.02em] text-[#858C93]">
            I want to understand <span className="text-[#E8ECEA]">why it works</span>,{' '}
            <span className="text-[#E8ECEA]">how it can work better</span>, and{' '}
            <span className="text-[#0FD759]">what becomes possible</span> when we rethink it.
          </p>
        </motion.div>

        {/* Interactive Progression Explorer */}
        <div className="mt-16 grid grid-cols-1 gap-10 border-t border-white/[0.08] pt-12 lg:grid-cols-12 lg:gap-12">
          {/* Left: Interactive Chapter Selectors */}
          <div className="lg:col-span-5 flex flex-col">
            <p className="mb-5 text-sm text-[#858C93]">
              How my engineering focus has evolved—select a stage to inspect the shift in questions
              I ask.
            </p>

            <div className="flex flex-col border-t border-white/[0.08]" role="tablist" aria-label="Engineering evolution chapters">
              {EVOLUTION_CHAPTERS.map((chapter, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={chapter.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveIndex(idx)}
                    className={`group flex min-h-[56px] items-center justify-between border-b border-white/[0.08] px-3 py-4 text-left transition-colors duration-150 ${
                      isSelected ? 'bg-[#0A1720]/80 text-[#E8ECEA]' : 'text-[#858C93] hover:text-[#E8ECEA]'
                    }`}
                  >
                    <div className="flex items-baseline gap-4">
                      <span
                        className={`font-mono-tech text-xs tabular-nums ${
                          isSelected ? 'text-[#0FD759]' : 'text-[#858C93]'
                        }`}
                      >
                        {chapter.step}
                      </span>
                      <span className="font-display text-lg font-medium">{chapter.label}</span>
                    </div>
                    <span
                      className={`font-mono-tech text-xs transition-transform duration-150 ${
                        isSelected ? 'text-[#0FD759] translate-x-0' : 'text-[#858C93] opacity-0 group-hover:opacity-100'
                      }`}
                    >
                      {isSelected ? 'Active' : 'Inspect'}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Active Stage Deepening */}
          <div className="lg:col-span-7 flex flex-col justify-between bg-[#080E14] border border-white/[0.08] p-7 sm:p-10">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="flex items-center gap-3 font-mono-tech text-xs text-[#0FD759]">
                <span className="tabular-nums">Stage {current.step}</span>
                <span aria-hidden="true">/</span>
                <span className="text-[#858C93]">{current.label}</span>
              </div>

              <h3 className="mt-5 font-display text-2xl font-semibold leading-snug text-[#E8ECEA] sm:text-3xl">
                {current.headline}
              </h3>

              <p className="mt-5 text-base leading-[1.75] text-[#858C93]">{current.body}</p>
            </motion.div>

            <div className="mt-8 border-t border-white/[0.08] pt-6">
              <span className="block font-mono-tech text-xs text-[#858C93]">
                Core engineering question at this stage
              </span>
              <p className="mt-2 font-display text-lg text-[#E8ECEA]">
                &ldquo;{current.questionAsked}&rdquo;
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
