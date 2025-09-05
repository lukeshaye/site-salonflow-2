export interface TimeSlot {
  time: string;
  available: boolean;
  professionalId?: number;
}

export interface DayAvailability {
  date: string;
  dayName: string;
  timeSlots: TimeSlot[];
}

// Função para gerar os próximos 7 dias com horários disponíveis simulados
export const generateMockAvailability = (): DayAvailability[] => {
  const days = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];
  const timeSlots = [
    '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
    '14:00', '14:30', '15:00', '15:30', '16:00', '16:30', '17:00', '17:30', '18:00'
  ];
  
  const availability: DayAvailability[] = [];
  
  for (let i = 0; i < 7; i++) {
    const date = new Date();
    date.setDate(date.getDate() + i);
    
    const dayAvailability: DayAvailability = {
      date: date.toISOString().split('T')[0],
      dayName: days[date.getDay()],
      timeSlots: timeSlots.map(time => ({
        time,
        available: Math.random() > 0.3 // 70% dos horários disponíveis aleatoriamente
      }))
    };
    
    // Domingo fechado
    if (date.getDay() === 0) {
      dayAvailability.timeSlots = dayAvailability.timeSlots.map(slot => ({
        ...slot,
        available: false
      }));
    }
    
    availability.push(dayAvailability);
  }
  
  return availability;
};

// TODO: Lógica para buscar horários reais da API
// Esta função será substituída por uma chamada à API do SalonFlow
// que verificará a disponibilidade real cruzando:
// - Horários de funcionamento do salão
// - Agendamentos já existentes
// - Disponibilidade dos profissionais
export const getAvailability = (_serviceId: number, _professionalId?: number): Promise<DayAvailability[]> => {
  return new Promise((resolve) => {
    // Simula delay da API
    setTimeout(() => {
      resolve(generateMockAvailability());
    }, 500);
  });
};
