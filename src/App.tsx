import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Modules from './components/Modules';
import Connie from './components/Connie';
import Architecture from './components/Architecture';
import Team from './components/Team';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <About />
      <Modules />
      <Connie />
      <Architecture />
      <Team />
      <Footer />
    </div>
  );
}

export default App;
