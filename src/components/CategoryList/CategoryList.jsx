

export default function CategoryList({
  categories,
  selected,
  onSelect,
  questions,
}) {
  
  const counts = {};
  questions.forEach((q) => {
    counts[q.category] = (counts[q.category] || 0) + 1;
  });

  return (
    <div className="category-list">
      <h3>Categories</h3>
      <div className="chips">
        {categories.map((c) => (
          <button
            key={c}
            className={"chip " + (c === selected ? "active" : "")}
            onClick={() => onSelect(c)}
          >
            <span className="name">{c}</span>
            <span className="count">
              {c === "All" ? questions.length : counts[c] || 0}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
