import { Award, GraduationCap, Users, TrendingUp } from 'lucide-react';

const highlights = [
  {
    icon: Award,
    title: 'Certificações',
    description: 'Especialização em Medicina do Trabalho e Perícias Médicas',
  },
  {
    icon: GraduationCap,
    title: 'Formação',
    description: 'Formação médica com constante atualização profissional',
  },
  {
    icon: Users,
    title: 'Atendimento',
    description: 'Atendimento humanizado e profissional aos periciandos',
  },
  {
    icon: TrendingUp,
    title: 'Resultados',
    description: 'Laudos precisos e respeitados no meio jurídico e médico',
  },
];

export function Experience() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-black text-white mb-6">
            Experiência
          </span>
          
          <h2 className="text-4xl md:text-5xl mb-6 text-black">
            Qualificação Profissional
          </h2>
          
          <p className="text-gray-600 max-w-2xl mx-auto">
            Uma década de dedicação à medicina pericial com reconhecimento profissional
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {highlights.map((highlight, index) => (
            <div 
              key={index} 
              className="text-center p-6 border-2 border-black hover:bg-black hover:text-white transition-all group"
            >
              <highlight.icon className="w-12 h-12 mx-auto mb-4 text-black group-hover:text-white transition-colors" />
              
              <h3 className="text-xl mb-3">
                {highlight.title}
              </h3>
              
              <p className="text-gray-600 group-hover:text-gray-300 transition-colors">
                {highlight.description}
              </p>
            </div>
          ))}
        </div>
        
        <div className="bg-black text-white p-12 md:p-16">
          <div className="max-w-4xl mx-auto">
            <h3 className="text-3xl md:text-4xl mb-6">
              "A perícia médica exige não apenas conhecimento técnico, mas também ética, 
              imparcialidade e compromisso com a verdade."
            </h3>
            
            <p className="text-gray-400">
              — Dra. Camila Campos
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
