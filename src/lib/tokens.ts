/**
 * NEXARI DESIGN TOKENS
 * Brand: Copropriété automobile de luxe — Belgique
 * Ratio: 85% white — 10% graphite — 5% red
 * Source: Marketing/Nexari_Brand_Guidelines.pdf
 */

export const tokens = {
  colors: {
    white: "#FFFFFF",
    graphite: "#1A1A1A",
    red: "#8B0000",
    gray: {
      light: "#E5E5E5",
      medium: "#717171",
      nearWhite: "#F5F5F5",
      dark: "#0D0D0D",
    },
    background: "#FFFFFF",
    text: {
      primary: "#1A1A1A",
      secondary: "#717171",
    },
    border: "#E5E5E5",
    accent: "#8B0000",
    copro: {
      blue: "#1A3A5C",
      red: "#8B0000",
      green: "#2D5A2D",
      gold: "#5C4A1A",
    },
  },
  fontFamilies: {
    heading: "'Playfair Display', Georgia, serif",
    body: "'Inter', system-ui, sans-serif",
    logo: "'Poppins', sans-serif",
  },
  fontWeights: {
    logo: 300,
    thin: 300,
    normal: 400,
    medium: 500,
    bold: 600,
    heading: 700,
  },
  fontSizes: {
    xs: "clamp(0.75rem, 0.65vw, 0.875rem)",
    sm: "clamp(0.875rem, 0.8vw, 1rem)",
    base: "clamp(1rem, 0.9vw, 1.125rem)",
    lg: "clamp(1.125rem, 1vw, 1.25rem)",
    xl: "clamp(1.25rem, 1.1vw, 1.5rem)",
    "2xl": "clamp(1.5rem, 1.5vw, 1.875rem)",
    "3xl": "clamp(1.875rem, 2vw, 2.25rem)",
    "4xl": "clamp(2.25rem, 3vw, 3rem)",
    "5xl": "clamp(3rem, 5vw, 3.75rem)",
    "6xl": "clamp(3.75rem, 6vw, 4.5rem)",
  },
  letterSpacing: {
    tight: "0.02em",
    normal: "0em",
    wide: "0.08em",
    extraWide: "0.35em",
  },
  spacing: {
    "0": "0",
    "1": "0.25rem",
    "2": "0.5rem",
    "3": "0.75rem",
    "4": "1rem",
    "6": "1.5rem",
    "8": "2rem",
    "12": "3rem",
    "16": "4rem",
    "24": "6rem",
    "32": "8rem",
  },
  lineHeight: {
    tight: "1.15",
    normal: "1.5",
    relaxed: "1.7",
  },
  radius: {
    none: "0",
    sm: "2px",
    md: "4px",
    lg: "6px",
  },
  duration: {
    fast: "150ms",
    base: "200ms",
    slow: "300ms",
    slower: "500ms",
  },
  easing: {
    linear: "linear",
    in: "cubic-bezier(0.4, 0, 1, 1)",
    out: "cubic-bezier(0, 0, 0.2, 1)",
    inOut: "cubic-bezier(0.4, 0, 0.2, 1)",
    power1Out: "cubic-bezier(0.2, 1, 0.3, 1)",
    power2Out: "cubic-bezier(0.16, 1, 0.3, 1)",
  },
} as const;

export default tokens;
