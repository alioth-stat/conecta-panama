import { motion } from 'framer-motion';
import { Users } from 'lucide-react';
import { TEAM_MEMBERS, PROJECT_INFO } from '../constants';

const Team = () => {
  return (
    <section id="team" className="py-20 px-6 sm:px-12 bg-white">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-sm text-gray-500 uppercase tracking-wide mb-4">
            NUESTRO EQUIPO
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Equipo {PROJECT_INFO.team}
          </h2>
          <div className="w-24 h-1 bg-primary mx-auto mb-6" />
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Estudiantes del {PROJECT_INFO.institution} trabajando juntos para construir el futuro digital de Panamá
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {TEAM_MEMBERS.slice(0, 4).map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 * index }}
              className="group bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 border-2 border-gray-200 hover:border-primary hover:shadow-xl transition-all duration-300 cursor-pointer"
            >
              <div className="flex items-center justify-center mb-6">
                <div className="w-20 h-20 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center text-white text-2xl font-bold group-hover:scale-110 transition-transform shadow-lg">
                  {member.name.split(' ').map(n => n[0]).join('')}
                </div>
              </div>
              <h3 className="text-xl font-bold text-gray-900 text-center mb-2">
                {member.name}
              </h3>
              <p className="text-primary text-center font-semibold text-sm mb-3">
                {member.role}
              </p>
              <p className="text-gray-600 text-center text-sm leading-relaxed">
                {member.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Tutora destacada */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-primary/5 to-accent/5 rounded-3xl p-8 sm:p-12"
        >
          <div className="flex flex-col sm:flex-row items-center gap-8">
            <div className="flex-shrink-0">
              <div className="w-24 h-24 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center text-white text-3xl font-bold shadow-2xl">
                YM
              </div>
            </div>
            <div className="flex-1 text-center sm:text-left">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                {TEAM_MEMBERS[4].name}
              </h3>
              <p className="text-primary font-semibold mb-3">
                {TEAM_MEMBERS[4].role}
              </p>
              <p className="text-gray-700 leading-relaxed">
                {TEAM_MEMBERS[4].description}. Guía y apoyo fundamental en el desarrollo de este proyecto innovador.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Info institucional */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <div className="inline-flex items-center gap-3 bg-white rounded-full px-6 py-3 shadow-md">
            <Users className="w-5 h-5 text-primary" />
            <span className="text-gray-700 font-medium">
              {PROJECT_INFO.institution}
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Team;
