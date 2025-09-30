import React, { useState, useEffect, useCallback } from 'react';
import { Resin, ResinType, WashDevice, CureDevice, ResinColor, TankType } from '../types';

interface ResinFormProps {
    resin: Partial<Resin>;
    onSave: (resin: Omit<Resin, 'id'> | Resin) => void;
    onCancel: () => void;
    isAdding: boolean;
}

const ResinForm: React.FC<ResinFormProps> = ({ resin, onSave, onCancel, isAdding }) => {
    const [formData, setFormData] = useState<Partial<Resin>>(resin);

    useEffect(() => {
        setFormData(resin);
    }, [resin]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({...prev, [name]: value}));
    };

    const handleColorChange = (index: number, field: keyof ResinColor, value: string) => {
        setFormData(prev => {
            const newColors = [...(prev.colors || [])];
            newColors[index] = { ...newColors[index], [field]: value };
            return { ...prev, colors: newColors };
        });
    };

    const addColor = () => {
        setFormData(prev => ({
            ...prev,
            colors: [...(prev.colors || []), { name: '', hex: '#ffffff' }]
        }));
    };

    const removeColor = (index: number) => {
        setFormData(prev => ({
            ...prev,
            colors: (prev.colors || []).filter((_, i) => i !== index)
        }));
    };

    const handleCheckboxChange = (
        group: 'availableThickness' | 'compatibleWashDevices' | 'compatibleCureDevices' | 'compatibleTankTypes', 
        value: number | WashDevice | CureDevice | TankType
    ) => {
        setFormData(prev => {
            const currentValues = (prev[group] as any[]) || [];
            const newValues = currentValues.includes(value)
                ? currentValues.filter(item => item !== value)
                : [...currentValues, value];
            
            if (group === 'availableThickness') {
                (newValues as number[]).sort((a, b) => a - b);
            }
            
            return { ...prev, [group]: newValues };
        });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!formData.colors || formData.colors.length === 0) {
            // This could be a better notification.
            alert('Por favor, añade al menos un color.');
            return;
        }
        onSave(formData as Resin);
    };

    const availableThicknessOptions = [25, 50, 100, 150, 200];

    return (
        <form onSubmit={handleSubmit} className="space-y-4 text-brand-light">
            <h2 className="text-2xl font-bold text-brand-primary mb-6">{isAdding ? 'Añadir Nueva Resina' : 'Editar Resina'}</h2>
            <div>
                <label htmlFor="name" className="block text-sm font-medium mb-1">Nombre</label>
                <input type="text" name="name" id="name" value={formData.name || ''} onChange={handleChange} required className="w-full bg-brand-dark border border-gray-600 rounded-md p-2 focus:ring-brand-primary focus:border-brand-primary"/>
            </div>
            <div>
                <label htmlFor="description" className="block text-sm font-medium mb-1">Descripción</label>
                <textarea name="description" id="description" value={formData.description || ''} onChange={handleChange} required rows={3} className="w-full bg-brand-dark border border-gray-600 rounded-md p-2 focus:ring-brand-primary focus:border-brand-primary"></textarea>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label htmlFor="type" className="block text-sm font-medium mb-1">Tipo de Resina</label>
                    <select name="type" id="type" value={formData.type || ''} onChange={handleChange} required className="w-full bg-brand-dark border border-gray-600 rounded-md p-2 focus:ring-brand-primary focus:border-brand-primary">
                        {Object.values(ResinType).map(type => <option key={type} value={type}>{type}</option>)}
                    </select>
                </div>
                 <div>
                    <label htmlFor="imageUrl" className="block text-sm font-medium mb-1">URL de la Imagen</label>
                    <input type="url" name="imageUrl" id="imageUrl" value={formData.imageUrl || ''} onChange={handleChange} required className="w-full bg-brand-dark border border-gray-600 rounded-md p-2 focus:ring-brand-primary focus:border-brand-primary"/>
                </div>
            </div>
            <div>
                <label htmlFor="moreInfo" className="block text-sm font-medium mb-1">Más información (URL)</label>
                <input type="url" name="moreInfo" id="moreInfo" value={formData.moreInfo || ''} onChange={handleChange} placeholder="https://ejemplo.com/info" className="w-full bg-brand-dark border border-gray-600 rounded-md p-2 focus:ring-brand-primary focus:border-brand-primary"/>
            </div>
            
            <div>
                <h4 className="block text-sm font-medium mb-2">Colores</h4>
                <div className="space-y-2">
                    {(formData.colors || []).map((color, index) => (
                        <div key={index} className="flex items-center gap-2 p-2 rounded-md bg-brand-dark border border-gray-700">
                            <input type="text" placeholder="Nombre del color" value={color.name} onChange={(e) => handleColorChange(index, 'name', e.target.value)} required className="flex-grow bg-gray-700 border border-gray-600 rounded-md p-2 focus:ring-brand-primary focus:border-brand-primary"/>
                            <input type="color" value={color.hex} onChange={(e) => handleColorChange(index, 'hex', e.target.value)} required className="w-12 h-10 bg-gray-700 border border-gray-600 rounded-md p-1 cursor-pointer"/>
                            <button type="button" onClick={() => removeColor(index)} className="text-red-400 hover:text-red-300 font-medium py-1 px-3 rounded-md text-sm">Eliminar</button>
                        </div>
                    ))}
                </div>
                <button type="button" onClick={addColor} className="mt-2 bg-blue-600 hover:bg-blue-500 text-white font-bold py-2 px-4 rounded-md transition-colors duration-300 text-sm">Añadir Color</button>
            </div>

            <div>
                <h4 className="block text-sm font-medium mb-2">Grosor de Capa (μm)</h4>
                <div className="flex flex-wrap gap-x-4 gap-y-2">
                    {availableThicknessOptions.map(t => (
                        <label key={t} className="flex items-center cursor-pointer">
                            <input type="checkbox" checked={formData.availableThickness?.includes(t) || false} onChange={() => handleCheckboxChange('availableThickness', t)} className="h-4 w-4 rounded border-gray-500 bg-brand-dark text-brand-primary focus:ring-brand-primary"/>
                            <span className="ml-2 text-sm">{t} μm</span>
                        </label>
                    ))}
                </div>
            </div>
            <div>
                <h4 className="block text-sm font-medium mb-2">Dispositivos de Lavado Compatibles</h4>
                <div className="flex flex-wrap gap-x-4 gap-y-2">
                    {Object.values(WashDevice).map(device => (
                        <label key={device} className="flex items-center cursor-pointer">
                            <input type="checkbox" checked={formData.compatibleWashDevices?.includes(device) || false} onChange={() => handleCheckboxChange('compatibleWashDevices', device)} className="h-4 w-4 rounded border-gray-500 bg-brand-dark text-brand-primary focus:ring-brand-primary"/>
                            <span className="ml-2 text-sm">{device}</span>
                        </label>
                    ))}
                </div>
            </div>
            <div>
                <h4 className="block text-sm font-medium mb-2">Dispositivos de Polimerizado Compatibles</h4>
                <div className="flex flex-wrap gap-x-4 gap-y-2">
                    {Object.values(CureDevice).map(device => (
                        <label key={device} className="flex items-center cursor-pointer">
                            <input type="checkbox" checked={formData.compatibleCureDevices?.includes(device) || false} onChange={() => handleCheckboxChange('compatibleCureDevices', device)} className="h-4 w-4 rounded border-gray-500 bg-brand-dark text-brand-primary focus:ring-brand-primary"/>
                            <span className="ml-2 text-sm">{device}</span>
                        </label>
                    ))}
                </div>
            </div>
            <div>
                <h4 className="block text-sm font-medium mb-2">Tipos de Tanque Compatibles</h4>
                <div className="flex flex-wrap gap-x-4 gap-y-2">
                    {Object.values(TankType).sort((a, b) => a.localeCompare(b)).map(type => (
                        <label key={type} className="flex items-center cursor-pointer">
                            <input type="checkbox" checked={formData.compatibleTankTypes?.includes(type) || false} onChange={() => handleCheckboxChange('compatibleTankTypes', type)} className="h-4 w-4 rounded border-gray-500 bg-brand-dark text-brand-primary focus:ring-brand-primary"/>
                            <span className="ml-2 text-sm">{type}</span>
                        </label>
                    ))}
                </div>
            </div>
            <div className="flex justify-end gap-4 pt-4">
                <button type="button" onClick={onCancel} className="bg-gray-600 hover:bg-gray-500 text-white font-bold py-2 px-4 rounded-md transition-colors duration-300">Cancelar</button>
                <button type="submit" className="bg-brand-primary hover:bg-opacity-80 text-white font-bold py-2 px-4 rounded-md transition-colors duration-300">Guardar Cambios</button>
            </div>
        </form>
    );
};


