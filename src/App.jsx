
import Navbar from './Components/Navbar';
import Hero from './Components/Hero/Hero';
import MarqueeRibbon from './Components/MarqueeRibbon';
import About from './Components/About/About';
import Numbers from './Components/Numbers';
import StoryScroll from './Components/StoryScroll';
import Project from './Components/Projectss/Project';
import HowIWork from './Components/HowIWork';
import Skills from './Components/Skills';
import Journey from './Components/Journey';
import Contact from './Components/Contact/Contact';
import Footer from './Components/Footer/Footer';
import AskBot from './Components/AskBot';
import GitHubStats from './Components/GitHubStats';

const App = () => {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <MarqueeRibbon />
        <About />
        <Numbers />
        <StoryScroll />
        <Project />
        <GitHubStats />
        <HowIWork />
        <Skills />
        <Journey />
        <Contact />
      </main>
      <Footer />
      <AskBot />
    </>
  );
};

export default App;
