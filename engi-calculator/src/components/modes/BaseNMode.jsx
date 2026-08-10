import { useState } from "react";
import Key from "../Key.jsx";
import { convertBase } from "../../utils/mathEngine.js";

export default function BaseNMode() {
  const [baseVal, setBaseVal] = useState(0);
  const [baseInput, setBaseInput] = useState("0");
  const [activeBase, setActiveBase] = useState(10);

  function press(k) {
    if (k === "AC") {
      setBaseInput("0");
      setBaseVal(0);
      return;
    }
    if (k === "DEL") {
      const s = baseInput.slice(0, -1) || "0";
      setBaseInput(s);
      setBaseVal(parseInt(s, activeBase) || 0);
      return;
    }
    if (["AND", "OR", "XOR", "NOT", "NEG"].includes(k)) {
      let v = baseVal;
      if (k === "AND") v = v & 0xff;
      if (k === "OR") v = v | 0;
      if (k === "XOR") v = v ^ 0;
      if (k === "NOT") v = ~v;
      if (k === "NEG") v = -v;
      setBaseVal(v);
      setBaseInput(convertBase(v, activeBase));
      return;
    }
    const next = (baseInput === "0" ? "" : baseInput) + k;
    const parsed = parseInt(next, activeBase);
    if (!Number.isNaN(parsed)) {
      setBaseInput(next);
      setBaseVal(parsed);
    }
  }

  function switchBase(b) {
    setActiveBase(b);
    setBaseInput(convertBase(baseVal, b));
  }

  return (
    <div>
      <div className="base-tabs">
        {[["DEC", 10], ["HEX", 16], ["OCT", 8], ["BIN", 2]].map(([l, b]) => (
          <button key={l} className={`tab-btn ${activeBase === b ? "tab-btn-active" : ""}`} onClick={() => switchBase(b)}>
            {l}
          </button>
        ))}
      </div>

      <div className="conversion-box">
        <div>DEC {convertBase(baseVal, 10)}</div>
        <div>HEX {convertBase(baseVal, 16)}</div>
        <div>OCT {convertBase(baseVal, 8)}</div>
        <div>BIN {convertBase(baseVal, 2)}</div>
      </div>

      <div className="grid-4 mb-6">
        {["A", "B", "C", "D", "E", "F"].map((h) => (
          <Key key={h} label={h} onClick={() => press(h)} variant="func" small />
        ))}
        <Key label="AND" onClick={() => press("AND")} variant="func" small />
        <Key label="OR" onClick={() => press("OR")} variant="func" small />
        <Key label="XOR" onClick={() => press("XOR")} variant="func" small />
        <Key label="NOT" onClick={() => press("NOT")} variant="func" small />
        <Key label="NEG" onClick={() => press("NEG")} variant="func" small />
        <Key label="AC" onClick={() => press("AC")} variant="danger" small />
      </div>

      <div className="grid-4">
        <Key label="7" onClick={() => press("7")} variant="num" />
        <Key label="8" onClick={() => press("8")} variant="num" />
        <Key label="9" onClick={() => press("9")} variant="num" />
        <Key label="DEL" onClick={() => press("DEL")} variant="danger" />
        <Key label="4" onClick={() => press("4")} variant="num" />
        <Key label="5" onClick={() => press("5")} variant="num" />
        <Key label="6" onClick={() => press("6")} variant="num" />
        <Key label="1" onClick={() => press("1")} variant="num" />
        <Key label="2" onClick={() => press("2")} variant="num" />
        <Key label="3" onClick={() => press("3")} variant="num" />
        <Key label="0" onClick={() => press("0")} variant="num" wide />
      </div>
    </div>
  );
}
