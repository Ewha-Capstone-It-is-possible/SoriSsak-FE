const plugin = require("tailwindcss/plugin");

const COLOR_TOKENS = {
  black_1: "#FFFFFF",
  black_2: "#FCFCFC",
  black_3: "#F5F5F5",
  black_4: "#EAEAEA",
  black_5: "#E3E3E3",
  black_6: "#BFBFBF",
  black_7: "#8C8C8C",
  black_8: "#595959",
  black_9: "#313131",
  black_10: "#121212",
  yellow_1: "#FCF8EB",
  yellow_2: "#FFE571",
  yellow_3: "#FFDE02",
  error: "#FE4E39",
  success_light: "#04CF5A",
};

const FONT_FAMILY_TOKENS = {
  main: ["Pretendard"],
  sub: ["Cafe24Ssurround"],
  "sub-air": ["Cafe24SsurroundAir"],
};

const TYPOGRAPHY_TOKENS = {
  title_30_eb: {
    fontFamily: "Pretendard",
    fontSize: "30px",
    lineHeight: "36px",
    letterSpacing: "-0.3px",
    fontWeight: "800",
  },
  title_26_eb: {
    fontFamily: "Pretendard",
    fontSize: "26px",
    lineHeight: "31.2px",
    letterSpacing: "-0.3px",
    fontWeight: "800",
  },
  title_26_sb: {
    fontFamily: "Pretendard",
    fontSize: "26px",
    lineHeight: "31.2px",
    letterSpacing: "-0.3px",
    fontWeight: "600",
  },
  title_23_eb: {
    fontFamily: "Pretendard",
    fontSize: "23px",
    lineHeight: "27.6px",
    letterSpacing: "-0.3px",
    fontWeight: "800",
  },
  title_20_bd: {
    fontFamily: "Pretendard",
    fontSize: "20px",
    lineHeight: "26px",
    letterSpacing: "-0.3px",
    fontWeight: "700",
  },
  tx_18_bd: {
    fontFamily: "Pretendard",
    fontSize: "18px",
    lineHeight: "25.2px",
    letterSpacing: "-0.2px",
    fontWeight: "700",
  },
  tx_18_md: {
    fontFamily: "Pretendard",
    fontSize: "18px",
    lineHeight: "25.2px",
    letterSpacing: "-0.2px",
    fontWeight: "500",
  },
  tx_16_bd: {
    fontFamily: "Pretendard",
    fontSize: "16px",
    lineHeight: "22.4px",
    letterSpacing: "-0.2px",
    fontWeight: "700",
  },
  tx_16_md: {
    fontFamily: "Pretendard",
    fontSize: "16px",
    lineHeight: "19.2px",
    letterSpacing: "-0.2px",
    fontWeight: "500",
  },
  tx_14_bd: {
    fontFamily: "Pretendard",
    fontSize: "14px",
    lineHeight: "16.8px",
    letterSpacing: "-0.2px",
    fontWeight: "700",
  },
  caption_14_md: {
    fontFamily: "Pretendard",
    fontSize: "14px",
    lineHeight: "16.8px",
    letterSpacing: "-0.2px",
    fontWeight: "500",
  },
  caption_14_rg: {
    fontFamily: "Pretendard",
    fontSize: "14px",
    lineHeight: "22.4px",
    letterSpacing: "-0.2px",
    fontWeight: "400",
  },
  caption_12_md: {
    fontFamily: "Pretendard",
    fontSize: "12px",
    lineHeight: "14.4px",
    letterSpacing: "-0.2px",
    fontWeight: "500",
  },
  caption_10_md: {
    fontFamily: "Pretendard",
    fontSize: "10px",
    lineHeight: "12px",
    letterSpacing: "-0.2px",
    fontWeight: "500",
  },
  // Cafe24 styles rely on the font file itself for weight differences.
  kid_30_b: {
    fontFamily: "Cafe24Ssurround",
    fontSize: "30px",
    lineHeight: "36px",
    letterSpacing: "-0.3px",
  },
  kid_26_b: {
    fontFamily: "Cafe24Ssurround",
    fontSize: "26px",
    lineHeight: "31.2px",
    letterSpacing: "-0.3px",
  },
  kid_26_air: {
    fontFamily: "Cafe24SsurroundAir",
    fontSize: "26px",
    lineHeight: "31.2px",
    letterSpacing: "-0.3px",
  },
  kid_23_b: {
    fontFamily: "Cafe24Ssurround",
    fontSize: "23px",
    lineHeight: "27.6px",
    letterSpacing: "-0.3px",
  },
  kid_20_b: {
    fontFamily: "Cafe24Ssurround",
    fontSize: "20px",
    lineHeight: "26px",
    letterSpacing: "-0.3px",
  },
  kid_18_b: {
    fontFamily: "Cafe24Ssurround",
    fontSize: "18px",
    lineHeight: "25.2px",
    letterSpacing: "-0.2px",
  },
  kid_18_air: {
    fontFamily: "Cafe24SsurroundAir",
    fontSize: "18px",
    lineHeight: "25.2px",
    letterSpacing: "-0.2px",
  },
  kid_16_b: {
    fontFamily: "Cafe24Ssurround",
    fontSize: "16px",
    lineHeight: "22.4px",
    letterSpacing: "-0.2px",
  },
  kid_16_air: {
    fontFamily: "Cafe24SsurroundAir",
    fontSize: "16px",
    lineHeight: "19.2px",
    letterSpacing: "-0.2px",
  },
  kid_14_b: {
    fontFamily: "Cafe24Ssurround",
    fontSize: "14px",
    lineHeight: "16.8px",
    letterSpacing: "-0.2px",
  },
  kid_14_air: {
    fontFamily: "Cafe24SsurroundAir",
    fontSize: "14px",
    lineHeight: "16.8px",
    letterSpacing: "-0.2px",
  },
  kid_12_air: {
    fontFamily: "Cafe24SsurroundAir",
    fontSize: "12px",
    lineHeight: "14.4px",
    letterSpacing: "-0.2px",
  },
  kid_10_air: {
    fontFamily: "Cafe24SsurroundAir",
    fontSize: "10px",
    lineHeight: "12px",
    letterSpacing: "-0.2px",
  },
};

const FONT_SIZE_TOKENS = Object.fromEntries(
  Object.entries(TYPOGRAPHY_TOKENS).map(([tokenName, token]) => [
    tokenName,
    [
      token.fontSize,
      {
        lineHeight: token.lineHeight,
        letterSpacing: token.letterSpacing,
        ...(token.fontWeight ? { fontWeight: token.fontWeight } : {}),
      },
    ],
  ]),
);

const TYPOGRAPHY_UTILITIES = Object.fromEntries(
  Object.entries(TYPOGRAPHY_TOKENS).map(([tokenName, token]) => [
    `.typo-${tokenName}`,
    token,
  ]),
);

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: COLOR_TOKENS,
      fontFamily: FONT_FAMILY_TOKENS,
      fontSize: FONT_SIZE_TOKENS,
    },
  },
  plugins: [
    plugin(({ addUtilities }) => {
      addUtilities(TYPOGRAPHY_UTILITIES);
    }),
  ],
};
