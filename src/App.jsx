import React, { useEffect, useMemo, useState } from "react";
import CategoryList from "./components/CategoryList/CategoryList";
import ChartPanel from "./components/ChartPanel/ChartPanel";
import { decodeHtml } from "./utils";

export default function App() {
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState("All");

  useEffect(() => {
    
    async function fetchQuestions() {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch("https://opentdb.com/api.php?amount=50");
        const json = await res.json();
        if (json.response_code !== 0) {
          throw new Error("API returned response_code " + json.response_code);
        }
        
        const qs = (json.results || []).map((q) => ({
          ...q,
          question: decodeHtml(q.question),
          correct_answer: decodeHtml(q.correct_answer),
          incorrect_answers: q.incorrect_answers.map((a) => decodeHtml(a)),
        }));
        setQuestions(qs);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchQuestions();
  }, []);

  const categories = useMemo(() => {
    const set = new Set(questions.map((q) => q.category));
    return ["All", ...Array.from(set)];
  }, [questions]);

  const filtered = useMemo(() => {
    if (selectedCategory === "All") return questions;
    return questions.filter((q) => q.category === selectedCategory);
  }, [questions, selectedCategory]);

  return (
    <div className="container">
      <header>
        <h1>Open Trivia Visualizer</h1>
        <p className="subtitle">
          Visualize question distributions by category and difficulty (data from
          Open Trivia DB)
        </p>
      </header>

      <main>
        <aside>
          <CategoryList
            categories={categories}
            selected={selectedCategory}
            onSelect={setSelectedCategory}
            questions={questions}
          />
        </aside>

        <section className="content">
          {loading && <div className="message">Loading questions...</div>}
          {error && <div className="message error">Error: {error}</div>}
          {!loading && !error && (
            <>
              <ChartPanel questions={filtered} />

              <div className="preview">
                <h3>Sample Questions ({filtered.length})</h3>
                <ul>
                  {filtered.slice(0, 6).map((q, idx) => (
                    <li key={idx}>
                      <strong>{q.question}</strong>
                      <div className="meta">
                        {q.category} — {q.difficulty}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </>
          )}
        </section>
      </main>
      <footer>
        <small>
          Data from{" "}
          <a href="https://opentdb.com" target="_blank">
            Open Trivia DB
          </a>
          . Built with React + Recharts.
        </small>
      </footer>
    </div>
  );
}
