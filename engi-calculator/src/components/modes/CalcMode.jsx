import { useState } from "react";
import * as math from "mathjs";
import Key from "../Key.jsx";
import { fmtNum } from "../../utils/format.js";

export default function CalcMode() {
  const [tab, setTab] = useState("deriv");
  const [expr, setExpr] = useState("x^2+3*x");
  const [point, setPoint] = useState("2");
  const [lower, setLower] = useState("0");
  const [upper, setUpper] = useState("1");
  const [result, setResult] = useState(null);

  function compute() {
    try {
      const f = (xv) => math.evaluate(expr, { x: xv });
      if (tab === "deriv") {
        const x = parseFloat(point);
        const h = 1e-5;
        const d = (f(x + h) - f(x - h)) / (2 * h);
        setResult(fmtNum(d));
      } else {
        const a = parseFloat(lower);
        const b = parseFloat(upper);
        const n = 200;
        const h = (b - a) / n;
        let sum = f(a) + f(b);
        for (let i = 1; i < n; i++) sum += f(a + i * h) * (i % 2 === 0 ? 2 : 4);
        setResult(fmtNum((h / 3) * sum));
      }
    } catch (e) {
      setResult("Math ERROR");
    }
  }

  return (
    <div className="panel">
      <div className="tab-row">
        <button className={`tab-btn ${tab === "deriv" ? "tab-btn-active" : ""}`} onClick={() => setTab("deriv")}>d/dx</button>
        <button className={`tab-btn ${tab === "integral" ? "tab-btn-active" : ""}`} onClick={() => setTab("integral")}>∫ dx</button>
      </div>

      <label className="field-label">f(x) =</label>
      <input className="field-input" value={expr} onChange={(e) => setExpr(e.target.value)} placeholder="e.g. x^2+3*x" />

      {tab === "deriv" ? (
        <>
          <label className="field-label">at x =</label>
          <input className="field-input" value={point} onChange={(e) => setPoint(e.target.value)} />
        </>
      ) : (
        <div className="field-row">
          <div>
            <label className="field-label">lower</label>
            <input className="field-input" value={lower} onChange={(e) => setLower(e.target.value)} />
          </div>
          <div>
            <label className="field-label">upper</label>
            <input className="field-input" value={upper} onChange={(e) => setUpper(e.target.value)} />
          </div>
        </div>
      )}

      <Key label="SOLVE" onClick={compute} variant="shift" />
      {result !== null && <div className="result-box">{tab === "deriv" ? "f'(x) = " : "∫ = "}{result}</div>}
    </div>
  );
}
