import type { SVGProps } from 'react';

const CLOUD_HIGH = 'M7 15h10.5a3.5 3.5 0 0 0 .4-6.98A5.5 5.5 0 0 0 7.3 7.1 4 4 0 0 0 7 15z';
const CLOUD_LOW = 'M9 20h8.5a3 3 0 0 0 .3-5.98 4.5 4.5 0 0 0-8.6-1A3.5 3.5 0 0 0 9 20z';

const PATHS = {
  sun: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41',
  download: 'M12 3v12M7 10l5 5 5-5M5 21h14',
  moon: 'M20.5 14.5A8.5 8.5 0 1 1 9.5 3.5a7 7 0 0 0 11 11z',
  cloud: 'M7 18h10.5a3.5 3.5 0 0 0 .4-6.98A5.5 5.5 0 0 0 7.3 10.1 4 4 0 0 0 7 18z',
  cloudSun: `M8 2.5V4M3.2 4.7l1 1M2 9.5h1.5M12.8 4.7l-1 1M5.6 11.4A3.5 3.5 0 1 1 11.6 8 ${CLOUD_LOW}`,
  cloudMoon: `M10 3a4.5 4.5 0 1 0 2.6 8.2A4 4 0 0 1 10 3z ${CLOUD_LOW}`,
  rain: `${CLOUD_HIGH}M8 18l-1 3M12 18l-1 3M16 18l-1 3`,
  drizzle: `${CLOUD_HIGH}M8 19h.01M12 19h.01M16 19h.01M10 21.5h.01M14 21.5h.01`,
  snow: `${CLOUD_HIGH}M8 18v3M6.5 19.5h3M12 18v3M10.5 19.5h3M16 18v3M14.5 19.5h3`,
  thunder: `${CLOUD_HIGH}M13 15l-2.5 3.5h3.5L11.5 22`,
  fog: 'M4 9h16M6 13h12M4 17h16M8 21h8',
  search: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-3.5-3.5',
  locate: 'M3 11l18-8-8 18-2-8-8-2z',
  droplet: 'M12 3s6 6.4 6 11a6 6 0 0 1-12 0c0-4.6 6-11 6-11z',
  wind: 'M3 8h11a3 3 0 1 0-3-3M3 12h16a3 3 0 1 1-3 3M3 16h8',
  gauge: 'M12 14l4-4M3.5 18a9.5 9.5 0 1 1 17 0',
  sunrise: 'M12 3v6M8.5 6.5L12 3l3.5 3.5M5 13.5l1.4 1.4M19 13.5l-1.4 1.4M2 19h20M7 19a5 5 0 0 1 10 0',
  sunset: 'M12 3v6M8.5 5.5L12 9l3.5-3.5M5 13.5l1.4 1.4M19 13.5l-1.4 1.4M2 19h20M7 19a5 5 0 0 1 10 0',
  check: 'M5 12.5l4.5 4.5L19 7.5',
  trash: 'M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13',
  plus: 'M12 5v14M5 12h14',
  globe: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18',
  arrowUpRight: 'M7 17L17 7M8 7h9v9',
  star: 'M12 3.5l2.6 5.3 5.9.9-4.25 4.1 1 5.8L12 16.9l-5.25 2.7 1-5.8L3.5 9.7l5.9-.9z',
  navigation: 'M12 3l6 17-6-4-6 4z',
  github:
    'M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21',
} as const;

export type IconName = keyof typeof PATHS;

type Props = SVGProps<SVGSVGElement> & { name: IconName; size?: number; label?: string };

export function Icon({ name, size = 20, label, ...rest }: Props) {
  return (
    <svg
      width={size}
      height={size}
      viewBox='0 0 24 24'
      fill='none'
      stroke='currentColor'
      strokeWidth={1.75}
      strokeLinecap='round'
      strokeLinejoin='round'
      {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })}
      {...rest}
    >
      <path d={PATHS[name]} />
    </svg>
  );
}
