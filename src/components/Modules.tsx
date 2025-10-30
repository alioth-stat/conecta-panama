import { motion } from 'framer-motion';
import { GraduationCap, Store, ArrowRight, Wifi, MapPin, Sparkles, TrendingUp } from 'lucide-react';
import { MODULES } from '../constants';

const Modules = () => {
  const iconMap: Record<string, any> = {
    GraduationCap,
    Store
  };

  const moduleImages: Record<string, string> = {
    'red-sabiduria': '/assets/red-sabiduria.png',
    'mercado-local': '/assets/mercado-local.png'
  };

  const featureIcons = [Wifi, MapPin, Sparkles, TrendingUp];

  return (
    <section id="modules" className="py-20 px-6 sm:px-12 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-sm text-gray-500 uppercase tracking-wide mb-4">
            MÓDULOS MVP
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Funcionalidades Principales
          </h2>
          <div className="w-24 h-1 bg-primary mx-auto mb-6" />
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Dos módulos potentes diseñados para transformar la educación y economía local
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {MODULES.map((module, index) => {
            const Icon = iconMap[module.icon];
            const moduleImage = moduleImages[module.id];

            return (
              <motion.div
                key={module.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 * index }}
                className="group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500"
              >
                {/* Imagen del módulo */}
                <div className="relative h-64 overflow-hidden">
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.4 }}
                    className="w-full h-full"
                  >
                    <img
                      src={moduleImage}
                      alt={module.name}
                      className="w-full h-full object-cover"
                    />
                  </motion.div>

                  {/* Overlay con gradiente */}
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"
                  />

                  {/* Ícono flotante */}
                  <motion.div
                    animate={{
                      y: [0, -10, 0],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                    className="absolute top-6 right-6 w-16 h-16 rounded-2xl flex items-center justify-center shadow-2xl"
                    style={{ backgroundColor: module.color }}
                  >
                    <Icon className="w-8 h-8 text-white" />
                  </motion.div>

                  {/* Título en la imagen */}
                  <div className="absolute bottom-6 left-6 right-6">
                    <h3 className="text-2xl font-bold text-white mb-1 drop-shadow-lg">
                      {module.name}
                    </h3>
                  </div>
                </div>

                {/* Contenido */}
                <div className="p-8">
                  <p className="text-gray-700 leading-relaxed mb-6">
                    {module.description}
                  </p>

                  <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-4">
                    Características principales
                  </h4>

                  <div className="space-y-3 mb-6">
                    {module.features.map((feature, idx) => {
                      const FeatureIcon = featureIcons[idx % featureIcons.length];
                      return (
                        <div
                          key={idx}
                          className="flex items-center gap-3 text-gray-700"
                        >
                          <div
                            className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                            style={{ backgroundColor: `${module.color}20` }}
                          >
                            <FeatureIcon
                              className="w-4 h-4"
                              style={{ color: module.color }}
                            />
                          </div>
                          <span>{feature}</span>
                        </div>
                      );
                    })}
                  </div>

                  <button
                    className="w-full py-3 rounded-xl font-medium flex items-center justify-center gap-2 group-hover:gap-3 transition-all duration-300 border-2"
                    style={{
                      borderColor: module.color,
                      color: module.color
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = module.color;
                      e.currentTarget.style.color = 'white';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = 'transparent';
                      e.currentTarget.style.color = module.color;
                    }}
                  >
                    Explorar
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Modules;
