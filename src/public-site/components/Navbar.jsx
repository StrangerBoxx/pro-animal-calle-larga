import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import Logo from '../../shared/components/Logo';

const SECTIONS = [
  { id: 'home', label: 'Inicio' },
  { id: 'animalsgrid', label: 'Animalitos' },
  { id: 'nosotros', label: 'Nosotros' },
];

// Sube al inicio con una animación rápida (ease-out). Respeta "reducir movimiento" del sistema.
const scrollToTop = (duracion = 500) => {
  const inicio = window.scrollY;
  if (inicio === 0) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    window.scrollTo(0, 0);
    return;
  }
  const t0 = performance.now();
  const paso = (ahora) => {
    const p = Math.min((ahora - t0) / duracion, 1);
    const ease = 1 - Math.pow(1 - p, 3);
    window.scrollTo(0, inicio * (1 - ease));
    if (p < 1) requestAnimationFrame(paso);
  };
  requestAnimationFrame(paso);
};

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // Sección activa actual (por defecto 'home')
  const [activeSection, setActiveSection] = useState('home');
  // Menú desplegable en celular
  const [menuOpen, setMenuOpen] = useState(false);

  // "Espía" el scroll para saber en qué sección estamos
  useEffect(() => {
    // La sección activa es la última cuyo inicio ya pasó bajo el menú.
    // Así las secciones intermedias (ej. "Ya encontraron hogar") cuentan como la anterior.
    const handleScrollSpy = () => {
      const linea = window.scrollY + 150;
      const alFinal = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;

      let actual = 'home';
      for (const sectionId of [...SECTIONS.map((s) => s.id), 'contact']) {
        if (sectionId === 'home') continue;
        const element = document.getElementById(sectionId);
        if (element && element.getBoundingClientRect().top + window.scrollY <= linea) actual = sectionId;
      }
      setActiveSection(alFinal ? 'contact' : actual);
    };

    handleScrollSpy();
    window.addEventListener('scroll', handleScrollSpy, { passive: true });
    return () => window.removeEventListener('scroll', handleScrollSpy);
  }, []);

  // Scroll suave a una sección (si estamos en otra página, vuelve al inicio primero)
  const handleScroll = (sectionId) => {
    setMenuOpen(false);
    const scrollToSection = () => {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    };

    if (location.pathname === '/') {
      scrollToSection();
    } else {
      navigate('/');
      setTimeout(scrollToSection, 100);
    }
  };

  const getButtonClass = (sectionName) => {
    const isActive = activeSection === sectionName;
    return `transition-colors font-medium px-3 py-1 rounded-full ${
      isActive
        ? 'text-green-700 font-bold bg-green-100'
        : 'text-gray-600 hover:text-green-600'
    }`;
  };

  const helpButtonClass = `px-5 py-2 rounded-full transition transform hover:scale-105 shadow-md font-bold ${
    activeSection === 'contact'
      ? 'bg-green-900 text-white ring-2 ring-green-300'
      : 'bg-green-600 text-white hover:bg-green-700'
  }`;

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="w-full h-[72px] lg:h-[84px] px-4 sm:px-6 lg:px-10 flex justify-between items-center">

        {/* LOGO */}
        <Link
          to="/"
          onClick={() => { setMenuOpen(false); scrollToTop(); }}
          aria-label="Agrupación Pro Animal Calle Larga - Inicio"
          className="cursor-pointer"
        >
          <Logo />
        </Link>

        {/* MENÚ ESCRITORIO */}
        <ul className="hidden md:flex gap-4 items-center">
          {SECTIONS.map(({ id, label }) => (
            <li key={id}>
              <button onClick={() => handleScroll(id)} className={getButtonClass(id)}>
                {label}
              </button>
            </li>
          ))}
          <li className="ml-4">
            <button onClick={() => handleScroll('contact')} className={helpButtonClass}>
              Cómo Ayudar
            </button>
          </li>
        </ul>

        {/* BOTÓN MENÚ CELULAR */}
        <button
          onClick={() => setMenuOpen((open) => !open)}
          className="md:hidden p-2 text-gray-700 rounded-lg hover:bg-gray-100"
          aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* MENÚ CELULAR */}
      {menuOpen && (
        <ul className="md:hidden px-4 sm:px-6 pb-4 flex flex-col gap-2">
          {SECTIONS.map(({ id, label }) => (
            <li key={id}>
              <button onClick={() => handleScroll(id)} className={`w-full text-left ${getButtonClass(id)}`}>
                {label}
              </button>
            </li>
          ))}
          <li className="pt-2">
            <button onClick={() => handleScroll('contact')} className={`w-full ${helpButtonClass}`}>
              Cómo Ayudar
            </button>
          </li>
        </ul>
      )}
    </nav>
  );
};

export default Navbar;
