export default function StatusIcon({ label, active }) {
  return <span className={`status-icon ${active ? "status-icon-active" : ""}`}>{label}</span>;
}
