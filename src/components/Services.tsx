import { FileText, Briefcase, Shield, ClipboardCheck } from 'lucide-react';

const services = [
  {
    icon: FileText,
    title: 'Perícias Judiciais',
    description: 'Avaliação técnica para processos judiciais com laudos detalhados e fundamentados.',
  },
  {
    icon: Briefcase,
    title: 'Perícias Trabalhistas',
    description: 'Análise de capacidade laboral, nexo causal e doenças ocupacionais.',
  },
  {
    icon: Shield,
    title: 'Perícias de Seguros',
    description: 'Avaliação para seguradoras com imparcialidade e rigor técnico.',
  },
  {
    icon: ClipboardCheck,
    title: 'Assistência Técnica',
    description: 'Acompanhamento e análise crítica de perícias realizadas por outros profissionais.',
  },
];

export function Services() {
  return (
    <section className="py-20 bg-black text-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-white text-black mb-6">
            Serviços
          </span>
          
          <h2 className="text-4xl md:text-5xl mb-6">
            Áreas de Atuação
          </h2>
          
          <p className="text-gray-400 max-w-2xl mx-auto">
            Serviços especializados em perícias médicas com excelência técnica e compromisso ético
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="border border-gray-800 p-8 hover:border-white transition-colors group"
            >
              <service.icon className="w-12 h-12 mb-6 text-white" />
              
              <h3 className="text-xl mb-4">
                {service.title}
              </h3>
              
              <p className="text-gray-400 group-hover:text-gray-300 transition-colors">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
