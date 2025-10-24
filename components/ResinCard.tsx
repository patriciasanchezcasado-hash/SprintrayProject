import React from 'react';
import { Resin } from '../types';

interface ResinCardProps {
  resin: Resin;
  onCardClick: (resin: Resin) => void;
}

const ResinCard: React.FC<ResinCardProps> = ({ resin, onCardClick }) => {
  const handleClick = () => {
    onCardClick(resin);
  };

  return (
    <div 
      className="bg-brand-secondary rounded-lg shadow-lg overflow-hidden transform hover:-translate-y-1 transition-transform duration-300 flex flex-col cursor-pointer"
      onClick={handleClick}
      role="button"
      tabIndex={0}
      onKeyPress={(e) => { if (e.key === 'Enter' || e.key === ' ') handleClick(); }}
      aria-label={`Ver detalles de ${resin.name}`}
    >
      <div className="bg-[#f7f7f7]">
        <img src={resin.imageUrl} alt={resin.name} className="w-full h-48 object-contain" />
      </div>
      <div className="p-4 flex flex-col flex-grow">
        <h3 className="text-xl font-bold text-brand-light mb-2">{resin.name}</h3>
      </div>
    </div>
  );
};

export default ResinCard;
