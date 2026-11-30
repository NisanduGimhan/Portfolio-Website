import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        portfolio: {
          bg: "#ffffff",
          text: "rgba(26, 26, 26, 0.7)",
          heading: "rgba(26, 26, 26, 0.9)",
          subtle: "rgba(26, 26, 26, 0.4)",
          headerBg: "#212121",
          headerTransparent: "rgba(33, 33, 33, 0.75)",
          accent: "#297acc",
          accentHover: "#1b5a99",
          darkBtn: "#272727",
          darkBtnHover: "#141414",
          cardBorder: "rgba(26, 26, 26, 0.08)",
          divider: "rgba(26, 26, 26, 0.15)",
        },
      },
      fontFamily: {
        sans: [
          '"proxima-nova"',
          "-apple-system",
          "BlinkMacSystemFont",
          '"Segoe UI"',
          "Roboto",
          '"Helvetica Neue"',
          "Arial",
          "sans-serif",
        ],
      },
      letterSpacing: {
        widest: "2px",
        wider: "1px",
      },
      maxWidth: {
        site: "1020px",
      },
    },
  },
  plugins: [],
};
export default config;
