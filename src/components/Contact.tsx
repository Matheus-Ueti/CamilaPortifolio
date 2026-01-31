import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function Contact() {
  return (
    <section id="contato" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-2 bg-black text-white mb-6">
              Contato
            </span>
            
            <h2 className="text-4xl md:text-5xl mb-6 text-black">
              Entre em Contato
            </h2>
            
            <p className="text-gray-600 mb-8">
              Agende sua perícia médica ou tire suas dúvidas. Estou à disposição para 
              oferecer um atendimento profissional e de qualidade.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="bg-white p-8 shadow-lg">
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <MapPin className="w-6 h-6 text-black flex-shrink-0 mt-1" />
                  <div>
                    <div className="mb-1 text-black">Endereço</div>
                    <p className="text-gray-600">Campo Grande - MS</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <Phone className="w-6 h-6 text-black flex-shrink-0 mt-1" />
                  <div>
                    <div className="mb-1 text-black">Telefone</div>
                    <a href="tel:+556798285840" className="text-gray-600 hover:text-black transition-colors">
                      (67) 9828-5840
                    </a>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <Mail className="w-6 h-6 text-black flex-shrink-0 mt-1" />
                  <div>
                    <div className="mb-1 text-black">E-mail</div>
                    <a href="mailto:contato@camilacampos.com.br" className="text-gray-600 hover:text-black transition-colors">
                      contato@camilacampos.com.br
                    </a>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <Clock className="w-6 h-6 text-black flex-shrink-0 mt-1" />
                  <div>
                    <div className="mb-1 text-black">Horário de Atendimento</div>
                    <p className="text-gray-600">Segunda a Sexta: 8h - 18h</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div>
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1758691463198-dc663b8a64e4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpY2FsJTIwY29uc3VsdGF0aW9uJTIwb2ZmaWNlfGVufDF8fHx8MTc2Njc4NTY5OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Consultório"
                className="w-full h-full object-cover min-h-[400px]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}