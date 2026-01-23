import { useEffect, useRef } from "react";

export const TelemetryLine = () => {
  const pathRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const path = pathRef.current;
    if (!path) return;

    const length = path.getTotalLength();
    path.style.strokeDasharray = `${length}`;
    path.style.strokeDashoffset = `${length}`;

    const animate = () => {
      path.style.transition = "none";
      path.style.strokeDashoffset = `${length}`;

      requestAnimationFrame(() => {
        path.style.transition = "stroke-dashoffset 3s ease-out";
        path.style.strokeDashoffset = "0";
      });
    };

    animate();
    const interval = setInterval(animate, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="absolute bottom-0 left-0 right-0 h-20 overflow-hidden opacity-40">
      <svg
        viewBox="0 0 1200 80"
        className="w-full h-full"
        preserveAspectRatio="none"
      >
        {/* Grid lines */}
        {[...Array(30)].map((_, i) => (
          <line
            key={i}
            x1={i * 40}
            y1="0"
            x2={i * 40}
            y2="80"
            stroke="hsl(var(--border))"
            strokeWidth="0.5"
            opacity="0.3"
          />
        ))}
        {[...Array(5)].map((_, i) => (
          <line
            key={`h-${i}`}
            x1="0"
            y1={i * 20}
            x2="1200"
            y2={i * 20}
            stroke="hsl(var(--border))"
            strokeWidth="0.5"
            opacity="0.3"
          />
        ))}

        {/* Telemetry waveform */}
        <path
          ref={pathRef}
          d="M0,40 L50,40 L80,20 L120,60 L160,35 L200,45 L250,25 L300,55 L350,30 L400,40 L450,20 L500,50 L550,35 L600,40 L650,25 L700,55 L750,30 L800,45 L850,20 L900,50 L950,35 L1000,40 L1050,30 L1100,45 L1150,40 L1200,40"
          fill="none"
          stroke="hsl(var(--primary))"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Animated dots */}
        <circle cx="300" cy="55" r="3" fill="hsl(var(--primary))" className="animate-pulse-glow" />
        <circle cx="700" cy="55" r="3" fill="hsl(var(--primary))" className="animate-pulse-glow" style={{ animationDelay: "0.5s" }} />
        <circle cx="1000" cy="40" r="3" fill="hsl(var(--primary))" className="animate-pulse-glow" style={{ animationDelay: "1s" }} />
      </svg>
    </div>
  );
};
