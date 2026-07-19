import { primitives } from "./primitives.js";

export const semanticTokens = {
  background: {
    default: primitives.brand50, // Background suave
    surface: primitives.white,
    subtle: primitives.gray100,
    highlight: primitives.red,
    footer: primitives.gray200,
    darkMode: primitives.gray900,
  },
  text: {
    primary: primitives.gray900,
    secondary: primitives.gray800,
    muted: primitives.gray600, // Para texto promoção
    inverse: primitives.white,
    promotion: primitives.red,
  },
  border: {
    default: primitives.gray300,
    subtle: primitives.gray200,
    focus: primitives.brand800,
    strong: primitives.gray900,
  },
  action: {
    primary: primitives.brand800,
    primaryHover: primitives.brand850,
    primaryPressed: primitives.brand900,
    secondary: primitives.brand100,
    secondaryHover: primitives.brand200,
    disabled: primitives.gray400,
  },
  divider: primitives.gray300,
};
