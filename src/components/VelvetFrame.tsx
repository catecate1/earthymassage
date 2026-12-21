import { useId } from "react";

const VelvetFrame = () => {
  const id = useId().replace(/:/g, "");
  const ribbon = (
    <g>
      <path d="M-1 10 Q20 0 40 10 T81 10 L81 32 Q60 22 40 32 T-1 32Z" fill={`url(#${id}-velvet)`} />
      <path d="M-1 10 Q20 0 40 10 T81 10 M-1 32 Q20 42 40 32 T81 32" fill="none" stroke={`url(#${id}-gold)`} strokeWidth="3" />
      <path d="M-1 14 Q20 4 40 14 T81 14 M-1 28 Q20 38 40 28 T81 28" fill="none" stroke="hsl(var(--velvet-gold) / 0.5)" strokeWidth="0.7" />
      <path d="M0 20 Q20 10 40 20 T80 20" fill="none" stroke="hsl(var(--velvet-light) / 0.3)" strokeWidth="2" />
    </g>
  );

  return (
    <svg aria-hidden="true" className="absolute inset-0 h-full w-full pointer-events-none rounded-lg overflow-hidden">
      <defs>
        <linearGradient id={`${id}-velvet`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="hsl(var(--velvet-dark))" />
          <stop offset="0.35" stopColor="hsl(var(--velvet-red))" />
          <stop offset="0.5" stopColor="hsl(var(--velvet-light))" />
          <stop offset="0.7" stopColor="hsl(var(--velvet-red))" />
          <stop offset="1" stopColor="hsl(var(--velvet-dark))" />
        </linearGradient>
        <linearGradient id={`${id}-gold`} x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="hsl(var(--velvet-gold))" />
          <stop offset="0.5" stopColor="hsl(var(--cream))" />
          <stop offset="1" stopColor="hsl(var(--warm-gold))" />
        </linearGradient>
        <pattern id={`${id}-horizontal`} width="80" height="42" patternUnits="userSpaceOnUse">{ribbon}</pattern>
        <pattern id={`${id}-vertical`} width="80" height="42" patternUnits="userSpaceOnUse" patternTransform="rotate(90)">{ribbon}</pattern>
      </defs>
      <rect width="100%" height="42" fill={`url(#${id}-horizontal)`} />
      <rect y="100%" width="100%" height="42" transform="translate(0 -42)" fill={`url(#${id}-horizontal)`} />
      <rect width="42" height="100%" fill={`url(#${id}-vertical)`} />
      <rect x="100%" width="42" height="100%" transform="translate(-42 0)" fill={`url(#${id}-vertical)`} />
    </svg>
  );
};

export default VelvetFrame;