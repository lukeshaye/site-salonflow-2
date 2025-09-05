export interface Professional {
  id: number;
  name: string;
  specialty: string;
  experience: string;
  image: string;
  serviceIds: number[]; // IDs dos serviços que este profissional realiza
}

export const professionals: Professional[] = [
  {
    id: 1,
    name: 'Ana Silva',
    specialty: 'Cabeleireira Senior',
    experience: '8 anos de experiência',
    image: 'https://images.unsplash.com/photo-1494790108755-2616b612b5e5?w=400&h=400&fit=crop&crop=face',
    serviceIds: [1, 2, 3, 4, 7, 8]
  },
  {
    id: 2,
    name: 'Maria Santos',
    specialty: 'Colorista Especialista',
    experience: '6 anos de experiência',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop&crop=face',
    serviceIds: [1, 3, 4, 7, 8]
  },
  {
    id: 3,
    name: 'João Pereira',
    specialty: 'Barbeiro Profissional',
    experience: '10 anos de experiência',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face',
    serviceIds: [2]
  },
  {
    id: 4,
    name: 'Sofia Costa',
    specialty: 'Nail Designer',
    experience: '5 anos de experiência',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop&crop=face',
    serviceIds: [5, 6]
  }
];
