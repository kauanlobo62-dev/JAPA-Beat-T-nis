import {useState} from 'react';
import {CatalogSection} from './components/CatalogSection';
import {ContactScheduleSection} from './components/ContactScheduleSection';
import {Footer} from './components/Footer';
import {Hero} from './components/Hero';
import {Navbar} from './components/Navbar';
import {ShowroomSection} from './components/ShowroomSection';

export default function App() {
  const [selectedProduct, setSelectedProduct] = useState(
    'Conjunto Sala de Jantar Madeira & Couro Caramelo'
  );

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({behavior: 'smooth'});
    }
  };

  const handleRequestQuote = (itemTitle: string) => {
    setSelectedProduct(itemTitle);
    scrollToSection('horarios');
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-zinc-950">
      <Navbar onQuoteClick={() => scrollToSection('horarios')} />
      <main className="flex-1">
        <Hero onExploreCatalog={() => scrollToSection('catalogo')} />
        <CatalogSection onRequestQuote={handleRequestQuote} />
        <ShowroomSection />
        <ContactScheduleSection selectedProduct={selectedProduct} />
      </main>
      <Footer />
    </div>
  );
}
