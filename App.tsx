import React, { useState, useMemo, useCallback, useEffect } from 'react';
import { Resin, Printer, Filters, NotificationType } from './types';
import { PRINTERS as defaultPrinters, RESINS as defaultResins } from './constants';
import FilterPanel from './components/FilterPanel';
import ResinGrid from './components/ResinGrid';
import ConfigModal from './components/ConfigModal';
import NotificationContainer from './components/NotificationContainer';
import ConfirmationModal from './components/ConfirmationModal';
import { useNotification } from './contexts/NotificationContext';
import ResinDetailModal from './components/ResinDetailModal';

const App: React.FC = () => {
  const [isConfigOpen, setIsConfigOpen] = useState(false);
  const { addNotification } = useNotification();
  const [resinToDelete, setResinToDelete] = useState<number | null>(null);
  const [selectedResinForDetail, setSelectedResinForDetail] = useState<Resin | null>(null);

  const [resins, setResins] = useState<Resin[]>(() => {
    let initialResins: Resin[];
    try {
      const savedResins = localStorage.getItem('sprintray-resins');
      initialResins = savedResins ? JSON.parse(savedResins) : defaultResins;
    } catch (error) {
      console.error("Failed to parse resins from localStorage", error);
      initialResins = defaultResins;
    }
    return initialResins.sort((a, b) => a.name.localeCompare(b.name));
  });

  const [printers, setPrinters] = useState<Printer[]>(() => {
    try {
      const savedPrinters = localStorage.getItem('sprintray-printers');
      return savedPrinters ? JSON.parse(savedPrinters) : defaultPrinters;
    } catch (error) {
      console.error("Failed to parse printers from localStorage", error);
      return defaultPrinters;
    }
  });

  useEffect(() => {
    localStorage.setItem('sprintray-resins', JSON.stringify(resins));
  }, [resins]);

  useEffect(() => {
    localStorage.setItem('sprintray-printers', JSON.stringify(printers));
  }, [printers]);

  const [selectedPrinterId, setSelectedPrinterId] = useState<string>('all');
  const [filters, setFilters] = useState<Filters>({
    name: '',
    resinType: 'all',
    color: 'all',
  });

  const availableResins = useMemo(() => {
    if (selectedPrinterId === 'all') {
      return resins;
    }
    const selectedPrinter = printers.find(p => p.id === selectedPrinterId);
    if (!selectedPrinter) return [];
    const compatibleIds = new Set(selectedPrinter.compatibleResinIds);
    return resins.filter(resin => compatibleIds.has(resin.id));
  }, [selectedPrinterId, resins, printers]);

  const filteredResins = useMemo(() => {
    return availableResins.filter(resin => {
      const nameMatch = resin.name.toLowerCase().includes(filters.name.toLowerCase());
      const typeMatch = filters.resinType === 'all' || resin.type === filters.resinType;
      const colorMatch = filters.color === 'all' || resin.colors.some(c => c.name === filters.color);
      
      return nameMatch && typeMatch && colorMatch;
    });
  }, [availableResins, filters]);
  
  const handleAddResin = (newResin: Omit<Resin, 'id'>) => {
    setResins(prevResins => {
      const maxId = prevResins.reduce((max, r) => Math.max(max, r.id), 0);
      const resinWithId = { ...newResin, id: maxId + 1 };
      
      setPrinters(prevPrinters => 
        prevPrinters.map(p => ({
          ...p,
          compatibleResinIds: [...p.compatibleResinIds, resinWithId.id]
        }))
      );
      addNotification('Resina añadida con éxito', NotificationType.Success);
      return [...prevResins, resinWithId].sort((a, b) => a.name.localeCompare(b.name));
    });
  };

  const handleUpdateResin = (updatedResin: Resin) => {
    setResins(prevResins => 
      prevResins.map(r => r.id === updatedResin.id ? updatedResin : r)
                .sort((a, b) => a.name.localeCompare(b.name))
    );
    addNotification('Resina actualizada con éxito', NotificationType.Success);
  };

  const handleDeleteResin = (resinId: number) => {
      setResins(prevResins => prevResins.filter(r => r.id !== resinId));
      setPrinters(prevPrinters => 
        prevPrinters.map(p => ({
          ...p,
          compatibleResinIds: p.compatibleResinIds.filter(id => id !== resinId)
        }))
      );
      addNotification('Resina eliminada con éxito', NotificationType.Success);
  };
  
  const handleRequestDelete = (resinId: number) => {
    setResinToDelete(resinId);
  };

  const handleConfirmDelete = () => {
    if (resinToDelete !== null) {
      handleDeleteResin(resinToDelete);
      setResinToDelete(null);
    }
  };

  const handleShowResinDetail = (resin: Resin) => {
    setSelectedResinForDetail(resin);
  };

  const handleFilterChange = useCallback(<K extends keyof Filters>(filterName: K, value: Filters[K]) => {
      setFilters(prev => ({...prev, [filterName]: value}));
  }, []);

  const resetFilters = useCallback(() => {
    setFilters({
      name: '',
      resinType: 'all',
      color: 'all',
    });
  }, []);


  return (
    <>
      <NotificationContainer />
      <div className="min-h-screen bg-brand-dark text-brand-light font-sans">
        <header className="bg-[#f7f7f7] shadow-lg p-4 sticky top-0 z-20">
          <div className="container mx-auto flex justify-between items-center">
              <h1 className="text-2xl md:text-3xl font-bold text-[#454747]">
                  Sprintray Project
              </h1>
              <div className="flex items-center gap-4">
                <img src="https://www.nobelbiocare.com/themes/custom/nobel/logo.svg" alt="Nobel Biocare Logo" className="h-8" />
                <button 
                  onClick={() => setIsConfigOpen(true)}
                  className="text-[#454747] hover:text-brand-primary transition-colors duration-300 p-2 rounded-full"
                  aria-label="Abrir configuración"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                </button>
              </div>
          </div>
        </header>

        <main className="container mx-auto p-4 md:p-8">
          <div className="flex flex-col md:flex-row gap-8">
            <aside className="md:w-1/4 lg:w-1/5">
              <FilterPanel 
                printers={printers}
                selectedPrinterId={selectedPrinterId}
                onPrinterChange={setSelectedPrinterId}
                filters={filters}
                onFilterChange={handleFilterChange}
                onResetFilters={resetFilters}
                compatibleResins={availableResins}
              />
            </aside>

            <section className="md:w-3/4 lg:w-4/5">
              <ResinGrid resins={filteredResins} printers={printers} onResinClick={handleShowResinDetail} />
            </section>
          </div>
        </main>
        <footer className="text-center p-4 text-gray-500 text-sm">
          <p>Creado con React y Tailwind CSS</p>
        </footer>
      </div>
      <ConfigModal 
        isOpen={isConfigOpen}
        onClose={() => setIsConfigOpen(false)}
        resins={resins}
        onAddResin={handleAddResin}
        onUpdateResin={handleUpdateResin}
        onDeleteRequest={handleRequestDelete}
      />
       <ConfirmationModal
        isOpen={resinToDelete !== null}
        onClose={() => setResinToDelete(null)}
        onConfirm={handleConfirmDelete}
        title="Confirmar Eliminación"
        message="¿Estás seguro de que quieres eliminar esta resina? Esta acción no se puede deshacer."
      />
      <ResinDetailModal 
        resin={selectedResinForDetail}
        printers={printers}
        onClose={() => setSelectedResinForDetail(null)}
      />
    </>
  );
};

export default App;