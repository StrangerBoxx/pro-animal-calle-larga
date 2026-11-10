import { ChevronDown } from 'lucide-react';
import faq from '../../data/faq';

const FaqSection = () => {
  if (faq.length === 0) return null;

  return (
    <section id="faq" className="pt-6 md:pt-8 pb-20 px-6">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-3xl font-bold text-gray-800 mb-10 text-center">Preguntas frecuentes</h2>

        <div className="space-y-3">
          {faq.map(({ pregunta, respuesta }) => (
            <details key={pregunta} className="group bg-white rounded-xl shadow-sm border border-gray-100">
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none p-5 font-semibold text-gray-800">
                {pregunta}
                <ChevronDown size={20} className="shrink-0 text-green-600 transition-transform group-open:rotate-180" />
              </summary>
              <p className="px-5 pb-5 text-gray-600 leading-relaxed">{respuesta}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FaqSection;
