import { useState } from "react";
import * as math from "mathjs";
import Key from "../Key.jsx";
import { fmtNum, fmtComplex } from "../../utils/format.js";

export default function EqnMode() {
  const [type, setType] = useState("linear2");
  const [vals, setVals] = useState({});
  const [result, setResult] = useState(null);

  function setVal(k, v) {
    setVals((prev) => ({ ...prev, [k]: v }));
  }

  function compute() {
    try {
      if (type === "quadratic") {
        const a = parseFloat(vals.a || 0);
        const b = parseFloat(vals.b || 0);
        const c = parseFloat(vals.c || 0);
        const disc = math.complex(b * b - 4 * a * c, 0);
        const sq = math.sqrt(disc);
        const x1 = math.divide(math.add(math.multiply(-1, b), sq), 2 * a);
        const x2 = math.divide(math.subtract(math.multiply(-1, b), sq), 2 * a);
        setResult([fmtComplex(x1), fmtComplex(x2)]);
      } else if (type === "linear2") {
        const A = math.matrix([
          [parseFloat(vals.a1 || 0), parseFloat(vals.b1 || 0)],
          [parseFloat(vals.a2 || 0), parseFloat(vals.b2 || 0)],
        ]);
        const B = math.matrix([parseFloat(vals.c1 || 0), parseFloat(vals.c2 || 0)]);
        const x = math.lusolve(A, B);
        setResult([fmtNum(x.get([0, 0])), fmtNum(x.get([1, 0]))]);
      } else if (type === "linear3") {
        const A = math.matrix([
          [parseFloat(vals.a1 || 0), parseFloat(vals.b1 || 0), parseFloat(vals.c1 || 0)],
          [parseFloat(vals.a2 || 0), parseFloat(vals.b2 || 0), parseFloat(vals.c2 || 0)],
          [parseFloat(vals.a3 || 0), parseFloat(vals.b3 || 0), parseFloat(vals.c3 || 0)],
        ]);
        const B = math.matrix([parseFloat(vals.d1 || 0), parseFloat(vals.d2 || 0), parseFloat(vals.d3 || 0)]);
        const x = math.lusolve(A, B);
        setResult([fmtNum(x.get([0, 0])), fmtNum(x.get([1, 0])), fmtNum(x.get([2, 0]))]);
      }
    } catch (e) {
      setResult(["Math ERROR"]);
    }
  }

  return (
    <div className="panel">
      <div className="tab-row wrap">
        {[["linear2", "2 var"], ["linear3", "3 var"], ["quadratic", "ax²+bx+c"]].map(([k, l]) => (
          <button key={k} className={`tab-btn ${type === k ? "tab-btn-active" : ""}`} onClick={() => { setType(k); setResult(null); }}>
            {l}
          </button>
        ))}
      </div>

      {type === "quadratic" && (
        <div className="field-row">
          {["a", "b", "c"].map((k) => (
            <input key={k} className="field-input" placeholder={k} value={vals[k] || ""} onChange={(e) => setVal(k, e.target.value)} />
          ))}
        </div>
      )}

      {type === "linear2" && (
        <>
          <div className="field-row">
            {["a1", "b1", "c1"].map((k) => (
              <input key={k} className="field-input" placeholder={k} value={vals[k] || ""} onChange={(e) => setVal(k, e.target.value)} />
            ))}
          </div>
          <div className="field-row">
            {["a2", "b2", "c2"].map((k) => (
              <input key={k} className="field-input" placeholder={k} value={vals[k] || ""} onChange={(e) => setVal(k, e.target.value)} />
            ))}
          </div>
        </>
      )}

      {type === "linear3" &&
        [1, 2, 3].map((row) => (
          <div key={row} className="field-row">
            {["a", "b", "c", "d"].map((k) => (
              <input
                key={k}
                className="field-input"
                placeholder={k + row}
                value={vals[k + row] || ""}
                onChange={(e) => setVal(k + row, e.target.value)}
              />
            ))}
          </div>
        ))}

      <Key label="SOLVE" onClick={compute} variant="shift" />
      {result && (
        <div className="result-box">
          {result.map((r, i) => (
            <div key={i}>x{i + 1} = {r}</div>
          ))}
        </div>
      )}
    </div>
  );
}
