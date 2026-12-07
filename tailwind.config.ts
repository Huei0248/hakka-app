import type { Config } from "tailwindcss";
const config: Config = { content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"], theme: { extend: { colors: { cream: "#F8F5EF", ink: "#19334A", moss: "#627B62", coral: "#D8775B", gold: "#E7B75C" }, boxShadow: { soft: "0 12px 35px rgba(25,51,74,.08)" } } }, plugins: [] };
export default config;
