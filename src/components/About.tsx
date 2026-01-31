import doctorImage from 'figma:asset/fcbbceadf3aaaad86c70c3bbf096d0ba080213fe.png';

export function About() {
  return (
    <section id="sobre" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <img
              src={doctorImage}
              alt="Dra. Camila Campos"
              className="w-full h-[650px] object-cover"
            />
          </div>
          
          <div>
            <span className="inline-block px-4 py-2 bg-black text-white mb-6">
              Sobre Mim
            </span>
            
            <h2 className="text-4xl md:text-5xl mb-6 text-black">
              Experiência e Dedicação ao seu Serviço
            </h2>
            
            <p className="text-gray-600 mb-6">
              Com mais de 10 anos de experiência em perícias médicas, dedico-me a oferecer 
              avaliações médicas precisas e imparciais. Minha atuação abrange perícias judiciais, 
              trabalhistas e de seguros, sempre com compromisso ético e profissionalismo.
            </p>
            
            <p className="text-gray-600 mb-8">
              Atuo em Campo Grande e região, oferecendo serviços especializados com base em 
              conhecimento técnico-científico atualizado e ampla experiência prática na área.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}