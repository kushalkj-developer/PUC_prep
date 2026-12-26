export function Background() {
  return (
    <div
      data-nova-bg
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#070B14] print:hidden"
      aria-hidden="true"
    >
      {/* Subtle cerulean atmospheric glow behind top-right hero */}
      <div
        className="absolute -right-40 -top-40 h-[620px] w-[620px] rounded-full opacity-[0.16]"
        style={{
          background: 'radial-gradient(circle, #38BDF8 0%, rgba(56,189,248,0) 70%)',
        }}
      />
      {/* Quiet indigo depth wash bottom-left */}
      <div
        className="absolute -bottom-56 -left-44 h-[560px] w-[560px] rounded-full opacity-[0.12]"
        style={{
          background: 'radial-gradient(circle, #818CF8 0%, rgba(129,140,248,0) 70%)',
        }}
      />
      {/* Warm amber horizon accent, very subtle */}
      <div
        className="absolute left-1/3 top-1/2 h-[420px] w-[420px] -translate-y-1/2 rounded-full opacity-[0.06]"
        style={{
          background: 'radial-gradient(circle, #F59E0B 0%, rgba(245,158,11,0) 72%)',
        }}
      />
      {/* Architectural blueprint micro-grid */}
      <div
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(148,163,184,0.6) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.6) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />
      {/* Top hairline vignette */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#070B14]/40 via-transparent to-[#070B14]/85" />
    </div>
  );
}
