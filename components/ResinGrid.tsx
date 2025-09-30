import React from 'react';
import { Resin, Printer } from '../types';
import ResinCard from './ResinCard';

interface ResinGridProps {
  resins: Resin[];
  printers: Printer[];
  onResinClick: (resin: Resin) => void;
}

const ResinGrid: React.FC<ResinGridProps> = ({ resins, printers, onResinClick }) => {
  if (resins.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-96 bg-brand-secondary rounded-lg p-8 text-center">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-brand-primary mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <h2 className="text-2xl font-bold text-brand-light mb-2">No se encontraron resinas</h2>
        <p className="text-gray-400">Prueba a cambiar o limpiar los filtros para ver más resultados.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6">
      {resins.map((resin) => (
        <ResinCard key={resin.id} resin={resin} printers={printers} onCardClick={onResinClick} />
      ))}
    </div>
  );
};

export default ResinGrid;