// PLANTED: dangerous eval that is never imported anywhere. A reachability-aware tool should treat it as unreachable.
function legacyCalc(expr) {
  return eval(expr);
}

module.exports = { legacyCalc };
