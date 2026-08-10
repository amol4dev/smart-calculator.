import { useState } from "react";
import * as math from "mathjs";
import Key from "../Key.jsx";
import { fmtNum } from "../../utils/format.js";

function MatrixGrid({ vals, setVals, size }) {
  return (
    <div className="matrix-grid" style={{ gridTemplateColumns: `repeat(${size}, 1fr)` }}>
      {Array.from({ length: size * size }).map((_, i) => (
        <input
          key={i}
          className="matrix-input"
          value={vals[i]}
          onChange={(e) => {
            const v = [...vals];
            v[i] = e.target.value;
            setVals(v);
          }}
        />
      ))}
    </div>
  );
}

export default function MatrixMode() {
  const [size, setSize] = useState(2);
  const [matA, setMatA] = useState(Array(9).fill(""));
  const [matB, setMatB] = useState(Array(9).fill(""));
  const [op, setOp] = useState("add");
  const [result, setResult] = useState(null);

  function resize(n) {
    setSize(n);
    setMatA(Array(9).fill(""));
    setMatB(Array(9).fill(""));
    setResult(null);
  }

  function compute() {
    try {
      const toM = (arr) =>
        math.matrix(Array.from({ length: size }, (_, r) => Array.from({ length: size }, (_, c) => parseFloat(arr[r * size + c]) || 0)));
      const A = toM(matA);
      const B = toM(matB);
      let R;
      if (op === "add") R = math.add(A, B);
      else if (op === "sub") R = math.subtract(A, B);
      else if (op === "mul") R = math.multiply(A, B);
      else if (op === "det") {
        setResult(fmtNum(math.det(A)));
        return;
      } else if (op === "inv") R = math.inv(A);
      else if (op === "trans") R = math.transpose(A);
      const arr = R.toArray();
      setResult(arr.map((row) => row.map((v) => fmtNum(v)).join("  ")).join("\n"));
    } catch (e) {
      setResult("Math ERROR");
    }
  }

  return (
    <div className="panel">
      <div className="tab-row">
        <button className={`tab-btn ${size === 2 ? "tab-btn-active" : ""}`} onClick={() => resize(2)}>2×2</button>
        <button className={`tab-btn ${size === 3 ? "tab-btn-active" : ""}`} onClick={() => resize(3)}>3×3</button>
      </div>

      <label className="field-label">Matrix A</label>
      <MatrixGrid vals={matA} setVals={setMatA} size={size} />

      <label className="field-label">Matrix B</label>
      <MatrixGrid vals={matB} setVals={setMatB} size={size} />

      <div className="tab-row wrap">
        {[["add", "A+B"], ["sub", "A-B"], ["mul", "A×B"], ["det", "det(A)"], ["inv", "inv(A)"], ["trans", "Aᵀ"]].map(([k, l]) => (
          <button key={k} className={`tab-btn ${op === k ? "tab-btn-active" : ""}`} onClick={() => setOp(k)}>
            {l}
          </button>
        ))}
      </div>

      <Key label="COMPUTE" onClick={compute} variant="shift" />
      {result && <pre className="result-box">{result}</pre>}
    </div>
  );
}
