export interface Service {
  id: number;
  name: string;
  description: string;
  price: number; // em cêntimos
  duration: number; // em minutos
}

export const services: Service[] = [
  {
    id: 1,
    name: 'Corte Feminino',
    description: 'Inclui lavagem, corte e secagem. Estilo personalizado conforme o seu rosto.',
    price: 3500,
    duration: 60
  },
  {
    id: 2,
    name: 'Corte Masculino',
    description: 'Corte moderno e estiloso. Inclui lavagem e finalizacão.',
    price: 2500,
    duration: 45
  },
  {
    id: 3,
    name: 'Coloração',
    description: 'Mudança completa de cor ou retoques. Produtos de alta qualidade.',
    price: 6500,
    duration: 120
  },
  {
    id: 4,
    name: 'Mechas',
    description: 'Mechas tradicionais ou californianas. Resultado natural e luminoso.',
    price: 5500,
    duration: 90
  },
  {
    id: 5,
    name: 'Manicure',
    description: 'Cuidado completo das unhas das mãos com esmaltagem.',
    price: 2000,
    duration: 30
  },
  {
    id: 6,
    name: 'Pedicure',
    description: 'Cuidado completo dos pés com esmaltagem e relaxamento.',
    price: 2500,
    duration: 45
  },
  {
    id: 7,
    name: 'Escova',
    description: 'Lavagem, escova e finalização. Cabelo liso e sedoso.',
    price: 2800,
    duration: 45
  },
  {
    id: 8,
    name: 'Tratamento Capilar',
    description: 'Hidratação profunda ou reconstrução capilar.',
    price: 4500,
    duration: 60
  }
];
