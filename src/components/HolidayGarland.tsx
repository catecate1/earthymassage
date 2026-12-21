import { useId } from "react";

/** Decorative, tiled holly frame: leaf sizes stay consistent on every screen. */
const HolidayGarland = () => {
  const id = useId().replace(/:/g, "");
  const sprig = (
    <g>
      <path d="M-4 22 Q34 14 76 22" fill="none" stroke="hsl(var(--pine))" strokeWidth="3" />
      <g fill="hsl(var(--pine))" stroke="hsl(var(--sage))" strokeWidth="0.7">
        <path d="M30 21 Q13 22 5 9 L12 10 L13 3 L20 8 L26 5 Q26 15 30 21Z" />
        <path d="M33 20 Q38 6 52 3 L50 10 L58 12 L51 17 L55 23 Q43 25 33 20Z" />
        <path d="M31 22 Q18 27 16 38 L23 34 L28 39 L30 32 L37 34 Q38 27 31 22Z" />
        <path d="M62 21 Q60 8 69 4 L70 10 L77 9 L74 16 L79 20 Q71 25 62 21Z" />
      </g>
      <g fill="hsl(var(--bulb-red))" stroke="hsl(var(--background))" strokeWidth="0.6">
        <circle cx="30" cy="18" r="4" />
        <circle cx="37" cy="21" r="4" />
        <circle cx="30" cy="25" r="4" />
      </g>
      <g fill="hsl(var(--background) / 0.7)">
        <circle cx="29" cy="17" r="1" />
        <circle cx="36" cy="20" r="1" />
        <circle cx="29" cy="24" r="1" />
      </g>
    </g>
  );

  return (
    <svg aria-hidden="true" className="absolute inset-0 h-full w-full pointer-events-none rounded-lg overflow-hidden">
      <defs>
        <pattern id={`${id}-horizontal`} width="72" height="40" patternUnits="userSpaceOnUse">
          {sprig}
        </pattern>
        <pattern id={`${id}-vertical`} width="72" height="40" patternUnits="userSpaceOnUse" patternTransform="rotate(90)">
          {sprig}
        </pattern>
      </defs>
      <rect width="100%" height="40" fill={`url(#${id}-horizontal)`} />
      <rect y="100%" width="100%" height="40" transform="translate(0 -40)" fill={`url(#${id}-horizontal)`} />
      <rect width="40" height="100%" fill={`url(#${id}-vertical)`} />
      <rect x="100%" width="40" height="100%" transform="translate(-40 0)" fill={`url(#${id}-vertical)`} />
    </svg>
  );
};

export default HolidayGarland;