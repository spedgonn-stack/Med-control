'use client';

import { useState, useEffect, useRef } from 'react';
import { Building2, X, Palette, DollarSign, MapPin, FileText, Check } from 'lucide-react';

interface AddClinicModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddClinic: (clinic: { 
    name: string; 
    hourlyRate: number; 
    contractType: string; 
    color: string; 
    address: string;
  }) => void;
}

const CONTRACT_TYPES = [
  { value: 'PJ', label: 'PJ (CNPJ)' },
  { value: 'CLT', label: 'CLT (Carteira)' },
  { value: 'RPA', label: 'RPA (Autônomo)' },
  { value: 'Cooperado', label: 'Cooperado' }
];

const COLOR_OPTIONS = [
  '#008056',
  '#0A2540',
  '#4f46e5',
  '#ef4444',
  '#f59e0b',
  '#ec4899',
  '#8b5cf6',
  '#06b6d4'
];

export default function AddClinicModal({ isOpen, onClose, onAddClinic }: AddClinicModalProps) {
  const [name, setName] = useState('');
  const [hourlyRate, setHourlyRate] = useState('');
  const [contractType, setContractType] = useState('PJ');
  const [color, setColor] = useState('#008056');
  const [address, setAddress] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const nameInputRef = useRef<HTMLInputElement>(null);

  // Foco no primeiro campo quando abre
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => nameInputRef.current?.focus(), 100);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  // Fechar com ESC
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen && !isSubmitting) {
        handleClose();
      }
    };
    
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, isSubmitting]);

  const resetForm = () => {
    setName('');
    setHourlyRate('');
    setContractType('PJ');
    setColor('#008056');
    setAddress('');
    setIsSubmitting(false);
  };

  const handleClose = () => {
    if (!isSubmitting) {
      resetForm();
      onClose();
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!name.trim() || !hourlyRate) return;

    setIsSubmitting(true);

    // Pequeno delay para mostrar feedback visual
    setTimeout(() => {
      onAddClinic({
        name: name.trim(),
        hourlyRate: parseFloat(hourlyRate),
        contractType,
        color,
        address: address.trim()
      });
      
      resetForm();
      onClose();
    }, 300);
  };

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
      onClick={handleClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div 
        className="bg-white w-full sm:max-w-md rounded-t-2xl sm:rounded-2xl shadow-2xl overflow-hidden border border-slate-100 max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-[#0A2540] text-white p-4 sm:p-5 flex items-center justify-between flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-[#008056]/20 rounded-xl">
              <Building2 className="text-[#008056] h-5 w-5" />
            </div>
            <div>
              <h3 id="modal-title" className="font-extrabold text-sm uppercase tracking-wider text-white">
                Nova Unidade
              </h3>
              <p className="text-[10px] text-slate-400 font-medium">
                Adicione uma clínica ao seu painel
              </p>
            </div>
          </div>
          
          <button 
            type="button" 
            onClick={handleClose}
            className="text-slate-400 hover:text-white transition p-2 rounded-lg hover:bg-slate-700/50 active:scale-90"
            disabled={isSubmitting}
            aria-label="Fechar modal"
          >
            <X size={20} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-4 sm:p-6 space-y-4 overflow-y-auto flex-1">
          {/* Nome */}
          <div>
            <label className="block text-xs font-bold text-[#0A2540] uppercase tracking-wider mb-1.5 flex items-center gap-2">
              <Building2 size={14} className="text-slate-400" />
              Nome da Unidade
            </label>
            <input 
              ref={nameInputRef}
              type="text" 
              required
              placeholder="Ex: ConsultClinic, Hospital Municipal..."
              className="w-full h-11 px-4 border border-slate-300 rounded-xl text-sm text-slate-900 placeholder-slate-400 font-medium focus:outline-none focus:ring-2 focus:ring-[#008056] focus:border-transparent transition bg-slate-50"
              value={name}
              onChange={(e) => setName(e.target.value)}
              disabled={isSubmitting}
            />
          </div>

          {/* Valor e Contrato */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-[#0A2540] uppercase tracking-wider mb-1.5 flex items-center gap-2">
                <DollarSign size={14} className="text-slate-400" />
                Valor/hora
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-3 flex items-center text-slate-400 font-bold text-sm">
                  R$
                </span>
                <input 
                  type="number" 
                  required
                  min="0.01"
                  step="0.01"
                  placeholder="0,00"
                  className="w-full h-11 pl-9 pr-4 border border-slate-300 rounded-xl text-sm text-slate-900 placeholder-slate-400 font-medium focus:outline-none focus:ring-2 focus:ring-[#008056] focus:border-transparent transition bg-slate-50"
                  value={hourlyRate}
                  onChange={(e) => setHourlyRate(e.target.value)}
                  disabled={isSubmitting}
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#0A2540] uppercase tracking-wider mb-1.5 flex items-center gap-2">
                <FileText size={14} className="text-slate-400" />
                Contrato
              </label>
              <select 
                className="w-full h-11 px-3 border border-slate-300 rounded-xl text-sm text-slate-900 font-medium bg-slate-50 focus:outline-none focus:ring-2 focus:ring-[#008056] focus:border-transparent transition"
                value={contractType}
                onChange={(e) => setContractType(e.target.value)}
                disabled={isSubmitting}
              >
                {CONTRACT_TYPES.map(type => (
                  <option key={type.value} value={type.value}>
                    {type.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Endereço */}
          <div>
            <label className="block text-xs font-bold text-[#0A2540] uppercase tracking-wider mb-1.5 flex items-center gap-2">
              <MapPin size={14} className="text-slate-400" />
              Endereço
            </label>
            <input 
              type="text" 
              placeholder="Ex: Sarandi - PR, Rua das Clínicas, 123"
              className="w-full h-11 px-4 border border-slate-300 rounded-xl text-sm text-slate-900 placeholder-slate-400 font-medium focus:outline-none focus:ring-2 focus:ring-[#008056] focus:border-transparent transition bg-slate-50"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              disabled={isSubmitting}
            />
          </div>

          {/* Cores */}
          <div>
            <label className="block text-xs font-bold text-[#0A2540] uppercase tracking-wider mb-2 flex items-center gap-2">
              <Palette size={14} className="text-slate-400" />
              Cor de Identificação
            </label>
            <div className="flex flex-wrap gap-2.5">
              {COLOR_OPTIONS.map((c) => (
                <button
                  key={c}
                  type="button"
                  className={`relative w-10 h-10 rounded-full border-2 transition-all transform hover:scale-110 active:scale-95 ${
                    color === c 
                      ? 'border-[#0A2540] scale-110 shadow-lg ring-4 ring-[#008056]/20' 
                      : 'border-transparent hover:border-slate-300'
                  }`}
                  style={{ backgroundColor: c }}
                  onClick={() => setColor(c)}
                  aria-label={`Selecionar cor ${c}`}
                  disabled={isSubmitting}
                >
                  {color === c && (
                    <span className="absolute inset-0 flex items-center justify-center">
                      <Check size={16} className="text-white drop-shadow-md" />
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Submit */}
          <button 
            type="submit"
            disabled={isSubmitting}
            className="w-full h-12 bg-[#008056] hover:bg-[#006644] text-white rounded-xl text-sm font-bold shadow-md hover:shadow-lg transition duration-200 mt-2 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed active:scale-[0.98]"
          >
            {isSubmitting ? (
              <>
                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Salvando...
              </>
            ) : (
              <>
                <Building2 size={18} />
                Salvar Unidade
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}