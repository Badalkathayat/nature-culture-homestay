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
        "deep-forest-green": "#183D32",
        "warm-cream": "#F7F3E9",
        "earthy-brown": "#80583C",
        "muted-sage": "#A5B59A",
        "warm-golden-accent": "#C69A52",
        charcoal: "#292D29",
        primary: "#183D32",
        "on-primary": "#F7F3E9",
        "primary-container": "#D1FAE9",
        "on-primary-container": "#183D32",
        secondary: "#80583C",
        "on-secondary": "#FFFFFF",
        "secondary-container": "#FFEDE4",
        "on-secondary-container": "#482910",
        accent: "#C69A52",
        "on-accent": "#1C1C16",
        surface: "#F7F3E9",
        "surface-low": "#FEFCF7",
        "surface-container": "#F4F0E6",
        "surface-high": "#E6E2D8",
        "on-surface": "#292D29",
        "on-surface-muted": "#484740",
        outline: "#79776F",
        "outline-variant": "#CAC6BD",
        success: "#183D32",
        "on-success": "#FFFFFF",
        error: "#BA1A1A",
        "on-error": "#FFFFFF",
      },
      borderRadius: {
        sm: "4px",
        DEFAULT: "8px",
        md: "12px",
        lg: "16px",
        xl: "24px",
        full: "9999px",
      },
      spacing: {
        "gutter-xs": "4px",
        "gutter-sm": "8px",
        "gutter-md": "16px",
        "gutter-lg": "24px",
        "gutter-xl": "32px",
        "section-sm": "48px",
        "section-lg": "80px",
        "page-margin": "24px",
      },
      fontFamily: {
        display: ["var(--font-crimson-pro)", "Georgia", "serif"],
        headline: ["var(--font-crimson-pro)", "Georgia", "serif"],
        title: ["var(--font-lato)", "system-ui", "sans-serif"],
        body: ["var(--font-lato)", "system-ui", "sans-serif"],
        label: ["var(--font-lato)", "system-ui", "sans-serif"],
        mono: ["var(--font-spline-sans-mono)", "monospace"],
      },
      fontSize: {
        "display-lg": [
          "56px",
          { lineHeight: "62px", letterSpacing: "-0.5px", fontWeight: "600" },
        ],
        "display-lg-mobile": [
          "32px",
          { lineHeight: "38px", letterSpacing: "-0.25px", fontWeight: "600" },
        ],
        "display-md": [
          "44px",
          { lineHeight: "50px", letterSpacing: "-0.25px", fontWeight: "600" },
        ],
        "display-md-mobile": [
          "28px",
          { lineHeight: "34px", letterSpacing: "-0.25px", fontWeight: "600" },
        ],
        "headline-lg": [
          "36px",
          { lineHeight: "44px", letterSpacing: "0px", fontWeight: "600" },
        ],
        "headline-lg-mobile": [
          "26px",
          { lineHeight: "32px", letterSpacing: "0px", fontWeight: "600" },
        ],
        "headline-md": [
          "28px",
          { lineHeight: "36px", letterSpacing: "0px", fontWeight: "600" },
        ],
        "headline-sm": [
          "22px",
          { lineHeight: "28px", letterSpacing: "0px", fontWeight: "600" },
        ],
        "title-lg": [
          "20px",
          { lineHeight: "28px", letterSpacing: "0px", fontWeight: "700" },
        ],
        "title-md": [
          "16px",
          { lineHeight: "24px", letterSpacing: "0.15px", fontWeight: "700" },
        ],
        "body-lg": [
          "18px",
          { lineHeight: "28px", letterSpacing: "0px", fontWeight: "400" },
        ],
        "body-md": [
          "16px",
          { lineHeight: "24px", letterSpacing: "0.1px", fontWeight: "400" },
        ],
        "body-sm": [
          "14px",
          { lineHeight: "20px", letterSpacing: "0.15px", fontWeight: "400" },
        ],
        "label-lg": [
          "14px",
          { lineHeight: "20px", letterSpacing: "0.5px", fontWeight: "700" },
        ],
        "label-md": [
          "12px",
          { lineHeight: "16px", letterSpacing: "0.5px", fontWeight: "700" },
        ],
        "label-sm": [
          "11px",
          { lineHeight: "16px", letterSpacing: "0.6px", fontWeight: "700" },
        ],
        "mono-md": [
          "14px",
          { lineHeight: "20px", letterSpacing: "0px", fontWeight: "500" },
        ],
      },
      transitionDuration: {
        "state-change": "180ms",
        "surface-enter": "400ms",
        "image-reveal": "600ms",
      },
      transitionDelay: {
        "state-change": "0ms",
        "surface-enter": "0ms",
        "image-reveal": "0ms",
      },
      transitionTimingFunction: {
        "state-change": "ease-out",
        "surface-enter": "cubic-bezier(0.2, 0, 0, 1)",
        "image-reveal": "cubic-bezier(0.16, 1, 0.3, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
