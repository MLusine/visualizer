export function getCategoryCounts(questions) {
  const map = {};
  questions.forEach((q) => {
    const name = q.category || "Unknown";
    map[name] = (map[name] || 0) + 1;
  });
  return Object.entries(map).map(([name, count]) => ({ name, count }));
}

export function getDifficultyCounts(questions) {
  const map = { easy: 0, medium: 0, hard: 0 };
  questions.forEach((q) => {
    const d = (q.difficulty || "easy").toLowerCase();
    map[d] = (map[d] || 0) + 1;
  });
  return Object.entries(map).map(([name, value]) => ({ name, value }));
}

export function decodeHtml(html) {
  
  if (!html) return html;
  const txt = document.createElement("textarea");
  txt.innerHTML = html;
  return txt.value;
}
