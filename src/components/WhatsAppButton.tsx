import { MessageCircle } from 'lucide-react';

export function WhatsAppButton() {
  const phoneNumber = '556798285840'; // Formato: código país + DDD + número
  const message = 'Olá! Gostaria de agendar uma perícia médica.';
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 bg-[#25D366] text-white p-4 rounded-full shadow-lg hover:bg-[#20bd5a] transition-all hover:scale-110 z-50 flex items-center justify-center group"
      aria-label="Contato via WhatsApp"
    >
      <MessageCircle className="w-8 h-8" />
      
      <span className="absolute right-16 bg-black text-white px-4 py-2 rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
        Fale comigo no WhatsApp
      </span>
    </a>
  );
}