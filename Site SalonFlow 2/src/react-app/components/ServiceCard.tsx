import { Clock, Euro } from 'lucide-react';
import { Service } from '../data/services';

interface ServiceCardProps {
  service: Service;
  onSelect: (service: Service) => void;
}

export default function ServiceCard({ service, onSelect }: ServiceCardProps) {
  const formatPrice = (priceInCents: number) => {
    return (priceInCents / 100).toFixed(2);
  };

  const formatDuration = (minutes: number) => {
    if (minutes >= 60) {
      const hours = Math.floor(minutes / 60);
      const remainingMinutes = minutes % 60;
      return remainingMinutes > 0 ? `${hours}h ${remainingMinutes}min` : `${hours}h`;
    }
    return `${minutes}min`;
  };

  return (
    <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 p-6 border border-gray-100">
      <div className="mb-4">
        <h3 className="text-xl font-semibold text-gray-900 mb-2">{service.name}</h3>
        <p className="text-gray-600 text-sm leading-relaxed">{service.description}</p>
      </div>
      
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center text-gray-500">
          <Clock className="w-4 h-4 mr-1" />
          <span className="text-sm">{formatDuration(service.duration)}</span>
        </div>
        <div className="flex items-center text-pink-600 font-semibold">
          <Euro className="w-4 h-4 mr-1" />
          <span>{formatPrice(service.price)}</span>
        </div>
      </div>
      
      <button
        onClick={() => onSelect(service)}
        className="w-full gradient-bg text-white py-3 px-4 rounded-lg hover:shadow-lg transition-all duration-300 transform hover:scale-[1.02] font-medium"
      >
        Selecionar
      </button>
    </div>
  );
}
