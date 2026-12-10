import { useState } from 'react';
import { ENGINEERING_DOMAINS, ENGINEERING_NODES } from '../data/portfolioData';

export function SystemsConstellation() {
  const [selectedNodeId, setSelectedNodeId] = useState<string>('TypeScript');
  const [activeDomainId, setActiveDomainId] = useState<string>('all');

  const selectedNode =
    ENGINEERING_NODES.find((n) => n.id === selectedNodeId) ?? ENGINEERING_NODES[0];

  const connectedSet = new Set([selectedNode.id, ...selectedNode.connections]);

  return (
    <section
      id="systems"
      className="relative border-t border-white/[0.08] bg-[#06090E] bg-engineering-grid py-24 sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="mb-14 flex flex-col justify-between gap-6 border-b border-white/[0.08] pb-10 lg:flex-row lg:items-end">
          <div>
            <div className="mb-4 flex items-center gap-3 font-mono-tech text-xs text-[#858C93]">
              <span className="text-[#0FD759] tabular-nums">03</span>
              <span aria-hidden="true">/</span>
              <span>Engineering &amp; Technology</span>
            </div>
            <h2 className="font-display text-[clamp(2rem,4vw,3.35rem)] font-semibold leading-[1.08] tracking-[-0.025em] text-[#E8ECEA]">
              How the disciplines connect.
            </h2>
          </div>

          <p className="max-w-[46ch] text-sm leading-relaxed text-[#858C93] sm:text-base">
            No invented skill percentages. Select any capability below to inspect its architectural
            role and how it couples with surrounding layers of the stack.
          </p>
        </div>

        {/* Domain Filter Strip */}
        <div className="mb-10 flex flex-wrap items-center gap-2" role="group" aria-label="Filter engineering domains">
          <button
            type="button"
            onClick={() => setActiveDomainId('all')}
            className={`px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 border ${
              activeDomainId === 'all'
                ? 'border-[#0FD759] bg-[#0FD759]/12 text-[#0FD759]'
                : 'border-white/[0.09] text-[#858C93] hover:text-[#E8ECEA]'
            }`}
          >
            All Disciplines
          </button>
          {ENGINEERING_DOMAINS.map((domain) => (
            <button
              key={domain.id}
              type="button"
              onClick={() => {
                setActiveDomainId(domain.id);
                setSelectedNodeId(domain.nodes[0]);
              }}
              className={`px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 border ${
                activeDomainId === domain.id
                  ? 'border-[#0FD759] bg-[#0FD759]/12 text-[#0FD759]'
                  : 'border-white/[0.09] text-[#858C93] hover:text-[#E8ECEA]'
              }`}
            >
              {domain.index}. {domain.title}
            </button>
          ))}
        </div>

        {/* Interactive Constellation Grid + Live Inspector */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          {/* Left 8 Columns: 4 Interconnected Disciplines */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-8">
            {ENGINEERING_DOMAINS.filter(
              (d) => activeDomainId === 'all' || d.id === activeDomainId
            ).map((domain) => (
              <div
                key={domain.id}
                className="border border-white/[0.09] bg-[#05070A]/90 p-6 transition-colors"
              >
                <div className="flex items-baseline justify-between gap-2 border-b border-white/[0.07] pb-4">
                  <div>
                    <span className="font-mono-tech text-xs text-[#0FD759] tabular-nums">
                      {domain.index}
                    </span>
                    <h3 className="mt-1 font-display text-xl font-semibold text-[#E8ECEA]">
                      {domain.title}
                    </h3>
                  </div>
                  <span className="font-mono-tech text-[11px] text-[#858C93] text-right">
                    {domain.subtitle}
                  </span>
                </div>

                <p className="mt-4 text-xs leading-relaxed text-[#858C93]">{domain.description}</p>

                {/* Interactive Node Matrix */}
                <div className="mt-5 flex flex-wrap gap-2">
                  {domain.nodes.map((nodeName) => {
                    const isPrimary = selectedNode.id === nodeName;
                    const isConnected = connectedSet.has(nodeName);
                    return (
                      <button
                        key={nodeName}
                        type="button"
                        onClick={() => setSelectedNodeId(nodeName)}
                        onMouseEnter={() => setSelectedNodeId(nodeName)}
                        className={`px-3 py-1.5 font-mono-tech text-xs transition-all duration-150 border whitespace-nowrap shrink-0 ${
                          isPrimary
                            ? 'border-[#0FD759] bg-[#0FD759] text-[#05070A] font-medium'
                            : isConnected
                            ? 'border-[#0FD759]/55 bg-[#0FD759]/10 text-[#0FD759]'
                            : 'border-white/[0.1] bg-[#091017] text-[#E8ECEA]/75 hover:border-white/30'
                        }`}
                      >
                        {nodeName}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Right 4 Columns: Active Node Relationship Inspector */}
          <aside className="lg:col-span-4 border border-white/[0.1] bg-[#081018] p-6 sm:p-8 lg:sticky lg:top-24">
            <div className="flex items-center justify-between border-b border-white/[0.08] pb-4 font-mono-tech text-xs">
              <span className="text-[#0FD759]">Selected capability</span>
              <span className="text-[#858C93]">
                {ENGINEERING_DOMAINS.find((d) => d.id === selectedNode.domainId)?.title}
              </span>
            </div>

            <h3 className="mt-5 font-display text-2xl font-semibold text-[#E8ECEA]">
              {selectedNode.label}
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-[#858C93]">{selectedNode.role}</p>

            <div className="mt-7 border-t border-white/[0.08] pt-5">
              <span className="block font-mono-tech text-xs text-[#858C93]">
                Directly coupled layers ({selectedNode.connections.length})
              </span>
              <div className="mt-3 flex flex-col divide-y divide-white/[0.06] border border-white/[0.07] bg-[#05070A]/75">
                {selectedNode.connections.map((connId) => {
                  const target = ENGINEERING_NODES.find((n) => n.id === connId);
                  return (
                    <button
                      key={connId}
                      type="button"
                      onClick={() => setSelectedNodeId(connId)}
                      className="flex items-center justify-between px-3.5 py-2.5 text-left transition-colors hover:bg-[#0A1720]"
                    >
                      <span className="font-mono-tech text-xs text-[#0FD759]">{connId}</span>
                      <span className="text-[11px] text-[#858C93] truncate max-w-[180px]">
                        {target?.role}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
