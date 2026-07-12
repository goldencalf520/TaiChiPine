type BambooBackgroundProps = {
  /** Extra classes for the wrapper (e.g. to tweak opacity per section). */
  className?: string;
};

/**
 * Decorative ink-brush bamboo backdrop. Purely atmospheric: absolutely
 * positioned, non-interactive and hidden from assistive tech. Colours come
 * from the `--bamboo` theme token via `currentColor`, so it adapts if the
 * palette changes.
 */
export function BambooBackground({ className = "" }: BambooBackgroundProps) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {/* Soft green wash so the whole section reads as a bamboo grove. */}
      <div className="absolute inset-0 bg-gradient-to-br from-bamboo/[0.06] via-transparent to-bamboo/[0.12]" />

      {/* Left grove — leaves reach inward. */}
      <BambooStalks className="absolute -left-6 top-0 hidden h-full w-36 text-bamboo opacity-[0.16] sm:block md:w-44" />

      {/* Right grove — mirrored, a touch denser. */}
      <BambooStalks
        mirrored
        className="absolute -right-4 top-0 h-full w-40 text-bamboo opacity-[0.2] md:w-52"
      />
    </div>
  );
}

function BambooStalks({
  mirrored = false,
  className = "",
}: {
  mirrored?: boolean;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 160 800"
      preserveAspectRatio="xMidYMax slice"
      fill="none"
      className={className}
      style={mirrored ? { transform: "scaleX(-1)" } : undefined}
    >
      {/* Culms (stalks) with node bands. */}
      <g stroke="currentColor" strokeLinecap="round">
        <line x1="34" y1="-20" x2="34" y2="820" strokeWidth="7" />
        <line x1="96" y1="-20" x2="96" y2="820" strokeWidth="5" opacity="0.7" />

        {/* Node rings on the front stalk. */}
        {[110, 250, 400, 560, 710].map((y) => (
          <line
            key={y}
            x1="28"
            y1={y}
            x2="40"
            y2={y}
            strokeWidth="7"
            opacity="0.55"
          />
        ))}
      </g>

      {/* Leaf clusters, breathing gently like slow airflow. */}
      <g fill="currentColor" className="animate-breathe">
        <LeafCluster x={40} y={150} />
        <LeafCluster x={40} y={430} scale={1.15} />
        <LeafCluster x={102} y={300} scale={0.85} />
        <LeafCluster x={102} y={620} />
      </g>
    </svg>
  );
}

/** A fan of three lanceolate leaves fanning up-and-out from a node. */
function LeafCluster({
  x,
  y,
  scale = 1,
}: {
  x: number;
  y: number;
  scale?: number;
}) {
  const leaf = "M0 0 C 16 -8 40 -9 62 0 C 40 9 16 8 0 0 Z";
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d={leaf} transform="rotate(-32)" opacity="0.85" />
      <path d={leaf} transform="rotate(-8)" />
      <path d={leaf} transform="rotate(18)" opacity="0.7" />
    </g>
  );
}
