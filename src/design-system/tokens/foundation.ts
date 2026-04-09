export const foundation = {
  color: {
    palette: {
      neutral: {
        "0": "#FFFFFF",
        "25": "#FCFCFB",
        "50": "#F7F7F5",
        "100": "#F1F1EE",
        "150": "#E8E8E3",
        "200": "#DDDDD6",
        "300": "#C9C8C0",
        "500": "#8C8A80",
        "700": "#4B4A45",
        "900": "#171717",
      },
      blue: {
        "50": "#EEF2FF",
        "100": "#DDE6FF",
        "200": "#C1D0FF",
        "500": "#3D5AFE",
        "600": "#2F4AF6",
        "700": "#263FDB",
      },
      green: {
        "50": "#EDF9F0",
        "500": "#28A164",
      },
      amber: {
        "50": "#FFF7E8",
        "500": "#C88719",
      },
      red: {
        "50": "#FFF0F0",
        "500": "#D14343",
      },
      sky: {
        "50": "#EEF7FF",
        "500": "#2E7CCF",
      },
    },
  },
  typography: {
    family: {
      sans: '"General Sans", Inter, system-ui, sans-serif',
    },
    weight: {
      regular: 400,
      medium: 500,
      semibold: 600,
    },
    size: {
      "12": 12,
      "14": 14,
      "16": 16,
      "20": 20,
      "24": 24,
    },
    lineHeight: {
      "16": 16,
      "20": 20,
      "24": 24,
      "28": 28,
      "32": 32,
    },
    letterSpacing: {
      tight3: "-0.02em",
      tight2: "-0.015em",
      tight1: "-0.01em",
      none: "0em",
      wide1: "0.01em",
    },
  },
  spacing: {
    "0": 0,
    "1": 4,
    "2": 8,
    "3": 12,
    "4": 16,
    "5": 20,
    "6": 24,
    "8": 32,
    "10": 40,
    "12": 48,
    "16": 64,
  },
  radius: {
    none: 0,
    xs: 6,
    sm: 10,
    md: 12,
    lg: 16,
    xl: 20,
    full: 999,
  },
  border: {
    width: {
      none: 0,
      sm: 1,
      md: 2,
    },
    style: {
      default: "solid",
    },
  },
  shadow: {
    none: "none",
    1: "0 1px 2px rgba(23, 23, 23, 0.04), 0 6px 18px rgba(23, 23, 23, 0.04)",
    2: "0 2px 6px rgba(23, 23, 23, 0.06), 0 10px 28px rgba(23, 23, 23, 0.08)",
    innerFocus: "0 0 0 1px #3D5AFE, 0 0 0 4px rgba(61, 90, 254, 0.14)",
  },
  motion: {
    duration: {
      fast: "120ms",
      base: "180ms",
      slow: "240ms",
    },
    easing: {
      standard: "cubic-bezier(0.2, 0, 0, 1)",
      exit: "cubic-bezier(0.4, 0, 1, 1)",
    },
  },
  viewport: {
    mobile: {
      min: 0,
      max: 767,
    },
    tablet: {
      min: 768,
      max: 1279,
    },
    desktop: {
      min: 1280,
    },
  },
  grid: {
    columns: {
      mobile: 4,
      tablet: 8,
      desktop: 12,
    },
    gutter: {
      mobile: 16,
      tablet: 20,
      desktop: 24,
    },
    pagePadding: {
      mobile: 16,
      tablet: 24,
      desktop: 32,
    },
  },
  container: {
    sm: 640,
    md: 960,
    lg: 1200,
    xl: 1360,
  },
  icon: {
    family: {
      default: "Lucide",
    },
    style: {
      default: "outline",
    },
    strokeWidth: {
      default: 1.75,
    },
    size: {
      xs: 16,
      sm: 18,
      md: 20,
    },
  },
} as const;

export type FoundationTokens = typeof foundation;
