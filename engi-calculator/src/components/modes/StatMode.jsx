import { useState } from "react";
import Key from "../Key.jsx";
import { fmtNum } from "../../utils/format.js";

export default function StatMode() {
  const [data, setData] = useState("");
  const [result, setResult] = useState(null);

  function compute() {
    try {
      const nums = data.split(/[,\s]+/).filter(Boolean).map(Number);
      if (!nums.length) {
        setResult(null);
        return;
      }
      const n = nums.length;
      const sum = nums.reduce((a, b) => a + b, 0);
      const mean = sum / n;
      const variance = nums.reduce((a, b) => a + (b - mean) ** 2, 0) / n;
      const sampleVar = n > 1 ? nums.reduce((a, b) => a + (b - mean) ** 2, 0) / (n - 1) : 0;
      setResult({
        n,
        sum: fmtNum(sum),
        mean: fmtNum(mean),
        popSD: fmtNum(Math.sqrt(variance)),
        sampleSD: fmtNum(Math.sqrt(sampleVar)),
        min: fmtNum(Math.min(...nums)),
        max: fmtNum(Math.max(...nums)),
      });
    } catch (e) {
      setResult(null);
    }
  }

  return (
    <div className="panel">
      <label className="field-label">Data (comma or space separated)</label>
      <input className="field-input" value={data} onChange={(e) => setData(e.target.value)} placeholder="e.g. 4, 8, 6, 5, 3" />
      <Key label="COMPUTE" onClick={compute} variant="shift" />
      {result && (
        <div className="result-box">
          <div>n = {result.n}</div>
          <div>Σx = {result.sum}</div>
          <div>x̄ = {result.mean}</div>
          <div>σ (pop) = {result.popSD}</div>
          <div>s (sample) = {result.sampleSD}</div>
          <div>min / max = {result.min} / {result.max}</div>
        </div>
      )}
    </div>
  );
}
