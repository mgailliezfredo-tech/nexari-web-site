import type { Config } from "tailwindcss";
import { tokens } from "./src/lib/tokens";

export default {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        white: tokens.colors.white,
        graphite: tokens.colors.graphite,
        red: tokens.colors.red,
        "gray-light": tokens.colors.gray.light,
        "gray-medium": tokens.colors.gray.medium,
        "gray-near": tokens.colors.gray.nearWhite,
        "gray-dark": tokens.colors.gray.dark,
        accent: tokens.colors.accent,
      },
      fontFamily: {
        heading: ["EB Garamond", "Baskerville", "Georgia", "serif"],
        body: ["Inter", "system-ui", "sans-serif"],
        logo: ["Poppins", "sans-serif"],
      },
      fontWeight: {
        thin: "300",
        normal: "400",
        medium: "500",
        bold: "600",
        heading: "700",
      },
      letterSpacing: {
        tight: "0.02em",
        wide: "0.08em",
        widest: "0.35em",
      },
      lineHeight: tokens.lineHeight,
      borderRadius: {
        none: "0",
        sm: "2px",
        md: "4px",
        lg: "6px",
      },
    },
  },
  plugins: [],
} satisfies Config;
