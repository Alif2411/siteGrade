import Hero from "../components/Hero";
import { FeatureSection, HowItWorks, FinalCTA } from "../components/LandingSections";
import StackingCards from "../components/StackingCards";

export default function HomePage() {
  return <><Hero/><section className="container"><div className="feature-strip"><div className="strip-intro">Good websites work for everyone.</div><div className="strip-item"><b>Real signals</b><span>Data straight from Lighthouse</span></div><div className="strip-item"><b>Clear next steps</b><span>Findings with plain language</span></div><div className="strip-item"><b>Built for progress</b><span>Compare, save, improve</span></div></div></section><FeatureSection/><HowItWorks/><StackingCards/><FinalCTA/></>;
}
