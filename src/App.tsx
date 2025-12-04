import { Hero } from "./components/Hero";
import { FocusAreas } from "./components/FocusAreas";
import { Experience } from "./components/Experience";
import { Education } from "./components/Education";
import { Activities } from "./components/Activities";
import { Contact } from "./components/Contact";

export default function App() {
  return (
    <div className="min-h-screen bg-neutral-50">
      <Hero />
      <FocusAreas />
      <Experience />
      <Education />
      <Activities />
      <Contact />
    </div>
  );
}