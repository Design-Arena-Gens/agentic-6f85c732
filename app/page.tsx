import { CallToAction } from "../components/CallToAction";
import { FAQ } from "../components/FAQ";
import { FeatureGrid } from "../components/FeatureGrid";
import { Footer } from "../components/Footer";
import { Hero } from "../components/Hero";
import { LiveBotSimulator } from "../components/LiveBotSimulator";
import { NavBar } from "../components/NavBar";
import { Pricing } from "../components/Pricing";
import { Testimonials } from "../components/Testimonials";
import { WorkflowTimeline } from "../components/WorkflowTimeline";

export default function Page() {
  return (
    <>
      <NavBar />
      <main>
        <Hero />
        <FeatureGrid />
        <WorkflowTimeline />
        <LiveBotSimulator />
        <Testimonials />
        <Pricing />
        <FAQ />
        <CallToAction />
      </main>
      <Footer />
    </>
  );
}
