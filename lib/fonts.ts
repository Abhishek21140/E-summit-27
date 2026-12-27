import localFont from "next/font/local";

export const clash = localFont({
  src: [
    { path: "../app/fonts/clash-display-500.woff2", weight: "500", style: "normal" },
    { path: "../app/fonts/clash-display-600.woff2", weight: "600", style: "normal" },
    { path: "../app/fonts/clash-display-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-clash",
  display: "swap",
  preload: false,
});

export const general = localFont({
  src: [
    { path: "../app/fonts/general-sans-400.woff2", weight: "400", style: "normal" },
    { path: "../app/fonts/general-sans-500.woff2", weight: "500", style: "normal" },
    { path: "../app/fonts/general-sans-600.woff2", weight: "600", style: "normal" },
    { path: "../app/fonts/general-sans-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-general",
  display: "swap",
  preload: false,
});
