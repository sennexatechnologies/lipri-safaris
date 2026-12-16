import { business } from "./content";

const assetBase = import.meta.env.BASE_URL;
const basePath = new URL(assetBase, "https://local.invalid").pathname.replace(/\/$/, "");

export const siteLink = (route: string) => `${basePath}${route}`;
export const photo = (file: string) => `${assetBase}images/${file}`;
export const currentRoute = () => {
  const pathname = window.location.pathname;
  const relative =
    basePath && pathname.startsWith(`${basePath}/`) ? pathname.slice(basePath.length) : pathname;
  return relative.replace(/\/index\.html$/, "/").replace(/\/+$/, "") || "/";
};

export const bookingLink = (slug?: string) =>
  siteLink(slug ? `/booking?vehicle=${encodeURIComponent(slug)}` : "/booking");
export const defaultEnquiry =
  "Hello LIPRI SAFARIS, I would like to enquire about hiring a vehicle. Kindly share your available options and rental rates.";
export const whatsappLink = (message = defaultEnquiry) =>
  `${business.whatsapp}?text=${encodeURIComponent(message)}`;
export const vehicleWhatsApp = (name: string) =>
  whatsappLink(
    `Hello LIPRI SAFARIS, I would like to enquire about hiring a ${name}. Could you confirm availability, specifications and your rental rate for my dates?`,
  );
