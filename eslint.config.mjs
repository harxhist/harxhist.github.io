import nextVitals from "eslint-config-next/core-web-vitals";

const config = [
  { ignores: [".next/**", "out/**", "next-env.d.ts"] },
  ...nextVitals,
  // The site is a static export, so next/image has no optimizer to call.
  { rules: { "@next/next/no-img-element": "off" } },
];

export default config;
