import { motion } from 'framer-motion';
import { Users, BookOpen, Leaf, Target } from 'lucide-react';
import { VISION, ABOUT_SECTIONS } from '../constants';

const About = () => {
  const iconMap: Record<string, any> = {
    Users,
    BookOpen,
    Leaf
  };

  return (
    <section id="about" className="py-20 px-6 sm:px-12 bg-white">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-sm text-gray-500 uppercase tracking-wide mb-4">
            SOBRE EL PROYECTO
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Construyendo una Plataforma
          </h2>
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-8">
            Nacional de Desarrollo
          </h2>
          <div className="w-24 h-1 bg-primary mx-auto" />
        </motion.div>

        {/* Visión */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mb-16 bg-gradient-to-r from-primary/5 to-accent/5 rounded-2xl p-8"
        >
          <div className="flex items-start gap-4 mb-4">
            <Target className="w-8 h-8 text-primary flex-shrink-0 mt-1" />
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                {VISION.title}
              </h3>
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                {VISION.description}
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {VISION.goals.map((goal, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * index }}
                className="flex items-start gap-3 bg-white rounded-lg p-4"
              >
                <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                </div>
                <p className="text-gray-700">{goal}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Pilares fundamentales */}
        <div className="grid md:grid-cols-3 gap-8">
          {ABOUT_SECTIONS.map((section, index) => {
            const Icon = iconMap[section.icon];
            return (
              <motion.div
                key={section.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 * index }}
                className="group bg-white border-2 border-gray-200 rounded-2xl p-6 hover:border-primary hover:shadow-xl transition-all duration-300 cursor-pointer"
              >
                <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                  <Icon className="w-7 h-7 text-primary group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {section.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {section.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default About;
