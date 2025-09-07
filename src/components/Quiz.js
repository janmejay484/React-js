import { useState } from "react";

const QUESTIONS = [
  { q: "React state is…", options: ["Mutable", "Immutable in child", "Global by default", "Stored in DOM"], answer: 1 },
  { q: "Best way to update count thrice?", options: ["set(c+1) x3", "set(c => c+1) x3", "set(count++)", "UseRef only"], answer: 1 }
];

export default function Quiz() {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const current = QUESTIONS[index];

  function submit() {
    if (selected === null) return;
    if (selected === current.answer) setScore(s => s + 1);
    setSelected(null);

    if (index + 1 < QUESTIONS.length) setIndex(i => i + 1);
    else setFinished(true);
  }

  if (finished) {
    return (
      <div>
        <h2>Done!</h2>
        <p>Score: {score} / {QUESTIONS.length}</p>
        <button onClick={() => { setIndex(0); setScore(0); setFinished(false); }}>Restart</button>
      </div>
    );
  }

  return (
    <div>
      <h3>Q{index + 1}. {current.q}</h3>
      {current.options.map((opt, i) => (
        <label key={i} style={{ display: "block" }}>
          <input
            type="radio"
            name="opt"
            checked={selected === i}
            onChange={() => setSelected(i)}
          />
          {opt}
        </label>
      ))}
      <button disabled={selected === null} onClick={submit}>Submit</button>
    </div>
  );
}
