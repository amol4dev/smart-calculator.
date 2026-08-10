export default function Key({ label, sub, onClick, variant = "func", wide = false, small = false, active = false }) {
  const classes = ["key", `key-${variant}`, wide ? "key-wide" : "", small ? "key-small" : "", active ? "key-active" : ""]
    .filter(Boolean)
    .join(" ");

  return (
    <button className={classes} onClick={onClick}>
      {sub && <span className="key-sub">{sub}</span>}
      <span>{label}</span>
    </button>
  );
}
