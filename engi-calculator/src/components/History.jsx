import { useState } from "react";

export default function History({ history, onSelect }) {
  const [show, setShow] = useState(false);

  return (
    <div className="history-wrap">
      <button className="history-toggle" onClick={() => setShow((s) => !s)}>
        {show ? "hide history ▲" : "history ▼"}
      </button>
      {show && (
        <div className="history-panel">
          {history.length === 0 && <div className="history-empty">No history yet</div>}
          {history.map((h, i) => (
            <div key={i} className="history-item" onClick={() => onSelect(h)}>
              {h.expr} = {h.result}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
