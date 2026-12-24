import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: { extend: { colors: { leaf: "#14583F", cream: "#FFFAEF", mango: "#FFBF38", ink: "#192E25" }, fontFamily: { sans: ["Arial", "sans-serif"] } } },
  plugins: []
};
export default config;