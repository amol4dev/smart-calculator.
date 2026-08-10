import StatusIcon from "./StatusIcon.jsx";

export default function Display({ mode, angleMode, shift, memory, expr, result, error }) {
  return (
    <div className="lcd">
      <div className="status-row">
        <StatusIcon label="S" active={shift} />
        <StatusIcon label="DEG" active={angleMode === "DEG"} />
        <StatusIcon label="RAD" active={angleMode === "RAD"} />
        <StatusIcon label="GRAD" active={angleMode === "GRAD"} />
        <StatusIcon label="M" active={memory !== 0} />
        <StatusIcon label={mode} active={true} />
      </div>
      <div className="expr-line">{expr || "\u00A0"}</div>
      <div className={`result-line ${error ? "result-error" : ""}`}>{result}</div>
    </div>
  );
}
