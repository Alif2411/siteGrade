export default function ScoreRing({ score, label }) {
  const value = Number.isFinite(score) ? score : 0;
  return <div className="score-ring" style={{ "--progress": value }} role="img" aria-label={`${label}: ${score === null ? "unavailable" : `${score} out of 100`}`}>
    <div><strong>{score === null ? "—" : score}</strong><small>{score === null ? "n/a" : "score"}</small></div>
  </div>;
}
