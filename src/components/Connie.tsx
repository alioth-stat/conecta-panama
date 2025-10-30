import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, MessageCircle, Sparkles, Brain, Globe } from 'lucide-react';
import { CONNIE_INFO } from '../constants';

const Connie = () => {
  const personalityIcons = [Heart, MessageCircle, Sparkles, Globe, Brain];
  const [currentImage, setCurrentImage] = useState(0);

  const connieImages = [
    '/assets/connie-hablando.jpg',
    '/assets/connie-1.jpg',
    '/assets/connie-2.jpg'
  ];

  // Cambiar imagen cada 4 segundos
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % connieImages.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="connie" className="py-20 px-6 sm:px-12 bg-white relative overflow-hidden">
      {/* Fondo decorativo */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-sm text-gray-500 uppercase tracking-wide mb-4">
            ASISTENTE INTELIGENTE
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Conoce a Connie
          </h2>
          <div className="w-24 h-1 bg-primary mx-auto" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          {/* Izquierda - Visual con imágenes de Connie */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex justify-center"
          >
            <div className="relative">
              {/* Contenedor principal con animación de flotación */}
              <motion.div
                animate={{
                  y: [0, -15, 0],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="relative w-72 h-72 sm:w-96 sm:h-96"
              >
                {/* Fondo circular con gradiente */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-primary/10 to-accent/20 rounded-full blur-2xl" />

                {/* Imagen de Connie con transición suave */}
                <div className="relative w-full h-full rounded-full overflow-hidden shadow-2xl border-4 border-white">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={currentImage}
                      src={connieImages[currentImage]}
                      alt={`Connie ${currentImage + 1}`}
                      initial={{ opacity: 0, scale: 1.1 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ duration: 0.5 }}
                      className="w-full h-full object-cover"
                    />
                  </AnimatePresence>
                </div>

                {/* Logo circular de Connie flotante */}
                <motion.div
                  animate={{
                    y: [0, -10, 0],
                    rotate: [0, 5, 0],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className="absolute -top-6 -right-6 w-24 h-24 bg-white rounded-full shadow-2xl overflow-hidden border-4 border-primary/20"
                >
                  <img
                    src="/assets/connie-logo.jpg"
                    alt="Connie Logo"
                    className="w-full h-full object-cover"
                  />
                </motion.div>

                {/* Elemento flotante de Sparkles */}
                <motion.div
                  animate={{
                    y: [0, -10, 0],
                  }}
                  transition={{
                    duration: 3,
                    delay: 1,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className="absolute -top-4 -left-4 w-16 h-16 bg-white rounded-2xl shadow-xl flex items-center justify-center"
                >
                  <Sparkles className="w-8 h-8 text-accent" />
                </motion.div>

                {/* Elemento flotante de Heart */}
                <motion.div
                  animate={{
                    y: [0, 10, 0],
                  }}
                  transition={{
                    duration: 3,
                    delay: 0.5,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className="absolute -bottom-4 -left-4 w-16 h-16 bg-white rounded-2xl shadow-xl flex items-center justify-center"
                >
                  <Heart className="w-8 h-8 text-primary fill-primary" />
                </motion.div>
              </motion.div>

              {/* Indicadores de imagen */}
              <div className="flex justify-center gap-2 mt-6">
                {connieImages.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImage(index)}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      currentImage === index
                        ? 'bg-primary w-8'
                        : 'bg-gray-300 hover:bg-gray-400'
                    }`}
                    aria-label={`Ver imagen ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          </motion.div>

          {/* Derecha - Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div>
              <h3 className="text-3xl font-bold text-gray-900 mb-2">
                {CONNIE_INFO.name}
              </h3>
              <p className="text-primary font-semibold text-lg mb-4">
                {CONNIE_INFO.role}
              </p>
              <p className="text-gray-700 leading-relaxed text-lg">
                {CONNIE_INFO.description}
              </p>
            </div>

            <div className="bg-gradient-to-r from-primary/5 to-accent/5 rounded-2xl p-6">
              <h4 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Heart className="w-5 h-5 text-primary" />
                Personalidad de Connie
              </h4>
              <ul className="space-y-3">
                {CONNIE_INFO.personality.slice(0, 3).map((trait, index) => (
                  <li key={index} className="flex items-start gap-2 text-gray-700">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                    <span>{trait}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>

        {/* Capacidades */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gray-50 rounded-3xl p-8 sm:p-12"
        >
          <h4 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            ¿Cómo te puede ayudar Connie?
          </h4>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {CONNIE_INFO.capabilities.map((capability, index) => {
              const Icon = personalityIcons[index % personalityIcons.length];
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * index }}
                  className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow"
                >
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <p className="text-gray-800 font-medium">{capability}</p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Connie;
