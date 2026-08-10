// Handles DEG / RAD / GRAD aware trig evaluation on top of mathjs,
// which by default only understands radians.

export function angleFactor(angleMode) {
  return angleMode === "DEG" ? Math.PI / 180 : angleMode === "GRAD" ? Math.PI / 200 : 1;
}

// Rewrites sin(/cos(/tan(/asin(/acos(/atan( into internal names so we can
// inject our own degree-aware versions via the mathjs `scope` argument.
// Negative lookahead (?!h) makes sure sinh/cosh/tanh are left untouched.
export function degExpr(expr) {
  let e = expr;
  e = e.replace(/\basin(?!h)\(/g, "__asinD(");
  e = e.replace(/\bacos(?!h)\(/g, "__acosD(");
  e = e.replace(/\batan(?!h)\(/g, "__atanD(");
  e = e.replace(/\bsin(?!h)\(/g, "__sinD(");
  e = e.replace(/\bcos(?!h)\(/g, "__cosD(");
  e = e.replace(/\btan(?!h)\(/g, "__tanD(");
  return e;
}

export function trigScope(angleMode, ans) {
  const f = angleFactor(angleMode);
  return {
    __sinD: (x) => Math.sin(x * f),
    __cosD: (x) => Math.cos(x * f),
    __tanD: (x) => Math.tan(x * f),
    __asinD: (x) => Math.asin(x) / f,
    __acosD: (x) => Math.acos(x) / f,
    __atanD: (x) => Math.atan(x) / f,
    Ans: ans,
  };
}

export function convertBase(val, base) {
  if (!Number.isFinite(val)) return "0";
  const v = Math.trunc(val);
  if (base === 10) return String(v);
  if (v < 0) return "-" + (v >>> 0).toString(base).toUpperCase();
  return v.toString(base).toUpperCase();
}
