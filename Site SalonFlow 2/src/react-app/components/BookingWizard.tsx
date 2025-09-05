import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ChevronLeft, ChevronRight, User, Check, Star, Loader2 } from 'lucide-react';
import { Service } from '../data/services';
import { Professional, professionals } from '../data/professionals';
import { DayAvailability, getAvailability } from '../data/availability';

interface BookingWizardProps {
  selectedService: Service | null;
  onClose: () => void;
}

// Zod schema for customer data validation
const customerDataSchema = z.object({
  name: z.string().min(2, 'O nome deve ter pelo menos 2 caracteres'),
  phone: z.string().min(9, 'O número de telefone deve ter pelo menos 9 dígitos'),
  email: z.string().email('Por favor, introduza um email válido')
});

type CustomerData = z.infer<typeof customerDataSchema>;

export default function BookingWizard({ selectedService, onClose }: BookingWizardProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedProfessional, setSelectedProfessional] = useState<Professional | null>(null);
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedTime, setSelectedTime] = useState<string>('');
  const [availability, setAvailability] = useState<DayAvailability[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isConfirmed, setIsConfirmed] = useState(false);
  const [isConfirming, setIsConfirming] = useState(false);
  const [stepTransitioning, setStepTransitioning] = useState(false);

  // React Hook Form setup
  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
    watch
  } = useForm<CustomerData>({
    resolver: zodResolver(customerDataSchema),
    mode: 'onChange'
  });

  const customerData = watch();

  const availableProfessionals = selectedService 
    ? professionals.filter(prof => prof.serviceIds.includes(selectedService.id))
    : [];

  useEffect(() => {
    if (selectedService && currentStep === 2) {
      setIsLoading(true);
      getAvailability(selectedService.id, selectedProfessional?.id).then(data => {
        setAvailability(data);
        setIsLoading(false);
      });
    }
  }, [selectedService, selectedProfessional, currentStep]);

  const nextStep = () => {
    if (currentStep < 4) {
      setStepTransitioning(true);
      setTimeout(() => {
        setCurrentStep(currentStep + 1);
        setStepTransitioning(false);
      }, 150);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setStepTransitioning(true);
      setTimeout(() => {
        setCurrentStep(currentStep - 1);
        setStepTransitioning(false);
      }, 150);
    }
  };

  const formatPrice = (priceInCents: number) => {
    return (priceInCents / 100).toFixed(2);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('pt-PT', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const confirmBooking = async () => {
    setIsConfirming(true);
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    console.log('Dados do agendamento:', {
      service: selectedService,
      professional: selectedProfessional,
      date: selectedDate,
      time: selectedTime,
      customer: customerData
    });
    
    setIsConfirming(false);
    setIsConfirmed(true);
  };

  const onSubmit = (data: CustomerData) => {
    console.log('Form validated:', data);
    nextStep();
  };

  if (!selectedService) return null;

  if (isConfirmed) {
    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 animate-fade-in">
        <div className="bg-white rounded-2xl p-8 max-w-md w-full text-center animate-scale-up">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Check className="w-8 h-8 text-green-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Agendamento Confirmado!</h2>
          <p className="text-gray-600 mb-6">
            O seu agendamento foi realizado com sucesso. Receberá uma confirmação por email em breve.
          </p>
          <button
            onClick={onClose}
            className="gradient-bg text-white py-3 px-6 rounded-lg font-medium hover:shadow-lg transition-all duration-300 transform hover:scale-105"
          >
            Fechar
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 animate-fade-in">
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto animate-scale-up">
        {/* Header */}
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-gray-900">Agendar Serviço</h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 text-2xl transition-colors duration-200 hover:scale-110 transform"
            >
              ×
            </button>
          </div>
          
          {/* Progress Steps */}
          <div className="flex items-center justify-between">
            {[1, 2, 3, 4].map((step) => (
              <div key={step} className="flex items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-all duration-300 ${
                  currentStep >= step ? 'gradient-bg text-white shadow-lg' : 'bg-gray-200 text-gray-600'
                }`}>
                  {step}
                </div>
                {step < 4 && (
                  <div className={`w-8 h-1 mx-2 transition-all duration-300 ${
                    currentStep > step ? 'bg-pink-500' : 'bg-gray-200'
                  }`} />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className={`transition-all duration-150 ${stepTransitioning ? 'opacity-0 transform scale-95' : 'opacity-100 transform scale-100'}`}>
            {/* Step 1: Service and Professional Selection */}
            {currentStep === 1 && (
              <div>
                <h3 className="text-xl font-semibold mb-4">Serviço e Profissional</h3>
                
                {/* Selected Service */}
                <div className="bg-gray-50 rounded-lg p-4 mb-6">
                  <h4 className="font-medium text-gray-900">{selectedService.name}</h4>
                  <p className="text-gray-600 text-sm">{selectedService.description}</p>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-sm text-gray-500">{selectedService.duration} min</span>
                    <span className="font-semibold text-pink-600">€{formatPrice(selectedService.price)}</span>
                  </div>
                </div>

                {/* Professional Selection */}
                <h4 className="font-medium mb-3">Escolha o profissional:</h4>
                <div className="space-y-3">
                  <button
                    onClick={() => setSelectedProfessional(null)}
                    className={`w-full p-4 rounded-lg border-2 text-left transition-all duration-300 transform hover:scale-[1.02] hover:shadow-lg focus:outline-none focus:ring-4 focus:ring-pink-500/30 ${
                      selectedProfessional === null
                        ? 'border-pink-500 bg-pink-50 shadow-lg'
                        : 'border-gray-200 hover:border-pink-300'
                    }`}
                  >
                    <div className="flex items-center">
                      <User className="w-10 h-10 text-gray-400 mr-3" />
                      <div>
                        <div className="font-medium">Qualquer Profissional</div>
                        <div className="text-sm text-gray-600">O sistema irá alocar automaticamente</div>
                      </div>
                    </div>
                  </button>

                  {availableProfessionals.map((professional) => (
                    <button
                      key={professional.id}
                      onClick={() => setSelectedProfessional(professional)}
                      className={`w-full p-4 rounded-lg border-2 text-left transition-all duration-300 transform hover:scale-[1.02] hover:shadow-lg focus:outline-none focus:ring-4 focus:ring-pink-500/30 ${
                        selectedProfessional?.id === professional.id
                          ? 'border-pink-500 bg-pink-50 shadow-lg'
                          : 'border-gray-200 hover:border-pink-300'
                      }`}
                    >
                      <div className="flex items-center">
                        <img
                          src={professional.image}
                          alt={professional.name}
                          className="w-12 h-12 rounded-full object-cover mr-3"
                        />
                        <div>
                          <div className="font-medium">{professional.name}</div>
                          <div className="text-sm text-gray-600">{professional.specialty}</div>
                          <div className="text-xs text-gray-500">{professional.experience}</div>
                        </div>
                        <div className="ml-auto flex items-center text-yellow-400">
                          <Star className="w-4 h-4 fill-current" />
                          <span className="text-sm ml-1">4.9</span>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Step 2: Date and Time Selection */}
            {currentStep === 2 && (
              <div>
                <h3 className="text-xl font-semibold mb-4">Data e Hora</h3>
                
                {isLoading ? (
                  <div className="text-center py-8">
                    <div className="animate-spin w-8 h-8 border-4 border-pink-500 border-t-transparent rounded-full mx-auto mb-4"></div>
                    <p className="text-gray-600">A carregar disponibilidade...</p>
                  </div>
                ) : (
                  <div>
                    {/* Date Selection */}
                    <h4 className="font-medium mb-3">Escolha a data:</h4>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-6">
                      {availability.map((day) => (
                        <button
                          key={day.date}
                          onClick={() => {
                            setSelectedDate(day.date);
                            setSelectedTime('');
                          }}
                          disabled={!day.timeSlots.some(slot => slot.available)}
                          className={`p-3 rounded-lg border-2 text-sm transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-pink-500/30 ${
                            selectedDate === day.date
                              ? 'border-pink-500 bg-pink-50 shadow-lg'
                              : day.timeSlots.some(slot => slot.available)
                                ? 'border-gray-200 hover:border-pink-300 hover:shadow-md'
                                : 'border-gray-100 bg-gray-50 text-gray-400 cursor-not-allowed'
                          }`}
                        >
                          <div className="font-medium">{day.dayName}</div>
                          <div className="text-xs">
                            {new Date(day.date).toLocaleDateString('pt-PT', { 
                              day: 'numeric', 
                              month: 'short' 
                            })}
                          </div>
                        </button>
                      ))}
                    </div>

                    {/* Time Selection */}
                    {selectedDate && (
                      <div>
                        <h4 className="font-medium mb-3">Escolha a hora:</h4>
                        <div className="grid grid-cols-3 md:grid-cols-4 gap-2">
                          {availability
                            .find(day => day.date === selectedDate)
                            ?.timeSlots.map((slot) => (
                            <button
                              key={slot.time}
                              onClick={() => setSelectedTime(slot.time)}
                              disabled={!slot.available}
                              className={`p-2 rounded-lg text-sm transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-pink-500/30 ${
                                selectedTime === slot.time
                                  ? 'gradient-bg text-white shadow-lg'
                                  : slot.available
                                    ? 'border border-gray-300 hover:border-pink-300 hover:shadow-md'
                                    : 'border border-gray-200 bg-gray-100 text-gray-400 cursor-not-allowed'
                              }`}
                            >
                              {slot.time}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* Step 3: Customer Information */}
            {currentStep === 3 && (
              <div>
                <h3 className="text-xl font-semibold mb-4">Dados Pessoais</h3>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Nome Completo *
                    </label>
                    <input
                      {...register('name')}
                      type="text"
                      className={`w-full px-3 py-2 border rounded-lg transition-all duration-200 focus:ring-2 focus:ring-pink-500 focus:border-transparent ${
                        errors.name ? 'border-red-500 bg-red-50' : 'border-gray-300'
                      }`}
                      placeholder="Introduza o seu nome"
                    />
                    {errors.name && (
                      <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Telefone *
                    </label>
                    <input
                      {...register('phone')}
                      type="tel"
                      className={`w-full px-3 py-2 border rounded-lg transition-all duration-200 focus:ring-2 focus:ring-pink-500 focus:border-transparent ${
                        errors.phone ? 'border-red-500 bg-red-50' : 'border-gray-300'
                      }`}
                      placeholder="+351 xxx xxx xxx"
                    />
                    {errors.phone && (
                      <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Email *
                    </label>
                    <input
                      {...register('email')}
                      type="email"
                      className={`w-full px-3 py-2 border rounded-lg transition-all duration-200 focus:ring-2 focus:ring-pink-500 focus:border-transparent ${
                        errors.email ? 'border-red-500 bg-red-50' : 'border-gray-300'
                      }`}
                      placeholder="seu.email@exemplo.com"
                    />
                    {errors.email && (
                      <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
                    )}
                  </div>
                </form>
              </div>
            )}

            {/* Step 4: Confirmation */}
            {currentStep === 4 && (
              <div>
                <h3 className="text-xl font-semibold mb-4">Confirmação do Agendamento</h3>
                <div className="bg-gray-50 rounded-lg p-6 space-y-4">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Serviço:</span>
                    <span className="font-medium">{selectedService.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Profissional:</span>
                    <span className="font-medium">
                      {selectedProfessional?.name || 'Qualquer Profissional'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Data:</span>
                    <span className="font-medium">{formatDate(selectedDate)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Hora:</span>
                    <span className="font-medium">{selectedTime}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Duração:</span>
                    <span className="font-medium">{selectedService.duration} min</span>
                  </div>
                  <div className="flex justify-between text-lg font-semibold border-t pt-4">
                    <span>Total:</span>
                    <span className="text-pink-600">€{formatPrice(selectedService.price)}</span>
                  </div>
                  
                  <div className="border-t pt-4">
                    <h4 className="font-medium mb-2">Dados do Cliente:</h4>
                    <div className="text-sm text-gray-600 space-y-1">
                      <div>{customerData.name}</div>
                      <div>{customerData.phone}</div>
                      <div>{customerData.email}</div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-gray-200 flex justify-between">
          <button
            onClick={prevStep}
            disabled={currentStep === 1}
            className="flex items-center px-4 py-2 text-gray-600 hover:text-gray-800 disabled:text-gray-400 disabled:cursor-not-allowed transition-all duration-200 hover:scale-105"
          >
            <ChevronLeft className="w-4 h-4 mr-1" />
            Anterior
          </button>

          {currentStep < 4 ? (
            currentStep === 3 ? (
              <button
                type="submit"
                form="customer-form"
                onClick={handleSubmit(onSubmit)}
                disabled={!isValid}
                className="flex items-center gradient-bg text-white px-6 py-2 rounded-lg hover:shadow-lg transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
              >
                Próximo
                <ChevronRight className="w-4 h-4 ml-1" />
              </button>
            ) : (
              <button
                onClick={nextStep}
                disabled={
                  (currentStep === 1) ||
                  (currentStep === 2 && (!selectedDate || !selectedTime))
                }
                className="flex items-center gradient-bg text-white px-6 py-2 rounded-lg hover:shadow-lg transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
              >
                Próximo
                <ChevronRight className="w-4 h-4 ml-1" />
              </button>
            )
          ) : (
            <button
              onClick={confirmBooking}
              disabled={isConfirming}
              className="flex items-center gradient-bg text-white px-6 py-2 rounded-lg hover:shadow-lg transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
            >
              {isConfirming ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  A processar...
                </>
              ) : (
                'Confirmar Agendamento'
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
