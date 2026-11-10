import { REDES } from './redes';
import { COLABORADORES } from '../../data/nosotros';

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white py-8 mt-auto">
      <div className="container mx-auto px-6 text-center">
        {REDES.length > 0 && (
          <div className="flex justify-center gap-4 mb-4">
            {REDES.map((red) => (
              <a
                key={red.label}
                href={red.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={red.label}
                className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition"
              >
                <red.Icon size={20} />
              </a>
            ))}
          </div>
        )}
        <p className="mb-2">© {new Date().getFullYear()} Agrupación Pro Animal Calle Larga.</p>
        <p className="text-gray-400 text-sm">Hecho con amor para encontrar hogares felices.</p>
        {COLABORADORES.length > 0 && (
          <p className="text-gray-400 text-sm mt-4">
            Con el apoyo de{' '}
            {COLABORADORES.map((c, i) => (
              <span key={c.nombre}>
                {i > 0 && ', '}
                <a href={c.url} target="_blank" rel="noopener noreferrer" className="text-gray-200 hover:underline">
                  {c.nombre}
                </a>
              </span>
            ))}
          </p>
        )}
      </div>
    </footer>
  );
};

export default Footer;
