import { useState } from 'react';
import { ChevronDown, Star, Users, Award, Calendar } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ServiceCard from '../components/ServiceCard';
import BookingWizard from '../components/BookingWizard';
import { services, Service } from '../data/services';
import { professionals } from '../data/professionals';

export default function BookingPage() {
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [showBookingWizard, setShowBookingWizard] = useState(false);

  const scrollToBooking = () => {
    const element = document.getElementById('booking');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleServiceSelect = (service: Service) => {
    setSelectedService(service);
    setShowBookingWizard(true);
  };

  const closeBookingWizard = () => {
    setShowBookingWizard(false);
    setSelectedService(null);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header onBookingClick={scrollToBooking} />

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center text-white">
        <div 
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1562322140-8baeececf3df?w=1920&h=1080&fit=crop)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
        
        <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            A sua beleza, o nosso{' '}
            <span className="gradient-text bg-white bg-clip-text text-transparent">
              compromisso
            </span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-gray-100 max-w-2xl mx-auto leading-relaxed">
            Agende o seu horário de forma fácil e rápida. Escolha o serviço, o profissional e o melhor horário para si.
          </p>
          <button
            onClick={scrollToBooking}
            className="gradient-bg text-white px-8 py-4 rounded-full text-lg font-semibold hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
          >
            Agendar Agora
          </button>
        </div>

        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-6 h-6 text-white" />
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Os Nossos Serviços</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Oferecemos uma gama completa de serviços de beleza com profissionais especializados 
              e produtos de alta qualidade para realçar a sua beleza natural.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {services.map((service) => (
              <ServiceCard
                key={service.id}
                service={service}
                onSelect={handleServiceSelect}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Booking Section */}
      <section id="booking" className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Pronto para se transformar?</h2>
          <p className="text-xl text-gray-600 mb-8">
            Escolha um dos nossos serviços acima e comece o seu agendamento online agora mesmo.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="text-center">
              <div className="w-16 h-16 gradient-bg rounded-full flex items-center justify-center mx-auto mb-4">
                <Calendar className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Agendamento Rápido</h3>
              <p className="text-gray-600">Marque o seu horário em poucos cliques</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 gradient-bg rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Profissionais Especializados</h3>
              <p className="text-gray-600">Equipa experiente e qualificada</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 gradient-bg rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Qualidade Garantida</h3>
              <p className="text-gray-600">Produtos premium e resultados excepcionais</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Sobre Nós</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              No SalonFlow, acreditamos que cada pessoa tem a sua própria beleza única. 
              A nossa missão é realçar essa beleza através de serviços personalizados e de excelência.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">A Nossa História</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Fundado em 2018, o SalonFlow nasceu da paixão pela beleza e pelo cuidado personalizado. 
                Desde então, temos ajudado milhares de clientes a descobrir e realçar a sua beleza natural.
              </p>
              <p className="text-gray-600 leading-relaxed">
                A nossa equipa é composta por profissionais altamente qualificados e em constante formação, 
                garantindo que está sempre a par das últimas tendências e técnicas do setor.
              </p>
            </div>
            <div>
              <img
                src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?w=600&h=400&fit=crop"
                alt="Interior do salão"
                className="rounded-xl shadow-lg"
              />
            </div>
          </div>

          <div className="mb-16">
            <h3 className="text-2xl font-bold text-gray-900 text-center mb-8">A Nossa Equipa</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {professionals.map((professional) => (
                <div key={professional.id} className="text-center">
                  <img
                    src={professional.image}
                    alt={professional.name}
                    className="w-32 h-32 rounded-full object-cover mx-auto mb-4 shadow-lg"
                  />
                  <h4 className="text-lg font-semibold text-gray-900">{professional.name}</h4>
                  <p className="text-pink-600 font-medium">{professional.specialty}</p>
                  <p className="text-sm text-gray-600">{professional.experience}</p>
                  <div className="flex items-center justify-center mt-2 text-yellow-400">
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current" />
                    <span className="text-sm text-gray-600 ml-2">5.0</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />

      {/* Booking Wizard Modal */}
      {showBookingWizard && (
        <BookingWizard
          selectedService={selectedService}
          onClose={closeBookingWizard}
        />
      )}
    </div>
  );
}
