import React from 'react';
import { Printer, Filters, ResinType, Resin } from '../types';

interface FilterPanelProps {
  printers: Printer[];
  selectedPrinterId: string;
  onPrinterChange: (id: string) => void;
  filters: Filters;
  onFilterChange: <K extends keyof Filters>(filterName: K, value: Filters[K]) => void;
  onResetFilters: () => void;
  compatibleResins: Resin[];
}

const FilterPanel: React.FC<FilterPanelProps> = ({
  printers,
  selectedPrinterId,
  onPrinterChange,
  filters,
  onFilterChange,
  onResetFilters,
  compatibleResins
}) => {
  // Fix: Explicitly type sort parameters to resolve 'unknown' type error.
  const availableColors = [...new Set(compatibleResins.flatMap(r => r.colors.map(c => c.name)))].sort((a: string, b: string) => a.localeCompare(b));
  // Fix: Explicitly type sort parameters to resolve 'unknown' type error.
  const availableResinTypes = [...new Set(compatibleResins.map(r => r.type))].sort((a: string, b: string) => a.localeCompare(b));
  
  return (
    <div className="bg-brand-secondary p-6 rounded-lg shadow-xl sticky top-24">
      <div className="space-y-6">
        <div>
          <label htmlFor="name-search" className="block text-sm font-medium text-brand-primary mb-2">
            Buscar por Nombre
          </label>
          <input
            type="text"
            id="name-search"
            placeholder="Ej: Ceramic Crown"
            value={filters.name}
            onChange={(e) => onFilterChange('name', e.target.value)}
            className="w-full bg-brand-dark border border-gray-600 text-brand-light rounded-md p-2 focus:ring-brand-primary focus:border-brand-primary"
          />
        </div>

        <div>
          <label htmlFor="color-select" className="block text-sm font-medium text-brand-primary mb-2">
            Color
          </label>
          <select
            id="color-select"
            value={filters.color}
            onChange={(e) => onFilterChange('color', e.target.value)}
            className="w-full bg-brand-dark border border-gray-600 text-brand-light rounded-md p-2 focus:ring-brand-primary focus:border-brand-primary"
          >
            <option value="all">Todos los colores</option>
            {availableColors.map((color) => (
              <option key={color} value={color}>
                {color}
              </option>
            ))}
          </select>
        </div>
        
        <div>
          <label htmlFor="printer-select" className="block text-sm font-medium text-brand-primary mb-2">
            Impresora
          </label>
          <select
            id="printer-select"
            value={selectedPrinterId}
            onChange={(e) => onPrinterChange(e.target.value)}
            className="w-full bg-brand-dark border border-gray-600 text-brand-light rounded-md p-2 focus:ring-brand-primary focus:border-brand-primary"
          >
            <option value="all">Todos los dispositivos</option>
            {printers.map((printer) => (
              <option key={printer.id} value={printer.id}>
                {printer.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="resin-type-select" className="block text-sm font-medium text-brand-primary mb-2">
            Tipo de Resina
          </label>
          <select
            id="resin-type-select"
            value={filters.resinType}
            onChange={(e) => onFilterChange('resinType', e.target.value as ResinType | 'all')}
            className="w-full bg-brand-dark border border-gray-600 text-brand-light rounded-md p-2 focus:ring-brand-primary focus:border-brand-primary"
          >
            <option value="all">Todos los tipos</option>
            {availableResinTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>
        
        <button
          onClick={onResetFilters}
          className="w-full bg-red-600 hover:bg-red-500 text-white font-bold py-2 px-4 rounded-md transition-colors duration-300"
        >
          Limpiar Filtros
        </button>

      </div>
    </div>
  );
};

export default FilterPanel;