interface ConfigModalProps {
    isOpen: boolean;
    onClose: () => void;
    resins: Resin[];
    onAddResin: (resin: Omit<Resin, 'id'>) => void;
    onUpdateResin: (resin: Resin) => void;
    onDeleteRequest: (id: number) => void;
}

const ConfigModal: React.FC<ConfigModalProps> = ({ isOpen, onClose, resins, onAddResin, onUpdateResin, onDeleteRequest }) => {
    const [editingResin, setEditingResin] = useState<Partial<Resin> | null>(null);
    const [isAdding, setIsAdding] = useState(false);

    const handleClose = useCallback(() => {
        setEditingResin(null);
        setIsAdding(false);
        onClose();
    }, [onClose]);

    useEffect(() => {
        if (!isOpen) {
            handleClose();
        }
    }, [isOpen, handleClose]);

    if (!isOpen) return null;

    const handleSave = (resinToSave: Omit<Resin, 'id'> | Resin) => {
        if (isAdding) {
            onAddResin(resinToSave as Omit<Resin, 'id'>);
        } else {
            onUpdateResin(resinToSave as Resin);
        }
        setIsAdding(false);
        setEditingResin(null);
    };

    const handleAddNew = () => {
        setIsAdding(true);
        setEditingResin({
            name: '',
            type: ResinType.CeramicCrown,
            colors: [],
            imageUrl: '',
            availableThickness: [],
            description: '',
            compatibleWashDevices: [],
            compatibleCureDevices: [],
            compatibleTankTypes: [],
            moreInfo: '',
        });
    }

    return (
        <div className="fixed inset-0 bg-brand-dark bg-opacity-80 flex items-center justify-center z-50 p-4" role="dialog" aria-modal="true">
            <div className="bg-brand-secondary rounded-lg shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto p-6 md:p-8">
                 {(isAdding || editingResin) ? (
                    <ResinForm 
                        resin={editingResin || {}} 
                        onSave={handleSave} 
                        onCancel={() => { setIsAdding(false); setEditingResin(null); }}
                        isAdding={isAdding}
                    />
                 ) : (
                    <>
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-3xl font-bold text-brand-primary">Configurar Resinas</h2>
                            <button onClick={handleClose} className="text-gray-400 hover:text-white" aria-label="Cerrar modal">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>

                        <div className="flex justify-end mb-4">
                            <button onClick={handleAddNew} className="bg-brand-primary hover:bg-opacity-80 text-white font-bold py-2 px-4 rounded-md transition-colors duration-300">
                                Añadir Nueva Resina
                            </button>
                        </div>
                        
                        <div className="space-y-3">
                            {resins.map(resin => (
                                <div key={resin.id} className="bg-brand-dark p-4 rounded-md flex items-center justify-between gap-4">
                                    <div className="flex items-center gap-3">
                                        <div className="flex -space-x-2">
                                            {resin.colors.slice(0, 3).map(c => (
                                                <span key={c.name} style={{ backgroundColor: c.hex }} className="w-5 h-5 rounded-full border-2 border-gray-500 flex-shrink-0"></span>
                                            ))}
                                        </div>
                                        <span className="font-semibold text-brand-light">{resin.name}</span>
                                    </div>
                                    <div className="flex items-center gap-2 flex-shrink-0">
                                        <button onClick={() => { setIsAdding(false); setEditingResin(resin); }} className="text-blue-400 hover:text-blue-300 font-medium py-1 px-3 rounded-md text-sm">Editar</button>
                                        <button onClick={() => onDeleteRequest(resin.id)} className="text-red-400 hover:text-red-300 font-medium py-1 px-3 rounded-md text-sm">Eliminar</button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </>
                 )}
            </div>
        </div>
    );
};

export default ConfigModal;