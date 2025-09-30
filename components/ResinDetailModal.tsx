import React from 'react';
import { Resin, Printer } from '../types';

interface ResinDetailModalProps {
  resin: Resin | null;
  printers: Printer[];
  onClose: () => void;
}

const DetailItem: React.FC<{ label: string; children: React.ReactNode }> = ({ label, children }) => (
  <div>
    <h4 className="font-semibold text-brand-primary mb-2 text-sm uppercase tracking-wider">{label}</h4>
    {children}
  </div>
);

const ResinDetailModal: React.FC<ResinDetailModalProps> = ({ resin, printers, onClose }) => {
  if (!resin) return null;

  const compatiblePrinters = printers.filter(p => p.compatibleResinIds.includes(resin.id));

  return (
    <div className="fixed inset-0 bg-brand-dark bg-opacity-75 flex items-center justify-center z-50 p-4 transition-opacity duration-300" onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="resin-detail-title">
      <div className="bg-brand-secondary rounded-lg shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col md:flex-row overflow-hidden" onClick={(e) => e.stopPropagation()}>
        
        <div className="md:w-1/2 bg-[#f7f7f7] flex items-center justify-center p-4">
           <img src={resin.imageUrl} alt={resin.name} className="max-w-full max-h-[80vh] object-contain" />
        </div>

        <div className="md:w-1/2 p-6 md:p-8 overflow-y-auto">
            <div className="flex justify-between items-start mb-4">
                <h2 id="resin-detail-title" className="text-3xl font-bold text-brand-light">{resin.name}</h2>
                <button onClick={onClose} className="text-gray-400 hover:text-white" aria-label="Cerrar modal">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>
            </div>

            <div className="space-y-6">
                <p className="text-gray-300" dangerouslySetInnerHTML={{ __html: resin.description }}></p>
                
                <DetailItem label="Colores Disponibles">
                    <div className="flex flex-wrap gap-2">
                        {[...resin.colors].sort((a, b) => a.name.localeCompare(b.name)).map(color => (
                            <div key={color.name} className="flex items-center gap-2 bg-brand-dark p-2 rounded-md">
                                <div className="w-5 h-5 rounded-full border border-gray-500" style={{ backgroundColor: color.hex }}></div>
                                <span className="text-sm text-brand-light">{color.name}</span>
                            </div>
                        ))}
                    </div>
                </DetailItem>

                {compatiblePrinters.length > 0 && (
                    <DetailItem label="Impresoras Compatibles">
                        <div className="flex flex-wrap gap-2">
                        {compatiblePrinters.map(p => (
                            <span key={p.id} className="bg-gray-700 text-brand-light text-xs font-medium px-2.5 py-1 rounded-full">{p.name}</span>
                        ))}
                        </div>
                    </DetailItem>
                )}

                {resin.compatibleWashDevices.length > 0 && (
                     <DetailItem label="Dispositivos de Lavado">
                        <div className="flex flex-wrap gap-2">
                        {resin.compatibleWashDevices.map(d => (
                            <span key={d} className="bg-gray-700 text-brand-light text-xs font-medium px-2.5 py-1 rounded-full">{d}</span>
                        ))}
                        </div>
                    </DetailItem>
                )}
                 {resin.compatibleCureDevices.length > 0 && (
                     <DetailItem label="Dispositivos de Polimerizado">
                        <div className="flex flex-wrap gap-2">
                        {resin.compatibleCureDevices.map(d => (
                            <span key={d} className="bg-gray-700 text-brand-light text-xs font-medium px-2.5 py-1 rounded-full">{d}</span>
                        ))}
                        </div>
                    </DetailItem>
                )}
                {resin.compatibleTankTypes.length > 0 && (
                     <DetailItem label="Tipos de Tanque">
                        <div className="flex flex-wrap gap-2">
                        {resin.compatibleTankTypes.map(t => (
                            <span key={t} className="bg-gray-700 text-brand-light text-xs font-medium px-2.5 py-1 rounded-full">{t}</span>
                        ))}
                        </div>
                    </DetailItem>
                )}
                {resin.moreInfo && (
                  <DetailItem label="Más información">
                    <a 
                      href={resin.moreInfo} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="text-blue-400 hover:text-blue-300 hover:underline inline-flex items-center gap-1"
                    >
                      {resin.moreInfo.endsWith('.pdf') ? 'Ver Instrucciones de Uso (PDF)' : 'Ver página del producto'}
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </a>
                  </DetailItem>
                )}
            </div>
        </div>
      </div>
    </div>
  );
};

export default ResinDetailModal;