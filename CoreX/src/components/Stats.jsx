import { useEffect, useMemo, useState } from "react";

function useCountUp(target, duration = 1200) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    const start = performance.now();
    const toNumber = Number(target);

    if (Number.isNaN(toNumber)) return;

    let rafId;

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // easeOutCubic
      setValue(Math.round(toNumber * eased));

      if (progress < 1) rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [target, duration]);

  return value;
}

const StatCard = ({ stat, delayMs }) => {
  const count = useCountUp(stat.number, 1200);

  return (
    <div
      className="group relative stats-card"
      style={{ animationDelay: `${delayMs}ms` }}
    >
      {/* card */}
      <div className="glass-card rounded-[2.2rem] p-10 border border-white/10 relative overflow-hidden">
        {/* background glow */}
        <div className="absolute -inset-10 bg-gradient-to-r from-blue-500/10 via-emerald-500/10 to-purple-500/10 blur-3xl opacity-70" />

        {/* ring wrapper */}
        <div className="relative mx-auto w-40 h-40 flex items-center justify-center">
          {/* pulse glow */}
          <div className="absolute inset-0 rounded-full bg-emerald-400/25 blur-2xl glow-pulse" />

          {/* rotating ring */}
          <div className="absolute inset-0 ring-spin">
            <div
              className="w-full h-full rounded-full"
              style={{
                background:
                  "conic-gradient(#2DD4BF 0deg 35deg, rgba(255,255,255,0.08) 35deg 55deg, #2563EB 55deg 90deg, rgba(255,255,255,0.08) 90deg 110deg, #2DD4BF 110deg 150deg, rgba(255,255,255,0.08) 150deg 170deg, #2563EB 170deg 215deg, rgba(255,255,255,0.08) 215deg 235deg, #2DD4BF 235deg 275deg, rgba(255,255,255,0.08) 275deg 295deg, #2563EB 295deg 330deg, rgba(255,255,255,0.08) 330deg 360deg)",
                maskImage:
                  "radial-gradient(transparent 58%, black 59%)",
                WebkitMaskImage:
                  "radial-gradient(transparent 58%, black 59%)",
              }}
            />
          </div>

          {/* center */}
          <div className="relative w-[118px] h-[118px] rounded-full bg-black/70 border border-white/10 flex items-center justify-center backdrop-blur-md">
            <div className="text-center">
              <div className="font-display font-bold text-4xl text-white">
                {stat.prefix}
                {count}
                {stat.suffix}
              </div>
              <div className="text-[11px] tracking-[0.25em] text-gray-400 mt-2">
                {stat.label}
              </div>
            </div>
          </div>
        </div>

        {/* description */}
        <p className="mt-8 text-gray-300/90 text-sm leading-relaxed">
          {stat.desc}
        </p>

        {/* hover shine */}
        <div className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
          <div className="absolute -top-24 -left-24 w-64 h-64 bg-white/10 rotate-12 blur-2xl" />
        </div>
      </div>
    </div>
  );
};

const Stats = () => {
  const stats = useMemo(
    () => [
      {
        number: 100,
        prefix: "",
        suffix: "%",
        label: "TRUST",
        desc: "We build long-term partnerships with transparent communication and reliable delivery.",
      },
      {
        number: 5,
        prefix: "+",
        suffix: "",
        label: "PROJECTS",
        desc: "From concept to launch — modern, scalable projects with clean UX and solid code.",
      },
      {
        number: 5,
        prefix: "+",
        suffix: "",
        label: "YEARS",
        desc: "Hands-on experience across web, UI/UX, and modern front-end engineering.",
      },
    ],
    []
  );

  return (
    <section className="py-24 bg-black border-t border-gray-900 relative overflow-hidden">
      {/* background */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-600/5 via-transparent to-emerald-600/5 pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {stats.map((stat, i) => (
            <StatCard key={stat.label} stat={stat} delayMs={i * 150} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
