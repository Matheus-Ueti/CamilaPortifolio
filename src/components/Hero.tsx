import { ArrowRight, Phone, Mail } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function Hero() {
  return (
    <section className="relative bg-black text-white min-h-screen flex items-center">
      <div className="absolute inset-0 opacity-20">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1632054226752-b1b40867f7a5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmZW1hbGUlMjBkb2N0b3IlMjBwcm9mZXNzaW9uYWx8ZW58MXx8fHwxNzY2Nzg1Njk4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Médica profissional"
          className="w-full h-full object-cover"
        />
      </div>
      
      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="max-w-3xl">
          <div className="mb-6">
            <span className="inline-block px-4 py-2 bg-white text-black">
              Médica Perita
            </span>
          </div>
          
          <h1 className="text-5xl md:text-7xl mb-6">
            Dra. Camila Campos
          </h1>
          
          <p className="text-xl md:text-2xl mb-8 text-gray-300">
            Especialista em Perícias Médicas em Campo Grande
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <a 
              href="#contato" 
              className="inline-flex items-center justify-center gap-2 bg-white text-black px-8 py-4 hover:bg-gray-200 transition-colors"
            >
              Agendar Consulta
              <ArrowRight className="w-5 h-5" />
            </a>
            
            <a 
              href="#sobre" 
              className="inline-flex items-center justify-center gap-2 border-2 border-white text-white px-8 py-4 hover:bg-white hover:text-black transition-colors"
            >
              Saiba Mais
            </a>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-6">
            <a href="tel:+556798285840" className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors">
              <Phone className="w-5 h-5" />
              <span>(67) 9828-5840</span>
            </a>
            
            <a href="mailto:contato@camilacampos.com.br" className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors">
              <Mail className="w-5 h-5" />
              <span>contato@camilacampos.com.br</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}