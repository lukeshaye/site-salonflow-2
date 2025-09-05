import { MapPin, Phone, Mail, Clock, Facebook, Instagram, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer id="contact" className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Informações de Contacto */}
          <div>
            <h3 className="text-xl font-semibold mb-4">Contacto</h3>
            <div className="space-y-3">
              <div className="flex items-center">
                <MapPin className="w-5 h-5 mr-3 text-pink-400" />
                <span>Rua da Beleza, 123<br />1000-001 Lisboa</span>
              </div>
              <div className="flex items-center">
                <Phone className="w-5 h-5 mr-3 text-pink-400" />
                <span>+351 21 123 4567</span>
              </div>
              <div className="flex items-center">
                <Mail className="w-5 h-5 mr-3 text-pink-400" />
                <span>info@salonflow.pt</span>
              </div>
            </div>
          </div>

          {/* Horário de Funcionamento */}
          <div>
            <h3 className="text-xl font-semibold mb-4">Horário de Funcionamento</h3>
            <div className="space-y-2">
              <div className="flex items-center">
                <Clock className="w-5 h-5 mr-3 text-pink-400" />
                <div>
                  <div>Segunda a Sexta: 9h - 18h</div>
                  <div>Sábado: 9h - 17h</div>
                  <div>Domingo: Fechado</div>
                </div>
              </div>
            </div>
          </div>

          {/* Redes Sociais */}
          <div>
            <h3 className="text-xl font-semibold mb-4">Siga-nos</h3>
            <div className="flex space-x-4">
              <a
                href="#"
                className="p-3 bg-gray-800 rounded-full hover:bg-pink-600 transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="p-3 bg-gray-800 rounded-full hover:bg-pink-600 transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="p-3 bg-gray-800 rounded-full hover:bg-pink-600 transition-colors"
              >
                <Twitter className="w-5 h-5" />
              </a>
            </div>
            <div className="mt-4">
              <h4 className="font-semibold mb-2">SalonFlow</h4>
              <p className="text-gray-400 text-sm">
                A sua beleza é o nosso compromisso. Venha descobrir uma nova versão de si.
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2024 SalonFlow. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
