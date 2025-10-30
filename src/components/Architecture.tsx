import { motion } from 'framer-motion';
import { Code, Database, Smartphone, Cpu } from 'lucide-react';
import { TECH_STACK, SDG_GOALS } from '../constants';

const Architecture = () => {
  const categoryIcons: Record<string, any> = {
    Frontend: Code,
    Backend: Database,
    Architecture: Smartphone,
    AI: Cpu,
    default: Code
  };

  return (
    <section id="tech" className="py-20 px-6 sm:px-12 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-sm text-gray-500 uppercase tracking-wide mb-4">
            ARQUITECTURA Y TECNOLOGÍA
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Stack Tecnológico Moderno
          </h2>
          <div className="w-24 h-1 bg-primary mx-auto mb-6" />
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Construido con las mejores tecnologías para garantizar rendimiento, escalabilidad y experiencia de usuario excepcional
          </p>
        </motion.div>

        {/* Tech Stack Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 mb-16">
          {TECH_STACK.map((tech, index) => {
            const Icon = categoryIcons[tech.category] || categoryIcons.default;
            return (
              <motion.div
                key={tech.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.05 * index }}
                className="group bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer hover:-translate-y-1"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-3 group-hover:bg-primary group-hover:scale-110 transition-all">
                  <Icon className="w-6 h-6 text-primary group-hover:text-white transition-colors" />
                </div>
                <h4 className="font-bold text-gray-900 mb-1">{tech.name}</h4>
                <p className="text-xs text-gray-500">{tech.category}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Características PWA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-3xl p-8 sm:p-12 mb-16"
        >
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-3xl font-bold text-gray-900 mb-4">
                PWA Offline-First
              </h3>
              <p className="text-gray-700 leading-relaxed mb-6">
                Conecta Panamá funciona como una Progressive Web App (PWA) con capacidades offline, permitiendo a los usuarios acceder a contenido educativo y funcionalidades básicas incluso sin conexión a internet.
              </p>
              <div className="space-y-3">
                {[
                  'Instalable como app nativa',
                  'Funciona sin conexión',
                  'Actualizaciones automáticas',
                  'Notificaciones push',
                  'Bajo consumo de datos'
                ].map((feature, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center">
                      <div className="w-2 h-2 rounded-full bg-primary" />
                    </div>
                    <span className="text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex justify-center">
              <motion.div
                animate={{
                  y: [0, -10, 0],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="relative"
              >
                <div className="w-48 h-48 bg-white rounded-3xl shadow-2xl flex items-center justify-center">
                  <Smartphone className="w-24 h-24 text-primary" />
                </div>
                <div className="absolute -top-4 -right-4 w-16 h-16 bg-accent rounded-2xl shadow-xl flex items-center justify-center">
                  <Cpu className="w-8 h-8 text-white" />
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* ODS - Objetivos de Desarrollo Sostenible */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">
              Alineado con los ODS
            </h3>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Conecta Panamá contribuye directamente a los Objetivos de Desarrollo Sostenible de las Naciones Unidas
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SDG_GOALS.map((goal, index) => (
              <motion.div
                key={goal.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * index }}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow group cursor-pointer"
              >
                <div
                  className="w-16 h-16 rounded-xl flex items-center justify-center mb-4 text-white text-2xl font-bold group-hover:scale-110 transition-transform"
                  style={{ backgroundColor: goal.color }}
                >
                  {goal.number}
                </div>
                <h4 className="font-bold text-gray-900 text-sm leading-tight">
                  ODS {goal.number}
                </h4>
                <p className="text-xs text-gray-600 mt-2">{goal.name}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Architecture;
