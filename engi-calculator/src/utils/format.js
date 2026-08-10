export function fmtNum(n) {
  if (n === null || n === undefined) return "";
  if (typeof n === "object" && n.isComplex) return fmtComplex(n);
  if (typeof n !== "number") {
    try {
      n = n.valueOf();
    } catch (e) {
      return String(n);
    }
  }
  if (Number.isNaN(n)) return "Math ERROR";
  if (!Number.isFinite(n)) return n > 0 ? "∞" : "-∞";
  if (n === 0) return "0";
  if (Math.abs(n) < 1e-9 || Math.abs(n) >= 1e10) return n.toExponential(6).replace(/e\+?/, "e");
  return parseFloat(n.toPrecision(10)).toString();
}

export function fmtComplex(c) {
  const re = parseFloat(c.re.toPrecision(8));
  const im = parseFloat(c.im.toPrecision(8));
  if (im === 0) return fmtNum(re);
  if (re === 0) return `${im}i`;
  return `${fmtNum(re)} ${im >= 0 ? "+" : "-"} ${fmtNum(Math.abs(im))}i`;
}
