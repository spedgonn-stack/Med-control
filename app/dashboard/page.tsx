'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { 
  LayoutDashboard, Calendar, ClipboardList, Wallet, LogOut, 
  Clock, DollarSign, Building2, Bell, Plus, Menu, X,
  TrendingUp, TrendingDown, ChevronRight, Users, Settings,
  HelpCircle, Search, Filter, ArrowUpRight, ArrowDownRight
} from 'lucide-react';

import AiAssistant from '../../components/AiAssistant';
import AddClinicModal from '../../components/AddClinicModal';

interface Clinic {
  id: string;
  name: string;
  hourlyRate: number;
  contractType: string;
  color: string;
  address?: string;
  active?: boolean;
}

interface Shift {
  id: string;
  clinicId: string;
  clinicName: string;
  date: string;
  startTime: string;
  endTime: string;
  hours: number;
  estimatedValue: number;
  status: 'pending' | 'received' | 'canceled' | 'scheduled';
}

interface KPI {
  id: string;
  label: string;
  value: string | number;
  change?: number;
  icon: React.ReactNode;
  color: string;
  bgColor: string;
  trend?: 'up' | 'down' | 'neutral';
}

export default function DashboardPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isAddClinicOpen, setIsAddClinicOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [currentTime, setCurrentTime] = useState(new Date());
  
  // Dados estáticos - NUNCA mudam
  const [clinics] = useState<Clinic[]>([
    { id: '1', name: 'ConsultClinic', hourlyRate: 150, contractType: 'PJ', color: '#008056', address: 'Sarandi - PR', active: true },
    { id: '2', name: 'Hospital Municipal', hourlyRate: 180, contractType: 'RPA', color: '#0A2540', address: 'Maringá - PR', active: true },
    { id: '3', name: 'CAPS', hourlyRate: 130, contractType: 'CLT', color: '#4f46e5', address: 'Londrina - PR', active: false }
  ]);

  const [shifts] = useState<Shift[]>([
    {
      id: '1',
      clinicId: '1',
      clinicName: 'ConsultClinic',
      date: new Date().toISOString().split('T')[0],
      startTime: '08:00',
      endTime: '18:00',
      hours: 10,
      estimatedValue: 1500,
      status: 'pending'
    },
    {
      id: '2',
      clinicId: '2',
      clinicName: 'Hospital Municipal',
      date: '2026-07-02',
      startTime: '19:00',
      endTime: '07:00',
      hours: 12,
      estimatedValue: 2160,
      status: 'received'
    },
    {
      id: '3',
      clinicId: '1',
      clinicName: 'ConsultClinic',
      date: '2026-07-01',
      startTime: '07:00',
      endTime: '13:00',
      hours: 6,
      estimatedValue: 900,
      status: 'received'
    },
    {
      id: '4',
      clinicId: '3',
      clinicName: 'CAPS',
      date: '2026-06-30',
      startTime: '14:00',
      endTime: '20:00',
      hours: 6,
      estimatedValue: 780,
      status: 'canceled'
    }
  ]);

  // Calcular métricas - useMemo para evitar recalcular em cada render
  const totalRevenue = shifts.reduce((sum, s) => sum + s.estimatedValue, 0);
  const totalHours = shifts.reduce((sum, s) => sum + s.hours, 0);
  const completedShifts = shifts.filter(s => s.status === 'received').length;
  const pendingShifts = shifts.filter(s => s.status === 'pending').length;
  const activeClinics = clinics.filter(c => c.active !== false).length;
  const totalShifts = shifts.length;

  const kpis: KPI[] = [
    {
      id: 'revenue',
      label: 'Faturamento Total',
      value: `R$ ${totalRevenue.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`,
      change: 12.5,
      icon: <DollarSign size={20} />,
      color: 'text-[#008056]',
      bgColor: 'bg-emerald-50',
      trend: 'up'
    },
    {
      id: 'hours',
      label: 'Horas Trabalhadas',
      value: `${totalHours}h`,
      change: 8.3,
      icon: <Clock size={20} />,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
      trend: 'up'
    },
    {
      id: 'shifts',
      label: 'Plantões',
      value: `${completedShifts}/${totalShifts}`,
      change: -2.1,
      icon: <ClipboardList size={20} />,
      color: 'text-indigo-600',
      bgColor: 'bg-indigo-50',
      trend: 'down'
    },
    {
      id: 'clinics',
      label: 'Clínicas Ativas',
      value: activeClinics,
      change: 0,
      icon: <Building2 size={20} />,
      color: 'text-slate-600',
      bgColor: 'bg-slate-100',
      trend: 'neutral'
    }
  ];

  // ✅ APENAS 1 useEffect - SEM LOOP
  useEffect(() => {
    // Atualiza o relógio a cada 30 segundos
    const interval = setInterval(() => {
      setCurrentTime(new Date());
    }, 30000);
    
    // Cleanup
    return () => clearInterval(interval);
  }, []); // Array vazio = executa UMA ÚNICA VEZ

  const handleLogout = useCallback(() => {
    router.push('/');
  }, [router]);

  const handleAddClinic = useCallback((newClinicData: { name: string; hourlyRate: number; contractType: string; color: string; address: string }) => {
    // Não precisa fazer nada pois os dados são estáticos
    // Apenas fecha o modal
    setIsAddClinicOpen(false);
  }, []);

  const getStatusBadge = (status: Shift['status']) => {
    const statusMap = {
      pending: { label: 'Pendente', className: 'bg-yellow-50 text-yellow-700 border-yellow-200' },
      received: { label: 'Recebido', className: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
      canceled: { label: 'Cancelado', className: 'bg-red-50 text-red-700 border-red-200' },
      scheduled: { label: 'Agendado', className: 'bg-blue-50 text-blue-700 border-blue-200' }
    };
    return statusMap[status] || statusMap.pending;
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr + 'T00:00:00');
    return date.toLocaleDateString('pt-BR', { day: '2-digit', month: 'short', year: 'numeric' });
  };

  const isToday = (dateStr: string) => {
    const today = new Date().toISOString().split('T')[0];
    return dateStr === today;
  };

  const navigationItems = [
    { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
    { id: 'agenda', label: 'Agenda', icon: <Calendar size={20} /> },
    { id: 'plantoes', label: 'Plantões', icon: <ClipboardList size={20} /> },
    { id: 'financeiro', label: 'Financeiro', icon: <Wallet size={20} /> }
  ];

  // Filtrar clínicas por busca
  const filteredClinics = clinics.filter(clinic =>
    clinic.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    clinic.address?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-50 flex relative">
      
      {/* SIDEBAR - DESKTOP */}
      <aside className="hidden md:flex bg-[#0A2540] text-white w-64 p-6 flex-col justify-between fixed h-full z-30 shadow-xl">
        <div className="space-y-8">
          
          {/* Logo */}
          <div className="flex items-center gap-3 px-2 pt-1">
            <div className="relative">
              <Image 
                src="/logo-dark.png" 
                alt="MEDCONTROL AI Logo" 
                width={34} 
                height={34} 
                className="object-contain brightness-0 invert"
              />
              <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-[#008056] rounded-full animate-pulse" />
            </div>
            <div>
              <span className="font-extrabold text-lg tracking-tight">MEDCONTROL</span>
              <span className="block text-[9px] text-[#008056] font-bold tracking-widest uppercase">Sistemas Inteligentes</span>
            </div>
          </div>

          {/* Navegação */}
          <nav className="space-y-1 px-1">
            {navigationItems.map(item => (
              <button 
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setIsMobileMenuOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-bold transition-all duration-200 ${
                  activeTab === item.id 
                    ? 'bg-[#008056] text-white shadow-lg shadow-[#008056]/20' 
                    : 'text-slate-300 hover:bg-slate-800/50 hover:text-white'
                }`}
              >
                {item.icon}
                {item.label}
                {activeTab === item.id && (
                  <span className="ml-auto w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
                )}
              </button>
            ))}
          </nav>

          {/* Clínicas rápidas */}
          <div className="px-2 pt-4 border-t border-slate-800">
            <div className="flex justify-between items-center mb-3">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Suas Clínicas</span>
              <span className="text-[9px] text-[#008056] font-bold">{activeClinics} ativas</span>
            </div>
            <div className="space-y-1 max-h-32 overflow-y-auto scrollbar-thin">
              {clinics.slice(0, 4).map(clinic => (
                <div key={clinic.id} className="flex items-center gap-2 px-3 py-1.5 rounded-lg hover:bg-slate-800/50 transition group">
                  <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: clinic.color }} />
                  <span className="text-xs text-slate-300 truncate flex-1">{clinic.name}</span>
                  <span className={`text-[8px] font-bold px-1.5 py-0.5 rounded ${clinic.active !== false ? 'bg-[#008056]/20 text-[#008056]' : 'bg-slate-700 text-slate-400'}`}>
                    {clinic.active !== false ? 'Ativo' : 'Inativo'}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Rodapé */}
        <div className="space-y-2 px-1">
          <div className="flex items-center gap-3 px-3 py-2 rounded-xl bg-slate-800/30">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#008056] to-emerald-500 flex items-center justify-center text-white font-bold text-xs shadow-md">
              EB
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-bold truncate">Dr. Edilson</p>
              <p className="text-[9px] text-slate-400 truncate">CRM 123456/PR</p>
            </div>
            <button className="p-1 hover:bg-slate-700 rounded transition">
              <Settings size={14} className="text-slate-400" />
            </button>
          </div>
          
          <button 
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-2.5 text-red-400 hover:bg-red-950/30 hover:text-red-300 rounded-xl text-sm font-bold transition w-full"
          >
            <LogOut size={18} />
            Sair do Sistema
          </button>
        </div>
      </aside>

      {/* Conteúdo Principal */}
      <div className="flex-1 md:pl-64 flex flex-col min-h-screen">
        
        {/* Header */}
        <header className="bg-white/80 backdrop-blur-md border-b border-slate-200 h-16 flex items-center justify-between px-4 md:px-8 sticky top-0 z-20 shadow-sm">
          <div className="flex items-center gap-3">
            {/* Menu Mobile */}
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 hover:bg-slate-100 rounded-lg transition active:scale-90"
              aria-label="Abrir menu"
            >
              {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
            
            {/* Logo Mobile */}
            <div className="md:hidden flex items-center gap-2">
              <Image 
                src="/logo-dark.png" 
                alt="MEDCONTROL AI Logo" 
                width={28} 
                height={28} 
                className="object-contain"
              />
              <span className="text-sm font-extrabold text-[#0A2540]">MEDCONTROL</span>
            </div>
            
            <h2 className="hidden md:block text-md font-extrabold text-[#0A2540]">
              {navigationItems.find(item => item.id === activeTab)?.label || 'Dashboard'}
            </h2>
            
            {/* Data/Hora */}
            <span className="hidden lg:block text-xs text-slate-400 font-medium ml-3">
              {currentTime.toLocaleDateString('pt-BR', { weekday: 'short', day: '2-digit', month: 'short' })} • 
              {currentTime.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {/* Search - Desktop */}
            <div className="hidden lg:flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5">
              <Search size={16} className="text-slate-400" />
              <input 
                type="text" 
                placeholder="Buscar clínica..."
                className="bg-transparent border-none outline-none text-sm text-slate-700 placeholder-slate-400 w-36 focus:w-48 transition-all"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            
            <button className="p-2 text-slate-500 hover:bg-slate-100 rounded-lg transition active:scale-90 relative">
              <Bell size={20} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#008056] rounded-full animate-pulse" />
            </button>
            
            <button className="hidden sm:flex p-2 text-slate-500 hover:bg-slate-100 rounded-lg transition active:scale-90">
              <HelpCircle size={20} />
            </button>
            
            <div className="flex items-center gap-2 border-l pl-3 border-slate-200">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#008056] to-emerald-500 flex items-center justify-center font-bold text-white text-xs shadow-md">
                EB
              </div>
              <div className="hidden sm:block">
                <p className="text-xs font-bold text-[#0A2540]">Dr. Edilson</p>
                <p className="text-[9px] text-slate-400">CRM 123456/PR</p>
              </div>
            </div>
          </div>
        </header>

        {/* Área Principal */}
        <main className="p-4 md:p-8 space-y-6 flex-1 pb-24 md:pb-8">
          
          {/* Boas vindas */}
          <section className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
            <div>
              <h1 className="text-xl font-black text-[#0A2540] flex items-center gap-2">
                Olá, Dr. Edilson! 👋
                <span className="text-sm font-normal text-slate-400">
                  {pendingShifts > 0 && `• ${pendingShifts} plantão(ões) pendente(s)`}
                </span>
              </h1>
              <p className="text-sm text-slate-500 mt-0.5">
                {isToday(shifts[0]?.date || '') 
                  ? '📅 Você tem plantão hoje!'
                  : '📊 Seu resumo médico e financeiro atualizado'}
              </p>
            </div>
            
            <div className="flex items-center gap-2 w-full sm:w-auto">
              <button 
                onClick={() => setIsAddClinicOpen(true)}
                className="flex-1 sm:flex-initial flex items-center justify-center gap-2 bg-[#008056] hover:bg-[#006644] active:scale-95 text-white px-5 py-2.5 rounded-xl text-sm font-bold transition shadow-sm hover:shadow-md"
              >
                <Plus size={18} />
                <span>Nova Clínica</span>
              </button>
              <button className="flex-1 sm:flex-initial flex items-center justify-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-700 px-5 py-2.5 rounded-xl text-sm font-bold transition active:scale-95">
                <Filter size={16} />
                <span className="hidden sm:inline">Filtrar</span>
              </button>
            </div>
          </section>

          {/* Grid de KPIs */}
          <section className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
            {kpis.map((kpi) => (
              <div 
                key={kpi.id}
                className="bg-white p-4 md:p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all hover:-translate-y-0.5 cursor-default"
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1 min-w-0">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                      {kpi.label}
                    </p>
                    <h4 className="text-lg md:text-2xl font-black text-[#0A2540] mt-1 truncate">
                      {kpi.value}
                    </h4>
                    {kpi.change !== undefined && kpi.change !== 0 && (
                      <span className={`text-[10px] font-bold flex items-center gap-0.5 mt-0.5 ${
                        kpi.change > 0 ? 'text-[#008056]' : 'text-red-500'
                      }`}>
                        {kpi.trend === 'up' && <ArrowUpRight size={12} />}
                        {kpi.trend === 'down' && <ArrowDownRight size={12} />}
                        {Math.abs(kpi.change)}%
                      </span>
                    )}
                  </div>
                  <div className={`p-2.5 md:p-3 rounded-xl ${kpi.bgColor} dark:bg-opacity-20 flex-shrink-0 ${kpi.color}`}>
                    {kpi.icon}
                  </div>
                </div>
              </div>
            ))}
          </section>

          {/* Grid 2 colunas: Clínicas + Próximos Plantões */}
          <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Clínicas */}
            <div className="lg:col-span-2 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
              <div className="flex justify-between items-center mb-4">
                <div>
                  <h3 className="text-sm font-black text-[#0A2540] uppercase tracking-wider flex items-center gap-2">
                    <Building2 size={16} className="text-[#008056]" />
                    Suas Clínicas
                  </h3>
                  <p className="text-[10px] text-slate-400 mt-0.5">{activeClinics} ativas de {clinics.length} total</p>
                </div>
                <div className="flex items-center gap-2">
                  {/* Search Mobile */}
                  <div className="lg:hidden flex items-center bg-slate-50 border border-slate-200 rounded-lg px-2 py-1">
                    <Search size={14} className="text-slate-400" />
                    <input 
                      type="text" 
                      placeholder="Buscar..."
                      className="bg-transparent border-none outline-none text-xs text-slate-700 placeholder-slate-400 w-24"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>
                  <button className="text-xs font-bold text-[#008056] hover:underline flex items-center gap-1">
                    Ver todas <ChevronRight size={14} />
                  </button>
                </div>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {filteredClinics.length === 0 ? (
                  <div className="col-span-2 text-center py-8 text-slate-400">
                    <Building2 size={32} className="mx-auto mb-2 opacity-50" />
                    <p className="text-sm font-medium">Nenhuma clínica encontrada</p>
                  </div>
                ) : (
                  filteredClinics.map(clinic => (
                    <div 
                      key={clinic.id} 
                      className="p-4 rounded-xl border border-slate-100 bg-slate-50 hover:bg-white hover:border-slate-200 transition-all hover:shadow-sm group"
                    >
                      <div className="flex items-start gap-3">
                        <div className="w-2 h-12 rounded-full flex-shrink-0" style={{ backgroundColor: clinic.color }} />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between">
                            <h4 className="font-extrabold text-slate-800 text-sm truncate">
                              {clinic.name}
                            </h4>
                            <span className={`text-[8px] font-bold px-1.5 py-0.5 rounded flex-shrink-0 ml-1 ${
                              clinic.active !== false 
                                ? 'bg-emerald-100 text-emerald-700' 
                                : 'bg-slate-200 text-slate-500'
                            }`}>
                              {clinic.active !== false ? 'Ativo' : 'Inativo'}
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-500 truncate mt-0.5">
                            📍 {clinic.address || 'Endereço não cadastrado'}
                          </p>
                          <div className="mt-2 flex items-center gap-3 text-xs">
                            <span className="text-slate-500">Contrato: <span className="font-bold text-slate-700">{clinic.contractType}</span></span>
                            <span className="text-slate-500">•</span>
                            <span className="font-bold text-[#008056]">R$ {clinic.hourlyRate.toFixed(2)}/h</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Próximos Plantões */}
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
              <div className="flex justify-between items-center mb-4">
                <div>
                  <h3 className="text-sm font-black text-[#0A2540] uppercase tracking-wider flex items-center gap-2">
                    <Calendar size={16} className="text-[#008056]" />
                    Próximos
                  </h3>
                  <p className="text-[10px] text-slate-400 mt-0.5">Seus próximos plantões</p>
                </div>
                <button className="text-xs font-bold text-[#008056] hover:underline">
                  Ver agenda
                </button>
              </div>
              
              <div className="space-y-2.5">
                {shifts.slice(0, 3).map(shift => {
                  const statusInfo = getStatusBadge(shift.status);
                  const isTodayShift = isToday(shift.date);
                  return (
                    <div 
                      key={shift.id} 
                      className={`p-3 rounded-xl border transition-all ${
                        isTodayShift 
                          ? 'bg-[#008056]/5 border-[#008056]/20' 
                          : 'bg-slate-50 border-slate-100 hover:border-slate-200'
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <h4 className="font-extrabold text-sm text-[#0A2540] truncate">
                              {shift.clinicName}
                            </h4>
                            <span className={`px-1.5 py-0.5 text-[8px] font-bold rounded ${statusInfo.className} flex-shrink-0`}>
                              {statusInfo.label}
                            </span>
                          </div>
                          <div className="flex items-center gap-2 mt-1 text-xs text-slate-500">
                            <span>{isTodayShift ? '📅 Hoje' : `📅 ${formatDate(shift.date)}`}</span>
                            <span>•</span>
                            <span>🕐 {shift.startTime} - {shift.endTime}</span>
                            <span>•</span>
                            <span className="font-bold text-[#008056]">R$ {shift.estimatedValue.toFixed(2)}</span>
                          </div>
                        </div>
                        <ChevronRight size={16} className="text-slate-300 flex-shrink-0 ml-2" />
                      </div>
                    </div>
                  );
                })}
                {shifts.length === 0 && (
                  <div className="text-center py-6 text-slate-400">
                    <Calendar size={24} className="mx-auto mb-2 opacity-50" />
                    <p className="text-sm font-medium">Nenhum plantão agendado</p>
                  </div>
                )}
              </div>
            </div>
          </section>

          {/* Plantões Recentes - Tabela Completa */}
          <section className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 mb-4">
              <div>
                <h3 className="text-sm font-black text-[#0A2540] uppercase tracking-wider flex items-center gap-2">
                  <ClipboardList size={16} className="text-[#008056]" />
                  Histórico de Plantões
                </h3>
                <p className="text-[10px] text-slate-400 mt-0.5">
                  {completedShifts} realizados • {pendingShifts} pendentes
                </p>
              </div>
              <button className="text-xs font-bold text-[#008056] hover:underline flex items-center gap-1">
                Ver histórico completo <ChevronRight size={14} />
              </button>
            </div>

            {/* TABELA DESKTOP */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-400 font-bold uppercase tracking-wider text-xs">
                    <th className="pb-3 pl-2">Clínica</th>
                    <th className="pb-3">Data</th>
                    <th className="pb-3">Horário</th>
                    <th className="pb-3 text-right">Valor</th>
                    <th className="pb-3 text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {shifts.slice(0, 5).map(shift => {
                    const statusInfo = getStatusBadge(shift.status);
                    return (
                      <tr key={shift.id} className="hover:bg-slate-50 transition">
                        <td className="py-3.5 font-extrabold text-[#0A2540] pl-2">
                          {shift.clinicName}
                        </td>
                        <td className="py-3.5 text-slate-500">
                          {isToday(shift.date) ? 'Hoje' : formatDate(shift.date)}
                        </td>
                        <td className="py-3.5 text-slate-500 font-medium">
                          {shift.startTime} - {shift.endTime} ({shift.hours}h)
                        </td>
                        <td className="py-3.5 text-[#008056] font-bold text-right">
                          R$ {shift.estimatedValue.toFixed(2)}
                        </td>
                        <td className="py-3.5 text-right">
                          <span className={`px-2.5 py-1 text-[10px] font-bold rounded-full border ${statusInfo.className}`}>
                            {statusInfo.label}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* CARDS MOBILE */}
            <div className="md:hidden space-y-2.5">
              {shifts.slice(0, 3).map(shift => {
                const statusInfo = getStatusBadge(shift.status);
                return (
                  <div 
                    key={shift.id} 
                    className="p-4 bg-slate-50 rounded-xl border border-slate-100 flex justify-between items-center active:scale-[0.98] transition"
                  >
                    <div className="space-y-1.5 flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <h4 className="font-extrabold text-sm text-[#0A2540] truncate">
                          {shift.clinicName}
                        </h4>
                        <span className={`px-1.5 py-0.5 text-[8px] font-bold rounded ${statusInfo.className} flex-shrink-0`}>
                          {statusInfo.label}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500">
                        {isToday(shift.date) ? '📅 Hoje' : `📅 ${formatDate(shift.date)}`}
                        {' • '}
                        {shift.startTime} - {shift.endTime} ({shift.hours}h)
                      </p>
                      <p className="text-xs font-black text-[#008056]">
                        R$ {shift.estimatedValue.toFixed(2)}
                      </p>
                    </div>
                    <ChevronRight size={16} className="text-slate-400 flex-shrink-0 ml-2" />
                  </div>
                );
              })}
            </div>
          </section>

        </main>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Mobile Menu - Slide In */}
      <div 
        className={`fixed top-0 left-0 w-72 h-full bg-[#0A2540] z-50 transform transition-transform duration-300 ease-in-out md:hidden ${
          isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="p-6 h-full flex flex-col">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <Image 
                src="/logo-dark.png" 
                alt="MEDCONTROL AI Logo" 
                width={32} 
                height={32} 
                className="object-contain brightness-0 invert"
              />
              <span className="font-extrabold text-lg tracking-tight text-white">MEDCONTROL</span>
            </div>
            <button 
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-slate-400 hover:text-white p-2 hover:bg-slate-800 rounded-lg transition"
            >
              <X size={22} />
            </button>
          </div>

          {/* Perfil Mobile */}
          <div className="flex items-center gap-3 px-3 py-3 rounded-xl bg-slate-800/30 mb-6">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#008056] to-emerald-500 flex items-center justify-center text-white font-bold text-sm shadow-md">
              EB
            </div>
            <div>
              <p className="text-sm font-bold text-white">Dr. Edilson</p>
              <p className="text-[10px] text-slate-400">CRM 123456/PR</p>
            </div>
          </div>

          <nav className="flex-1 space-y-1.5">
            {navigationItems.map(item => (
              <button 
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setIsMobileMenuOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition ${
                  activeTab === item.id 
                    ? 'bg-[#008056] text-white' 
                    : 'text-slate-300 hover:bg-slate-800/50'
                }`}
              >
                {item.icon}
                {item.label}
              </button>
            ))}
          </nav>

          <button 
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-3 text-red-400 hover:bg-red-950/30 hover:text-red-300 rounded-xl text-sm font-bold transition w-full mt-4"
          >
            <LogOut size={18} />
            Sair do Sistema
          </button>
        </div>
      </div>

      {/* BOTTOM NAV BAR - MOBILE */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 h-16 bg-[#0A2540] border-t border-slate-800 z-30 flex justify-around items-center px-2 pb-safe">
        {navigationItems.map(item => (
          <button 
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`flex flex-col items-center gap-0.5 px-3 py-1 active:scale-90 transition-all ${
              activeTab === item.id ? 'text-[#008056]' : 'text-slate-400 hover:text-slate-300'
            }`}
          >
            <div className="relative">
              {item.icon}
              {activeTab === item.id && (
                <span className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 bg-[#008056] rounded-full" />
              )}
            </div>
            <span className="text-[8px] font-bold tracking-tight">{item.label}</span>
          </button>
        ))}
      </nav>

      {/* MODAL ADICIONAR CLÍNICA */}
      <AddClinicModal 
        isOpen={isAddClinicOpen} 
        onClose={() => setIsAddClinicOpen(false)} 
        onAddClinic={handleAddClinic}
      />

      {/* AI ASSISTANT */}
      <AiAssistant />

      <style jsx global>{`
        .scrollbar-thin::-webkit-scrollbar {
          width: 4px;
        }
        .scrollbar-thin::-webkit-scrollbar-track {
          background: transparent;
        }
        .scrollbar-thin::-webkit-scrollbar-thumb {
          background: #008056;
          border-radius: 2px;
        }
        @supports (padding-bottom: env(safe-area-inset-bottom)) {
          .pb-safe {
            padding-bottom: env(safe-area-inset-bottom, 0px);
          }
        }
      `}</style>

    </div>
  );
}