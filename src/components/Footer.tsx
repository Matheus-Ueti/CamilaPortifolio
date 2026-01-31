export function Footer() {
  return (
    <footer className="bg-black text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-2xl mb-4">Dra. Camila Campos</h3>
            <p className="text-gray-400">
              Médica Perita com 10 anos de experiência em Campo Grande - MS
            </p>
          </div>
          
          <div>
            <h4 className="mb-4">Links Rápidos</h4>
            <ul className="space-y-2">
              <li>
                <a href="#sobre" className="text-gray-400 hover:text-white transition-colors">
                  Sobre
                </a>
              </li>
              <li>
                <a href="#servicos" className="text-gray-400 hover:text-white transition-colors">
                  Serviços
                </a>
              </li>
              <li>
                <a href="#contato" className="text-gray-400 hover:text-white transition-colors">
                  Contato
                </a>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="mb-4">Contato</h4>
            <ul className="space-y-2 text-gray-400">
              <li>Campo Grande - MS</li>
              <li>(67) 9828-5840</li>
              <li>contato@camilacampos.com.br</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} Dra. Camila Campos. Todos os direitos reservados.</p>
          <p className="mt-2">CRM-MS 10235 | Médica Perita</p>
        </div>
      </div>
    </footer>
  );
}