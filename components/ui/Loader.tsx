export default function Loader() {
  return (
    <div
      className="hyperspace-layer flex items-center justify-center"
      role="status"
      aria-label="Loading"
    >
      <div className="flex flex-col items-center gap-5">
        {/* Animated vertical bar */}
        <div
          style={{
            width: "2px",
            height: "36px",
            background: "var(--electric-blue)",
            boxShadow: "var(--glow-blue)",
            animation: "glowPulse 1.5s ease-in-out infinite",
          }}
          aria-hidden="true"
        />
        <p
          className="font-mono text-xs uppercase tracking-widest"
          style={{ color: "var(--cyber-cyan)" }}
        >
          Initializing...
        </p>
      </div>
    </div>
  );
}
