import { foundation } from "./foundation";

export const semantic = {
  color: {
    bg: {
      canvas: foundation.color.palette.neutral["50"],
      surface: foundation.color.palette.neutral["0"],
      surfaceSoft: foundation.color.palette.neutral["25"],
      surfaceHover: foundation.color.palette.neutral["100"],
      surfacePressed: foundation.color.palette.neutral["150"],
      selected: foundation.color.palette.blue["50"],
      disabled: foundation.color.palette.neutral["100"],
      inverse: foundation.color.palette.neutral["900"],
      overlay: "rgba(23, 23, 23, 0.40)",
    },
    text: {
      primary: foundation.color.palette.neutral["900"],
      secondary: foundation.color.palette.neutral["700"],
      tertiary: foundation.color.palette.neutral["500"],
      disabled: foundation.color.palette.neutral["500"],
      inverse: foundation.color.palette.neutral["0"],
      link: foundation.color.palette.blue["500"],
      success: foundation.color.palette.green["500"],
      warning: foundation.color.palette.amber["500"],
      danger: foundation.color.palette.red["500"],
      info: foundation.color.palette.sky["500"],
    },
    icon: {
      primary: foundation.color.palette.neutral["900"],
      secondary: foundation.color.palette.neutral["700"],
      tertiary: foundation.color.palette.neutral["500"],
      disabled: foundation.color.palette.neutral["500"],
      inverse: foundation.color.palette.neutral["0"],
      accent: foundation.color.palette.blue["500"],
    },
    border: {
      subtle: foundation.color.palette.neutral["150"],
      default: foundation.color.palette.neutral["200"],
      strong: foundation.color.palette.neutral["300"],
      focus: foundation.color.palette.blue["500"],
      disabled: foundation.color.palette.neutral["300"],
      success: foundation.color.palette.green["500"],
      warning: foundation.color.palette.amber["500"],
      danger: foundation.color.palette.red["500"],
    },
    action: {
      primary: {
        bg: foundation.color.palette.blue["500"],
        bgHover: foundation.color.palette.blue["600"],
        bgActive: foundation.color.palette.blue["700"],
        text: foundation.color.palette.neutral["0"],
      },
      secondary: {
        bg: foundation.color.palette.neutral["0"],
        bgHover: foundation.color.palette.neutral["50"],
        text: foundation.color.palette.neutral["900"],
      },
      ghost: {
        bgHover: foundation.color.palette.neutral["100"],
        text: foundation.color.palette.neutral["700"],
      },
    },
    state: {
      focusRing: "rgba(61, 90, 254, 0.14)",
      selection: foundation.color.palette.blue["50"],
      disabledFill: foundation.color.palette.neutral["100"],
      disabledText: foundation.color.palette.neutral["500"],
    },
    badge: {
      neutral: {
        bg: foundation.color.palette.neutral["100"],
        text: foundation.color.palette.neutral["700"],
      },
      success: {
        bg: foundation.color.palette.green["50"],
        text: foundation.color.palette.green["500"],
      },
      warning: {
        bg: foundation.color.palette.amber["50"],
        text: foundation.color.palette.amber["500"],
      },
      danger: {
        bg: foundation.color.palette.red["50"],
        text: foundation.color.palette.red["500"],
      },
      info: {
        bg: foundation.color.palette.sky["50"],
        text: foundation.color.palette.sky["500"],
      },
    },
  },
  text: {
    heading: {
      h1: {
        family: foundation.typography.family.sans,
        size: foundation.typography.size["24"],
        weight: foundation.typography.weight.semibold,
        lineHeight: foundation.typography.lineHeight["32"],
        letterSpacing: foundation.typography.letterSpacing.tight3,
      },
      h2: {
        family: foundation.typography.family.sans,
        size: foundation.typography.size["20"],
        weight: foundation.typography.weight.semibold,
        lineHeight: foundation.typography.lineHeight["28"],
        letterSpacing: foundation.typography.letterSpacing.tight2,
      },
      h3: {
        family: foundation.typography.family.sans,
        size: foundation.typography.size["16"],
        weight: foundation.typography.weight.semibold,
        lineHeight: foundation.typography.lineHeight["24"],
        letterSpacing: foundation.typography.letterSpacing.tight1,
      },
      h4: {
        family: foundation.typography.family.sans,
        size: foundation.typography.size["14"],
        weight: foundation.typography.weight.semibold,
        lineHeight: foundation.typography.lineHeight["20"],
        letterSpacing: foundation.typography.letterSpacing.tight1,
      },
    },
    body: {
      md: {
        family: foundation.typography.family.sans,
        size: foundation.typography.size["14"],
        weight: foundation.typography.weight.regular,
        lineHeight: foundation.typography.lineHeight["20"],
        letterSpacing: foundation.typography.letterSpacing.none,
      },
      sm: {
        family: foundation.typography.family.sans,
        size: foundation.typography.size["12"],
        weight: foundation.typography.weight.regular,
        lineHeight: foundation.typography.lineHeight["16"],
        letterSpacing: foundation.typography.letterSpacing.none,
      },
    },
    label: {
      sm: {
        family: foundation.typography.family.sans,
        size: foundation.typography.size["12"],
        weight: foundation.typography.weight.medium,
        lineHeight: foundation.typography.lineHeight["16"],
        letterSpacing: foundation.typography.letterSpacing.wide1,
      },
    },
    button: {
      md: {
        family: foundation.typography.family.sans,
        size: foundation.typography.size["14"],
        weight: foundation.typography.weight.medium,
        lineHeight: foundation.typography.lineHeight["20"],
        letterSpacing: foundation.typography.letterSpacing.none,
      },
    },
    helper: {
      sm: {
        family: foundation.typography.family.sans,
        size: foundation.typography.size["12"],
        weight: foundation.typography.weight.regular,
        lineHeight: foundation.typography.lineHeight["16"],
        letterSpacing: foundation.typography.letterSpacing.none,
      },
    },
    caption: {
      sm: {
        family: foundation.typography.family.sans,
        size: foundation.typography.size["12"],
        weight: foundation.typography.weight.regular,
        lineHeight: foundation.typography.lineHeight["16"],
        letterSpacing: foundation.typography.letterSpacing.none,
      },
    },
  },
} as const;

export type SemanticTokens = typeof semantic;
