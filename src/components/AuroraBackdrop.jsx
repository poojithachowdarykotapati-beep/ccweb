import React from 'react';

export default function AuroraBackdrop({ theme }) {
  const isDark = theme === 'dark';

  return (
    <div
      className="no-print fixed inset-0 z-0 overflow-hidden pointer-events-none select-none"
      aria-hidden="true"
    >
      {/* Crisp Solid Executive Canvas */}
      <div
        className={`absolute inset-0 ${
          isDark ? 'bg-[#0B1120]' : 'bg-[#F8FAFC]'
        }`}
      />

      {/* Subtle architectural dot-grid for depth without hurting readability */}
      <div
        className="bg-arch-grid absolute inset-0"
        style={{
          maskImage:
            'radial-gradient(ellipse 80% 70% at 50% 0%, #000 35%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 80% 70% at 50% 0%, #000 35%, transparent 100%)',
        }}
      />

      {/* Very soft corner ambient tints (whisper-subtle so text stays razor sharp) */}
      <div
        className={`absolute -top-32 left-1/4 h-[420px] w-[620px] rounded-full blur-[120px] ${
          isDark ? 'bg-blue-600/[0.14]' : 'bg-blue-500/[0.08]'
        }`}
      />
      <div
        className={`absolute -top-24 right-0 h-[360px] w-[480px] rounded-full blur-[120px] ${
          isDark ? 'bg-indigo-600/[0.12]' : 'bg-indigo-500/[0.06]'
        }`}
      />
      <div
        className={`absolute bottom-0 left-0 h-[320px] w-[500px] rounded-full blur-[120px] ${
          isDark ? 'bg-sky-700/[0.08]' : 'bg-sky-400/[0.06]'
        }`}
      />
    </div>
  );
}
