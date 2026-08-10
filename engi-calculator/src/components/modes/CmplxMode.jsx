import Key from "../Key.jsx";
import { CMPLX_BUTTONS } from "../../utils/constants.js";

export default function CmplxMode({ insert, press }) {
  return (
    <>
      <div className="grid-3 mb-6">
        {CMPLX_BUTTONS.map((c) => (
          <Key key={c.l} label={c.l} onClick={() => insert(c.v)} variant="func" small />
        ))}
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
        <Key label="i" onClick={() => insert("i")} variant="func" />
        <Key label="+" onClick={() => insert("+")} variant="op" />
        <Key label="=" onClick={() => press("=")} variant="shift" wide />
        <Key label="AC ALL" onClick={() => press("AC")} variant="func" wide />
      </div>
    </>
  );
}
