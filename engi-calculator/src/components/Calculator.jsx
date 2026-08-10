import { useState } from "react";
import * as math from "mathjs";
import Display from "./Display.jsx";
import ModeTabs from "./ModeTabs.jsx";
import History from "./History.jsx";
import CompMode from "./modes/CompMode.jsx";
import CmplxMode from "./modes/CmplxMode.jsx";
import BaseNMode from "./modes/BaseNMode.jsx";
import CalcMode from "./modes/CalcMode.jsx";
import EqnMode from "./modes/EqnMode.jsx";
import MatrixMode from "./modes/MatrixMode.jsx";
import StatMode from "./modes/StatMode.jsx";
import { degExpr, trigScope } from "../utils/mathEngine.js";
import { fmtNum, fmtComplex } from "../utils/format.js";

export default function Calculator() {
  const [mode, setMode] = useState("COMP");
  const [expr, setExpr] = useState("");
  const [result, setResult] = useState("0");
  const [ans, setAns] = useState(0);
  const [history, setHistory] = useState([]);
  const [angleMode, setAngleMode] = useState("DEG");
  const [shift, setShift] = useState(false);
  const [memory, setMemory] = useState(0);
  const [error, setError] = useState(false);

  function insert(text) {
    setError(false);
    setExpr((e) => e + text);
  }

  function press(key) {
    setShift(false);
    if (key === "AC") {
      setExpr("");
      setResult("0");
      setError(false);
      return;
    }
    if (key === "DEL") {
      setExpr((e) => e.slice(0, -1));
      return;
    }
    if (key === "=") {
      try {
        const scope = trigScope(angleMode, ans);
        const val = math.evaluate(degExpr(expr || "0"), scope);
        const out = typeof val === "object" && val.isComplex ? fmtComplex(val) : fmtNum(val);
        setResult(out);
        setAns(typeof val === "object" && val.isComplex ? val : Number(val));
        setHistory((h) => [{ expr, result: out }, ...h].slice(0, 30));
        setError(false);
      } catch (e) {
        setResult("Math ERROR");
        setError(true);
      }
      return;
    }
    insert(key);
  }

  function memPress(k) {
    try {
      const scope = trigScope(angleMode, ans);
      const val = Number(math.evaluate(degExpr(expr || String(ans) || "0"), scope));
      if (k === "M+") setMemory((m) => m + val);
      if (k === "M-") setMemory((m) => m - val);
      if (k === "MR") insert(fmtNum(memory));
      if (k === "MC") setMemory(0);
    } catch (e) {
      /* ignore invalid expression when hitting memory keys */
    }
  }

  function selectHistory(h) {
    setExpr(h.expr);
    setResult(h.result);
  }

  return (
    <div className="calc-wrap">
      <div className="calculator">
        <div className="top-bar">
          <span className="brand">fx-CLAUDE 991</span>
          <div className="solar-strip" />
        </div>

        <ModeTabs mode={mode} setMode={setMode} />

        <Display mode={mode} angleMode={angleMode} shift={shift} memory={memory} expr={expr} result={result} error={error} />

        {mode === "COMP" && (
          <CompMode shift={shift} setShift={setShift} insert={insert} press={press} memPress={memPress} angleMode={angleMode} setAngleMode={setAngleMode} />
        )}
        {mode === "CMPLX" && <CmplxMode insert={insert} press={press} />}
        {mode === "BASE-N" && <BaseNMode />}
        {mode === "CALC" && <CalcMode />}
        {mode === "MATRIX" && <MatrixMode />}
        {mode === "EQN" && <EqnMode />}
        {mode === "STAT" && <StatMode />}

        <History history={history} onSelect={selectHistory} />
      </div>
    </div>
  );
}
