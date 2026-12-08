export default function InteractiveBackground() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none -z-10 opacity-[0.035] mix-blend-overlay"
      style={{
        backgroundImage:
          'radial-gradient(rgba(255,255,255,0.75) 0.5px, transparent 0.5px)',
        backgroundSize: '3px 3px',
      }}
    />
  );
}
