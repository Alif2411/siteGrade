import ScoreRing from "./ScoreRing";
import { scoreLabel } from "../lib/utils";

export default function ScoreCard({ title, score }) {
  return <article className="score-card"><div className="score-card-top"><span>{title}</span><span className="score-dot" aria-hidden="true"/></div><div className="score-main"><ScoreRing score={score} label={title}/><div className="score-status"><b>{scoreLabel(score)}</b>{score === null ? "No score was returned" : "Lighthouse category score"}</div></div></article>;
}
