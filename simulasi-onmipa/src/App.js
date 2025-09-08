import React, { useState, useEffect } from 'react';

const WAKTU_UJIAN = 90 * 60;

const QUESTIONS = [
  {
    id: 1,
    stem: 'Kelainan kromosom khas pada >90% kasus CML adalah …',
    choices: ['Delesi 5q', 'Trisomi 21', 'Translokasi t(14;21)', 'Translokasi t(9;22) kromosom Philadelphia', 'Inversi kromosom 16'],
    answerIndex: 3
  },
  {
    id: 2,
    stem: 'Protein kloroplas diimpor dari sitosol melalui sinyal …',
    choices: ['Peptida transit N-terminal', 'Sinyal GPI-anchor', 'Urutan PTS1', 'Motif KDEL', 'Motif GTP-binding'],
    answerIndex: 0
  }
];

export default function App() {
  const [timeLeft, setTimeLeft] = useState(WAKTU_UJIAN);
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (timeLeft > 0 && !submitted) {
      const timer = setInterval(() => setTimeLeft(t => t - 1), 1000);
      return () => clearInterval(timer);
    }
  }, [timeLeft, submitted]);

  const handleSelect = (qId, choiceIndex) => {
    setAnswers(prev => ({ ...prev, [qId]: choiceIndex }));
  };

  const handleSubmit = () => setSubmitted(true);

  const score = Object.entries(answers).reduce((acc, [qId, ans]) => {
    const q = QUESTIONS.find(q => q.id === parseInt(qId));
    return acc + (q.answerIndex === ans ? 1 : 0);
  }, 0);

  return (
    <div style={{ padding: 20 }}>
      <h1>Simulasi ONMIPA Biologi 2025</h1>
      <p>Waktu tersisa: {Math.floor(timeLeft/60)}:{('0'+(timeLeft%60)).slice(-2)}</p>
      {!submitted ? (
        <div>
          {QUESTIONS.map(q => (
            <div key={q.id} style={{ marginBottom: 20 }}>
              <p><b>{q.id}. {q.stem}</b></p>
              {q.choices.map((c, i) => (
                <label key={i} style={{ display: 'block' }}>
                  <input
                    type="radio"
                    name={`q${q.id}`}
                    checked={answers[q.id] === i}
                    onChange={() => handleSelect(q.id, i)}
                  />
                  {c}
                </label>
              ))}
            </div>
          ))}
          <button onClick={handleSubmit}>Kumpulkan</button>
        </div>
      ) : (
        <div>
          <h2>Hasil Ujian</h2>
          <p>Skor: {score} / {QUESTIONS.length}</p>
        </div>
      )}
    </div>
  );
}
