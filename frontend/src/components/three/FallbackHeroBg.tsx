export function FallbackHeroBg() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 70% 50% at 72% 24%, rgba(192,38,211,0.32) 0%, transparent 62%), radial-gradient(ellipse 58% 44% at 15% 84%, rgba(151,71,255,0.26) 0%, transparent 64%), radial-gradient(ellipse 46% 38% at 88% 72%, rgba(33,212,253,0.18) 0%, transparent 60%), #06040F',
        }}
      />
      <div
        className="absolute -rotate-12 top-[28%] left-[-10%] right-[-10%] h-40 blur-[70px] opacity-40"
        style={{
          background: 'linear-gradient(90deg, #9747FF 0%, #E879F9 52%, #21D4FD 100%)',
        }}
      />
      <div className="absolute inset-0 cyber-grid opacity-35" />
    </div>
  );
}
