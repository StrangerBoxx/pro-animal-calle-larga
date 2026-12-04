import { useCallback } from 'react';
import { useMatch, useNavigate } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import useAnimals from '../../shared/controllers/useAnimals';
import { whatsappLink } from '../../shared/config/site';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import AnimalDetail from '../components/AnimalDetail';
import HeroCarousel from '../sections/HeroCarousel';
import AnimalsSection from '../sections/AnimalsSection';
import AdoptedSection from '../sections/AdoptedSection';
import AboutSection from '../sections/AboutSection';
import FaqSection from '../sections/FaqSection';
import HowToHelp from '../sections/HowToHelp';

const HomePage = () => {
  const { status, todos, disponibles, adoptados } = useAnimals();
  const whatsapp = whatsappLink('Hola! Tengo una consulta.');

  // La ficha abierta depende de la URL (#/animal/<id>), así cada animal tiene su propio enlace
  const id = useMatch('/animal/:id')?.params.id;
  const navigate = useNavigate();
  const selected = id ? todos.find((a) => a.id === id) : null;

  const abrir = (animal) => navigate(`/animal/${animal.id}`);
  const cerrar = useCallback(() => navigate('/', { preventScrollReset: true }), [navigate]);

  return (
    <div id="home" className="min-h-screen flex flex-col bg-gray-50 font-sans">
      <Navbar />
      <HeroCarousel />
      <AnimalsSection animals={disponibles} status={status} onSelect={abrir} />
      <AdoptedSection animals={adoptados} onSelect={abrir} />
      <AboutSection />
      <FaqSection />
      <HowToHelp />
      <Footer />

      {selected && <AnimalDetail key={selected.id} animal={selected} onClose={cerrar} />}

      {/* Botón flotante de WhatsApp (no aparece si falta el número en config/site.js) */}
      {whatsapp && (
        <a
          href={whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Escríbenos por WhatsApp"
          className="fixed bottom-5 right-5 z-40 w-14 h-14 rounded-full bg-[#25D366] text-white
                     flex items-center justify-center shadow-xl hover:scale-110 transition"
        >
          <MessageCircle size={28} />
        </a>
      )}
    </div>
  );
};

export default HomePage;
