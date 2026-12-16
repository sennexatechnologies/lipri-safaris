import type { SVGProps } from "react";

const icons = {
  arrow: (
    <>
      <path d="M4 12h15m-6-6 6 6-6 6" />
    </>
  ),
  upRight: (
    <>
      <path d="M6 18 18 6M8 6h10v10" />
    </>
  ),
  chevron: <path d="m6 9 6 6 6-6" />,
  left: <path d="m15 18-6-6 6-6" />,
  right: <path d="m9 18 6-6-6-6" />,
  location: (
    <>
      <path d="M20 10c0 5-8 10-8 10S4 15 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
  phone: (
    <path d="M22 16.9v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 3.1 5.2 2 2 0 0 1 5.1 3h3a2 2 0 0 1 2 1.7l.5 2.8a2 2 0 0 1-.6 2L8.7 10.8a16 16 0 0 0 4.5 4.5l1.3-1.3a2 2 0 0 1 2-.6l2.8.5a2 2 0 0 1 1.7 2Z" />
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  calendar: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M16 3v4M8 3v4M3 10h18" />
    </>
  ),
  car: (
    <>
      <path d="m5 11 1.4-4.4A2 2 0 0 1 8.3 5h7.4a2 2 0 0 1 1.9 1.6L19 11M5 18v2m14-2v2" />
      <rect x="3" y="11" width="18" height="7" rx="2" />
      <path d="M7 14.5h2m6 0h2" />
    </>
  ),
  star: (
    <path d="m12 2.8 2.8 5.7 6.3.9-4.6 4.5 1.1 6.3-5.6-3-5.6 3 1.1-6.3-4.6-4.5 6.3-.9L12 2.8Z" />
  ),
  chat: (
    <path d="M20.5 11.5a8.5 8.5 0 0 1-8.5 8.5 9 9 0 0 1-3.2-.6L4 21l1.4-4.3A8.5 8.5 0 1 1 20.5 11.5Z" />
  ),
  users: (
    <>
      <circle cx="9" cy="7" r="3" />
      <path d="M3 20v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2m2-16a3 3 0 0 1 0 6m1 4a4 4 0 0 1 3 4v2" />
    </>
  ),
  gear: (
    <>
      <circle cx="5" cy="5" r="2" />
      <circle cx="12" cy="5" r="2" />
      <circle cx="19" cy="5" r="2" />
      <circle cx="12" cy="19" r="2" />
      <path d="M5 7v5h14V7m-7 0v10" />
    </>
  ),
  fuel: (
    <>
      <rect x="4" y="3" width="10" height="18" rx="1" />
      <path d="M4 10h10m0 4h2a2 2 0 0 1 2 2v2a1.5 1.5 0 0 0 3 0V9l-3-3M3 21h12" />
    </>
  ),
  shield: (
    <>
      <path d="M12 22s7-3 7-9V5l-7-3-7 3v8c0 6 7 9 7 9Z" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
  compass: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m15.5 8.5-2 5-5 2 2-5 5-2Z" />
    </>
  ),
  search: (
    <>
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="m16 16 4 4" />
    </>
  ),
  menu: <path d="M4 6h16M4 12h16M4 18h16" />,
  close: <path d="m6 6 12 12M18 6 6 18" />,
  check: <path d="m5 12 4 4L19 6" />,
  image: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <circle cx="8" cy="8" r="1.5" />
      <path d="m21 16-5-5L6 21" />
    </>
  ),
  whatsapp: (
    <path
      fill="currentColor"
      stroke="none"
      d="M12.04 2a9.96 9.96 0 0 0-8.58 15l-1.5 5.48 5.6-1.47A9.97 9.97 0 1 0 12.04 2Zm0 1.68a8.28 8.28 0 1 1-4.22 15.4l-.3-.17-3.31.87.88-3.22-.2-.33a8.28 8.28 0 0 1 7.15-12.55Zm-3.6 3.7c-.17 0-.45.06-.69.31-.24.25-.91.89-.91 2.16 0 1.28.93 2.51 1.06 2.69.13.17 1.83 2.8 4.43 3.92.62.27 1.1.43 1.48.55.62.2 1.18.17 1.63.1.5-.07 1.55-.63 1.77-1.25.21-.61.21-1.13.15-1.24-.07-.1-.24-.17-.5-.3-.26-.13-1.54-.76-1.78-.85-.24-.09-.41-.13-.58.13-.18.26-.67.85-.83 1.02-.15.18-.3.2-.56.07-.26-.13-1.1-.41-2.1-1.3-.77-.69-1.29-1.54-1.44-1.8-.15-.26-.02-.4.11-.53.12-.12.26-.3.39-.45.13-.15.17-.26.26-.44.08-.17.04-.32-.03-.45-.06-.13-.58-1.4-.8-1.92-.21-.5-.43-.43-.58-.44l-.49.02Z"
    />
  ),
};

export type IconName = keyof typeof icons;

export default function Icon({ name, ...props }: SVGProps<SVGSVGElement> & { name: IconName }) {
  return (
    <svg
      aria-hidden="true"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      {icons[name]}
    </svg>
  );
}
