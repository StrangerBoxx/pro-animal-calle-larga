import { Heart, HandCoins, Megaphone } from 'lucide-react';
import { MERCADO_PAGO_URL } from '../../shared/config/site';
import WhatsAppButton from '../components/WhatsAppButton';
import donacionesMensuales, { formatoPesos } from '../data/donations';
import { REDES } from '../components/socialLinks';

const HelpCard = ({ icon, title, children }) => (
  <div className="bg-white rounded-2xl shadow-lg p-6 flex flex-col">
    <div className="w-12 h-12 rounded-full bg-green-100 text-green-700 flex items-center justify-center mb-4">
      {icon}
    </div>
    <h3 className="text-xl font-bold text-gray-800 mb-2">{title}</h3>
    <div className="text-gray-600 text-sm leading-relaxed flex-1 flex flex-col gap-4">{children}</div>
  </div>
);

const HowToHelp = () => {
  return (
    <section id="contact" className="bg-green-700 pt-8 md:pt-10 pb-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Cómo Ayudar</h2>
          <p className="text-green-50 text-lg max-w-2xl mx-auto">
            Somos voluntarios y cada ayuda cuenta. Elige la forma que más te acomode.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <HelpCard icon={<Heart size={24} />} title="Adopta">
            <p>Dale un hogar definitivo a uno de nuestros animalitos. Revisa la lista y escríbenos por el que te guste.</p>
            <button
              onClick={() => document.getElementById('animalsgrid')?.scrollIntoView({ behavior: 'smooth' })}
              className="mt-auto py-3 px-6 rounded-lg font-bold border-2 border-green-600 text-green-700 hover:bg-green-50 transition"
            >
              Ver animalitos
            </button>
          </HelpCard>

          <HelpCard icon={<HandCoins size={24} />} title="Dona">
            <p>Tu aporte nos ayuda a cubrir alimento, atención veterinaria y rescates. Cualquier monto suma.</p>
            {donacionesMensuales.length > 0 && (
              <button
                onClick={() => document.getElementById('socios')?.scrollIntoView({ behavior: 'smooth' })}
                className="text-left text-green-700 font-semibold hover:underline"
              >
                O hazte socio con un aporte mensual ↓
              </button>
            )}
            {MERCADO_PAGO_URL ? (
              <a
                href={MERCADO_PAGO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto flex items-center justify-center gap-2 bg-[#009EE3] text-white font-bold py-3 px-6 rounded-lg
                           shadow-md hover:bg-[#008ACB] hover:shadow-lg transition"
              >
                <HandCoins size={20} /> Donar con Mercado Pago
              </a>
            ) : (
              <WhatsAppButton mensaje="Hola! Me gustaría hacer una donación." className="mt-auto">
                Quiero donar
              </WhatsAppButton>
            )}
          </HelpCard>

          <HelpCard icon={<Megaphone size={24} />} title="Difunde">
            <p>Compartir nuestras publicaciones ayuda a que más animalitos encuentren familia. ¡Síguenos!</p>
            <div className="mt-auto flex flex-col gap-2">
              {REDES.map((red) => (
                <a
                  key={red.label}
                  href={red.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-green-700 font-semibold hover:underline break-all"
                >
                  <red.Icon size={18} className="shrink-0" /> {red.label}
                </a>
              ))}
            </div>
          </HelpCard>
        </div>

        {donacionesMensuales.length > 0 && (
          <div id="socios" className="mt-16 scroll-mt-24">
            <div className="text-center mb-8">
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">Hazte socio: sé un salvador de vidas</h3>
              <p className="text-green-50 max-w-2xl mx-auto">
                Con un aporte mensual nos ayudas a planificar rescates y tratamientos. Cada opción lleva el nombre de
                uno de nuestros rescatados más emblemáticos.
              </p>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
              {donacionesMensuales.map((d) => (
                <a
                  key={d.nombre}
                  href={d.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group bg-white rounded-2xl shadow-lg overflow-hidden flex flex-col hover:-translate-y-1 hover:shadow-xl transition"
                >
                  <div className="aspect-square overflow-hidden">
                    <img
                      src={d.foto}
                      alt={d.nombre}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-4 text-center flex-1 flex flex-col">
                    <p className="text-gray-500 text-sm">Aporte {d.nombre}</p>
                    <p className="text-2xl font-bold text-gray-800 mb-3">
                      {formatoPesos(d.monto)}
                      <span className="text-sm font-normal text-gray-500"> /mes</span>
                    </p>
                    <span className="mt-auto py-2 px-3 rounded-lg font-bold text-sm md:text-base bg-green-600 text-white group-hover:bg-green-700 transition">
                      Aportar
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        )}

        <div className="text-center mt-16">
          <p className="text-green-50 mb-4">¿Quieres ayudar de otra forma? Conversemos.</p>
          <div className="flex justify-center">
            <WhatsAppButton mensaje="Hola! Me gustaría ayudar a la agrupación. ¿De qué otras formas puedo colaborar?">
              Otras formas de ayudar
            </WhatsAppButton>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowToHelp;
