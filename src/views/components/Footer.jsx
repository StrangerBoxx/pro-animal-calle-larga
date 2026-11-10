import { Link } from 'react-router-dom';
import { REDES } from './socialLinks';
import { COLABORADORES } from '../../data/about';

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white py-5 mt-auto">
      <div className="container mx-auto px-6 md:pr-24 flex flex-col md:flex-row items-center justify-between gap-3 text-center md:text-left">
        <div className="space-y-1">
          <p className="text-sm">© {new Date().getFullYear()} Agrupación Pro Animal Calle Larga</p>
          <p className="text-xs text-gray-400">
            Hecho con amor para encontrar hogares felices
            {COLABORADORES.length > 0 && (
              <>
                {' · Con el apoyo de '}
                {COLABORADORES.map((c, i) => (
                  <span key={c.nombre}>
                    {i > 0 && ', '}
                    <a href={c.url} target="_blank" rel="noopener noreferrer" className="text-gray-200 hover:underline">
                      {c.nombre}
                    </a>
                  </span>
                ))}
              </>
            )}
            {' · '}
            {/* Acceso discreto al panel para voluntarios */}
            <Link to="/admin" className="text-gray-500 hover:text-gray-300 transition">
              Voluntarios
            </Link>
          </p>
        </div>

        {REDES.length > 0 && (
          <div className="flex gap-2 shrink-0">
            {REDES.map((red) => (
              <a
                key={red.label}
                href={red.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={red.label}
                className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition"
              >
                <red.Icon size={18} />
              </a>
            ))}
          </div>
        )}
      </div>
    </footer>
  );
};

export default Footer;
