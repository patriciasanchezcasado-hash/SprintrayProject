import React from 'react';
import { Resin, Printer, ResinType } from '../types';

interface ResinCardProps {
  resin: Resin;
  printers: Printer[];
  onCardClick: (resin: Resin) => void;
}

const ResinCard: React.FC<ResinCardProps> = ({ resin, printers, onCardClick }) => {
  const compatiblePrinters = printers.filter(p => p.compatibleResinIds.includes(resin.id));
  const showDetailsInModal = resin.type === ResinType.CeramicCrown || resin.type === ResinType.Crown || resin.type === ResinType.OnxTough2 || resin.type === ResinType.TemporaryCrownAndTeeth;

  const handleClick = () => {
    if (showDetailsInModal) {
      onCardClick(resin);
    }
  };

  return (
    <div 
      className={`bg-brand-secondary rounded-lg shadow-lg overflow-hidden transform hover:-translate-y-1 transition-transform duration-300 flex flex-col ${showDetailsInModal ? 'cursor-pointer' : ''}`}
      onClick={handleClick}
      role={showDetailsInModal ? 'button' : undefined}
      tabIndex={showDetailsInModal ? 0 : -1}
      onKeyPress={(e) => { if (e.key === 'Enter' || e.key === ' ') handleClick(); }}
      aria-label={showDetailsInModal ? `Ver detalles de ${resin.name}`: undefined}
    >
      <div className="bg-[#f7f7f7]">
        <img src={resin.imageUrl} alt={resin.name} className="w-full h-48 object-contain" />
      </div>
      <div className="p-4 flex flex-col flex-grow">
        <h3 className="text-xl font-bold text-brand-light mb-2">{resin.name}</h3>
        
        {!showDetailsInModal && (
          <>
            <p className="text-gray-400 text-sm mb-4 flex-grow">{resin.description}</p>
            
            <div className="space-y-3 mt-auto">
                {resin.availableThickness.length > 0 && (
                  <div className="flex items-center">
                      <span className="font-semibold text-brand-primary w-28">Grosor Capa:</span>
                      <div className="flex flex-wrap gap-1">
                      {resin.availableThickness.map(t => (
                          <span key={t} className="bg-gray-700 text-brand-light text-xs font-medium px-2.5 py-0.5 rounded-full">{t}μm</span>
                      ))}
                      </div>
                  </div>
                )}
                {compatiblePrinters.length > 0 && (
                  <div className="flex items-center">
                      <span className="font-semibold text-brand-primary w-28">Impresoras:</span>
                      <div className="flex flex-wrap gap-1">
                      {compatiblePrinters.map(p => (
                          <span key={p.id} className="bg-gray-700 text-brand-light text-xs font-medium px-2.5 py-0.5 rounded-full">{p.name}</span>
                      ))}
                      </div>
                  </div>
                )}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default ResinCard;