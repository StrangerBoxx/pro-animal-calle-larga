import { useState, useEffect } from 'react';
import { Heart } from 'lucide-react';

// Archivos dentro de public/hero. Se muestran en este orden.
// Acepta videos (.mp4) e imágenes (.jpg, .png, .webp).
const slideFiles = [
    'dogrun.mp4',
    'rescate-1.jpg',
    'rescate-3.jpg',
    'perritos.mp4',
    'rescate-2.jpg',
    'rescate-4.jpg',
    'granjota.mp4',
];

const SLIDE_MS = 5000;

const slides = slideFiles.map((file) => ({
    src: `${import.meta.env.BASE_URL}hero/${file}`,
    isVideo: file.toLowerCase().endsWith('.mp4'),
}));

const HeroCarousel = () => {
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        if (slides.length < 2) return;

        // Se reinicia en cada cambio, así al tocar un indicador el slide dura completo
        const timeout = setTimeout(() => {
            setCurrentIndex((prev) => (prev + 1) % slides.length);
        }, SLIDE_MS);

        return () => clearTimeout(timeout);
    }, [currentIndex]);

    if (slides.length === 0) {
        return null;
    }

    const nextIndex = (currentIndex + 1) % slides.length;

    return (
        <div className="relative w-full h-[65vh] md:h-[calc(100svh-72px)] lg:h-[calc(100svh-84px)] overflow-hidden bg-gray-900">
            {/* Solo se montan el slide actual y el siguiente, para no descargar todo a la vez */}
            {slides.map((slide, index) => {
                if (index !== currentIndex && index !== nextIndex) return null;

                const active = index === currentIndex;
                const style = {
                    opacity: active ? 1 : 0,
                    zIndex: active ? 1 : 0,
                };
                const className = 'absolute inset-0 w-full h-full object-cover transition-opacity duration-1000';

                return slide.isVideo ? (
                    <video
                        key={slide.src}
                        src={slide.src}
                        autoPlay
                        loop
                        muted
                        playsInline
                        className={className}
                        style={style}
                    />
                ) : (
                    <img
                        key={slide.src}
                        src={slide.src}
                        alt=""
                        className={`${className} ${active ? 'hero-zoom' : ''}`}
                        style={style}
                    />
                );
            })}

            <div className="absolute inset-0 z-10 bg-black/40" />

            <div className="absolute inset-0 z-20 flex items-center justify-center">
                <div className="text-center text-white px-6 max-w-4xl">
                    <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold mb-8 leading-tight drop-shadow-lg">
                        Rescatamos, cuidamos y buscamos hogar para los animalitos de Calle Larga
                    </h1>
                    <button
                        onClick={() => document.getElementById('animalsgrid')?.scrollIntoView({ behavior: 'smooth' })}
                        className="inline-flex items-center gap-2 bg-green-600 text-white text-lg font-bold px-8 py-4 rounded-full
                                   shadow-xl hover:bg-green-700 hover:scale-105 transition"
                    >
                        <Heart size={22} /> Ver animalitos
                    </button>
                </div>
            </div>

            {/* Indicadores */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex gap-2">
                {slides.map((slide, index) => (
                    <button
                        key={slide.src}
                        onClick={() => setCurrentIndex(index)}
                        aria-label={`Ver imagen ${index + 1}`}
                        className={`h-2 rounded-full transition-all ${
                            index === currentIndex ? 'w-6 bg-white' : 'w-2 bg-white/50 hover:bg-white/80'
                        }`}
                    />
                ))}
            </div>
        </div>
    );
};

export default HeroCarousel;
