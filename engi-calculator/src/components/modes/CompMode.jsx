import Key from "../Key.jsx";
import { FUNC_ROWS } from "../../utils/constants.js";

export default function CompMode({ shift, setShift, insert, press, memPress, angleMode, setAngleMode }) {
  function funcPress(cell) {
    insert(shift ? cell.sv : cell.v);
    setShift(false);
  }

  function cycleAngleMode() {
    setAngleMode((a) => (a === "DEG" ? "RAD" : a === "RAD" ? "GRAD" : "DEG"));
  }

  return (
    <>
      <div className="grid-5">
        {FUNC_ROWS.flat().map((c, i) => (
          <Key key={i} label={shift ? c.s : c.l} onClick={() => funcPress(c)} variant="func" small />
        ))}
      </div>

      <div className="grid-5 mb-6">
        <Key label="SHIFT" onClick={() => setShift((s) => !s)} variant="shift" active={shift} small />
        <Key label="DRG" onClick={cycleAngleMode} variant="func" small />
        <Key label="M+" onClick={() => memPress("M+")} variant="func" small />
        <Key label="M-" onClick={() => memPress("M-")} variant="func" small />
        <Key label="MR" onClick={() => memPress("MR")} variant="func" small />
      </div>

      <div className="grid-4">
        <Key label="AC" onClick={() => press("AC")} variant="danger" />
        <Key label="DEL" onClick={() => press("DEL")} variant="danger" />
        <Key label="(" onClick={() => insert("(")} variant="func" />
        <Key label=")" onClick={() => insert(")")} variant="func" />

        <Key label="7" onClick={() => insert("7")} variant="num" />
        <Key label="8" onClick={() => insert("8")} variant="num" />
        <Key label="9" onClick={() => insert("9")} variant="num" />
        <Key label="÷" onClick={() => insert("/")} variant="op" />

        <Key label="4" onClick={() => insert("4")} variant="num" />
        <Key label="5" onClick={() => insert("5")} variant="num" />
        <Key label="6" onClick={() => insert("6")} variant="num" />
        <Key label="×" onClick={() => insert("*")} variant="op" />

        <Key label="1" onClick={() => insert("1")} variant="num" />
        <Key label="2" onClick={() => insert("2")} variant="num" />
        <Key label="3" onClick={() => insert("3")} variant="num" />
        <Key label="−" onClick={() => insert("-")} variant="op" />

        <Key label="0" onClick={() => insert("0")} variant="num" />
        <Key label="." onClick={() => insert(".")} variant="num" />
        <Key label="Ans" onClick={() => insert("Ans")} variant="func" />
        <Key label="+" onClick={() => insert("+")} variant="op" />

        <Key label="=" onClick={() => press("=")} variant="shift" wide />
        <Key label="MC" onClick={() => memPress("MC")} variant="func" wide />
      </div>
    </>
  );
}
