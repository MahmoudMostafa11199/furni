import './App.css';
import CraftedSection from './components/CraftedSection';
import FeaturedList from './components/FeaturedList';
import HelpSection from './components/HelpSection';
import HeroSection from './components/HeroSection';
import Navbar from './components/Navbar';
import WhyChooseUs from './components/WhyChooseUs';

function App() {
  return (
    <>
      <Navbar />

      <HeroSection />

      <CraftedSection />

      <WhyChooseUs />

      <HelpSection />

      <FeaturedList />
    </>
  );
}

export default App;
