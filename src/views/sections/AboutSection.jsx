import { LEMA, VISION, PILARES, FUNDADORAS } from '../../data/nosotros';

const AboutSection = () => {
  return (
    <section id="nosotros" className="bg-white py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <p className="text-green-600 font-semibold uppercase tracking-wide text-sm mb-3">{LEMA}</p>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-5">Quiénes somos</h2>
          <p className="text-gray-600 text-lg leading-relaxed mb-4">
            Somos una organización local de Calle Larga formada por voluntarios que rescatan, rehabilitan y buscan
            hogar para animales abandonados.
          </p>
          <p className="text-gray-500 leading-relaxed">
            <span className="font-semibold text-gray-700">Nuestra visión:</span> {VISION}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {PILARES.map((pilar, i) => (
            <article key={pilar.titulo} className="bg-gray-50 rounded-2xl overflow-hidden shadow-sm">
              <img src={pilar.foto} alt={pilar.titulo} loading="lazy" className="w-full aspect-[4/3] object-cover" />
              <div className="p-6">
                <p className="text-green-600 font-bold text-sm mb-1">0{i + 1}</p>
                <h3 className="text-xl font-bold text-gray-800 mb-2">{pilar.titulo}</h3>
                <p className="text-gray-600 leading-relaxed">{pilar.texto}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="text-center">
          <h3 className="text-2xl font-bold text-gray-800 mb-8">Nuestras fundadoras</h3>
          <ul className="flex flex-wrap justify-center gap-10">
            {FUNDADORAS.map((f) => (
              <li key={f.nombre} className="flex flex-col items-center gap-3">
                <img
                  src={f.foto}
                  alt={f.nombre}
                  loading="lazy"
                  className="w-28 h-28 rounded-full object-cover ring-4 ring-green-100"
                />
                <span className="font-semibold text-gray-800">{f.nombre}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
