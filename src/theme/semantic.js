import { primitives } from './primitives.js';

export const semanticTokens = {
  background: {
    default: "#faf9f9", // Soft background matching design
    surface: primitives.white,
    subtle: primitives.gray100,
    footer: "#efeeed", // Dedicated footer background in design
  },
  text: {
    primary: primitives.gray900,
    secondary: "#454652", // Close to gray800/gray700 in figma code
    muted: "#757684", // Gray text for subtitles/struck-through prices
    disabled: primitives.gray400,
    inverse: primitives.white,
    brand: primitives.brand800, // #293ca0 (equivalent to #24389c in design)
    sale: "#b90040", // Red color used for discounts and sale prices
  },
  border: {
    default: primitives.gray300,
    subtle: primitives.gray200,
    focus: primitives.brand800,
  },
  action: {
    primary: primitives.brand800,
    primaryHover: primitives.brand850,
    primaryPressed: primitives.brand900,
    secondary: primitives.brand100,
    secondaryHover: primitives.brand200,
    favorite: "#b90040",
  },
  status: {
    new: "#b90040", // NEW badge background
    bestSeller: primitives.brand800, // BEST SELLER badge background
    limitedEdition: "rgba(227, 226, 226, 0.9)", // Limited Edition badge background
  },
  divider: "#c5c5d4" // Top border of footer in design
};
