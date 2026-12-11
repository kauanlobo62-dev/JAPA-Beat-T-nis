import {useState} from 'react';
import {ContactLocationSection} from './components/ContactLocationSection';
import {Footer} from './components/Footer';
import {GallerySection} from './components/GallerySection';
import {Hero} from './components/Hero';
import {ModalitiesSection} from './components/ModalitiesSection';
import {Navbar} from './components/Navbar';
import {StructureSection} from './components/StructureSection';

export default function App() {
  const [selectedInterest, setSelectedInterest] = useState('Locação de Quadra');

  const scrollToLocation = () => {
    const el = document.getElementById('localizacao');
    if (el) {
      el.scrollIntoView({behavior: 'smooth'});
    }
  };

  const handleSelectInterest = (interest: string) => {
    setSelectedInterest(interest);
    scrollToLocation();
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar onBookClick={scrollToLocation} />
      <main className="flex-1">
        <Hero onNavigateContact={scrollToLocation} />
        <ModalitiesSection onSelectInterest={handleSelectInterest} />
        <StructureSection />
        <GallerySection />
        <ContactLocationSection selectedInterest={selectedInterest} />
      </main>
      <Footer />
    </div>
  );
}
