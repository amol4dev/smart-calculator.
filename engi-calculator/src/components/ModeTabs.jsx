import { MODES } from "../utils/constants.js";

export default function ModeTabs({ mode, setMode }) {
  return (
    <div className="mode-tabs">
      {MODES.map((m) => (
        <button key={m} className={`mode-tab ${mode === m ? "mode-tab-active" : ""}`} onClick={() => setMode(m)}>
          {m}
        </button>
      ))}
    </div>
  );
}
