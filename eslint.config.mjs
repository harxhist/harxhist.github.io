import nextVitals from "eslint-config-next/core-web-vitals";
import nextTypescript from "eslint-config-next/typescript";

const config = [
  { ignores: [".next/**", "out/**", "next-env.d.ts"] },
  ...nextVitals,
  ...nextTypescript,
  // The site is a static export, so next/image has no optimizer to call.
  { rules: { "@next/next/no-img-element": "off" } },
];

export default config;
