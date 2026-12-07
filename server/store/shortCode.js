// "Short Name" auto-code: the first letter of the party name, uppercased,
// plus a serial number that restarts for every starting letter - e.g. the
// first master named "Acme Traders" gets "A0001", the next A-name gets
// "A0002", and the first B-name gets "B0001" regardless of how many A-names
// exist. Used both for a live preview (GET /api/masters/next-short-code) and,
// authoritatively, inside store.createMaster so the assigned code can never
// collide even if a preview was stale.
function nextShortCode(existingRows, masterName) {
  const letter = (String(masterName || "").trim()[0] || "X").toUpperCase();
  const escaped = letter.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const re = new RegExp(`^${escaped}(\\d+)$`, "i");
  let max = 0;
  existingRows.forEach((r) => {
    const m = re.exec(String(r.ShortName || ""));
    if (m) max = Math.max(max, parseInt(m[1], 10));
  });
  return letter + String(max + 1).padStart(4, "0");
}

module.exports = { nextShortCode };
