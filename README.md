# Engi Calculator

A web-based scientific calculator inspired by the Casio fx-991 series, built for engineering students. Made with React + Vite, powered by [mathjs](https://mathjs.org/) for expression evaluation.

## Features

The calculator is organized into modes, switchable from the **MODE** row — just like a real Casio.

| Mode | What it does |
|---|---|
| **COMP** | Full scientific mode: `sin/cos/tan` (with SHIFT for inverse), `log/ln`, `x²`, `xʸ`, `√`, `nCr/nPr`, factorial, memory (`M+/M-/MR/MC`), `DEG/RAD/GRAD` toggle, and calculation history |
| **CMPLX** | Complex number arithmetic (e.g. `3+4i`) — magnitude, argument, conjugate, real/imaginary parts |
| **BASE-N** | Live `DEC/HEX/OCT/BIN` conversion, plus bitwise `AND/OR/XOR/NOT/NEG` |
| **CALC** | Numerical calculus — derivative at a point (d/dx) and definite integrals (Simpson's rule) |
| **MATRIX** | 2×2 and 3×3 matrix operations — add, subtract, multiply, determinant, inverse, transpose |
| **EQN** | Linear equation solver (2-variable & 3-variable systems via Gaussian elimination) and quadratic equation solver (including complex roots) |
| **STAT** | Dataset statistics — mean, population/sample standard deviation, sum, min/max |

## How it works

- Every keypress builds up an **expression string** (e.g. `sin(30)+2^3`), which is evaluated using `math.evaluate()` from mathjs.
- **DEG mode workaround:** since mathjs works in radians by default, `sin(` is regex-replaced with a custom `__sinD(` token, and a matching function is injected into the evaluation `scope` that converts degrees to radians before calling the real trig function. Same idea applies to the other trig functions.
- **SHIFT** is a simple boolean flag in state that toggles each key's secondary function, mirroring how a physical Casio calculator behaves.

## Project structure

```
engi-calculator/
├── index.html
├── package.json
├── vite.config.js
├── .gitignore
├── README.md
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── components/
    │   ├── Calculator.jsx     # central state manager, wires everything together
    │   ├── Display.jsx
    │   ├── ModeTabs.jsx
    │   ├── History.jsx
    │   ├── Key.jsx
    │   ├── StatusIcon.jsx
    │   └── modes/
    │       ├── CompMode.jsx
    │       ├── CmplxMode.jsx
    │       ├── BaseNMode.jsx
    │       ├── CalcMode.jsx
    │       ├── EqnMode.jsx
    │       ├── MatrixMode.jsx
    │       └── StatMode.jsx
    ├── utils/
    │   ├── mathEngine.js      # DEG/RAD trig logic, base conversion
    │   ├── format.js          # number/complex number formatting
    │   └── constants.js       # keypad configs
    └── styles/
        └── calculator.css
```

## Tech stack

- [React](https://react.dev/)
- [Vite](https://vitejs.dev/)
- [mathjs](https://mathjs.org/)

## Getting started

```bash
git clone https://github.com/<your-username>/engi-calculator.git
cd engi-calculator
npm install
npm run dev
```

## License

MIT
