export const MODES = ["COMP", "CMPLX", "BASE-N", "CALC", "MATRIX", "EQN", "STAT"];

export const FUNC_ROWS = [
  [
    { l: "sin", s: "sin⁻¹", v: "sin(", sv: "asin(" },
    { l: "cos", s: "cos⁻¹", v: "cos(", sv: "acos(" },
    { l: "tan", s: "tan⁻¹", v: "tan(", sv: "atan(" },
    { l: "log", s: "10ˣ", v: "log10(", sv: "10^" },
    { l: "ln", s: "eˣ", v: "log(", sv: "exp(" },
  ],
  [
    { l: "x²", s: "x³", v: "^2", sv: "^3" },
    { l: "xʸ", s: "ʸ√x", v: "^", sv: "nthRoot(" },
    { l: "√", s: "³√", v: "sqrt(", sv: "cbrt(" },
    { l: "(", s: "π", v: "(", sv: "pi" },
    { l: ")", s: "e", v: ")", sv: "e" },
  ],
  [
    { l: "nCr", s: "sinh", v: "combinations(", sv: "sinh(" },
    { l: "nPr", s: "cosh", v: "permutations(", sv: "cosh(" },
    { l: "x!", s: "tanh", v: "!", sv: "tanh(" },
    { l: "1/x", s: "%", v: "^(-1)", sv: "/100" },
    { l: ",", s: "Ans", v: ",", sv: "Ans" },
  ],
];

export const CMPLX_BUTTONS = [
  { l: "i", v: "i" },
  { l: "abs", v: "abs(" },
  { l: "arg", v: "arg(" },
  { l: "conj", v: "conj(" },
  { l: "re", v: "re(" },
  { l: "im", v: "im(" },
];
