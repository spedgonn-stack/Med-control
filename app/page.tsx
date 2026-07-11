'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { Mail, Lock, User, Calendar, Phone, Award, Loader2, Eye, EyeOff } from 'lucide-react';

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const router = useRouter();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    birthDate: '',
    phone: '',
    crm: '',
    crmUf: 'PR',
  });

  const [loginData, setLoginData] = useState({
    email: '',
    password: '',
  });

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      router.push('/dashboard');
    }, 1200);
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      router.push('/dashboard');
    }, 1200);
  };

  return (
    <main className="min-h-screen bg-slate-50 flex items-center justify-center p-0 sm:p-4 md:p-8">
      <div className="bg-white w-full max-w-4xl min-h-screen sm:min-h-0 sm:rounded-2xl shadow-xl md:overflow-hidden grid md:grid-cols-2 border border-slate-100">
        
        {/* Painel Esquerdo - Desktop */}
        <div className="hidden md:flex flex-col justify-between p-12 bg-[#0A2540] text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-full border-r-8 border-[#008056] rounded-full opacity-20 transform translate-x-16 scale-y-150 pointer-events-none" />

          <div className="flex items-center gap-3 z-10">
            <Image 
              src="/logo-dark.png" 
              alt="MEDCONTROL AI Logo" 
              width={38} 
              height={38} 
              priority 
              className="object-contain brightness-0 invert" 
            />
            <div className="flex flex-col">
              <span className="font-extrabold text-xl tracking-tight leading-none text-white">MEDCONTROL</span>
              <span className="text-[10px] tracking-widest uppercase text-[#008056] font-bold mt-1">Sistemas Inteligentes</span>
            </div>
          </div>
          
          <div className="space-y-5 z-10">
            <span className="inline-block px-3 py-1 bg-[#008056]/20 text-[#008056] border border-[#008056]/40 text-xs font-bold rounded-full uppercase tracking-wider">
              Solução Multi-Clínicas
            </span>
            <h2 className="text-3xl font-bold leading-tight text-white">
              Sua rotina médica, <br />
              <span className="text-[#008056]">suas clínicas</span> e plantões.
            </h2>
            <p className="text-slate-300 text-sm leading-relaxed">
              Centralize a gestão de todas as clínicas onde você atua, organize seus plantões, automatize o fluxo de caixa e tome decisões com relatórios inteligentes.
            </p>
          </div>
          
          <div className="text-xs text-slate-400 z-10 border-t border-slate-800 pt-4 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#008056] animate-pulse"></span>
            Pronto para uso individual e clínicas integradas.
          </div>
        </div>

        {/* Painel Direito - Formulários */}
        <div className="p-6 sm:p-12 flex flex-col justify-center relative bg-white">
          
          {isLoading && (
            <div className="absolute inset-0 bg-white/95 z-50 flex flex-col items-center justify-center gap-3">
              <Loader2 className="h-12 w-12 text-[#008056] animate-spin" />
              <p className="text-[#0A2540] font-bold text-sm tracking-wide">Acessando ambiente seguro...</p>
            </div>
          )}

          {/* Logo Mobile */}
          <div className="flex flex-col items-center gap-2 md:hidden mb-6 mt-2">
            <div className="mb-1">
              <Image 
                src="/logo-dark.png" 
                alt="MEDCONTROL AI Logo" 
                width={52} 
                height={52} 
                priority
                className="object-contain"
              />
            </div>
            <span className="font-black text-2xl tracking-tight text-[#0A2540]">MEDCONTROL AI</span>
            <p className="text-xs text-slate-500 font-medium">Gestão médica de clínicas e plantões</p>
          </div>

          <div className="mb-6 hidden md:block">
            <h1 className="text-2xl font-bold text-[#0A2540]">
              {isLogin ? 'Entrar no Medcontrol' : 'Criar Conta Médica'}
            </h1>
            <p className="text-slate-500 text-sm mt-1">
              {isLogin ? 'Gerencie seus plantões e clínicas cadastradas' : 'Cadastre-se para unificar suas finanças'}
            </p>
          </div>

          {isLogin ? (
            /* Login */
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#0A2540] uppercase tracking-wider mb-1 pl-1">E-mail</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-500">
                    <Mail size={18} />
                  </span>
                  <input 
                    type="email" 
                    required
                    placeholder="medico@provedor.com"
                    className="w-full h-12 pl-11 pr-4 border border-slate-300 rounded-xl text-sm text-slate-900 placeholder-slate-400 font-medium focus:outline-none focus:ring-2 focus:ring-[#008056] focus:border-transparent transition bg-slate-50/50"
                    value={loginData.email}
                    onChange={(e) => setLoginData({...loginData, email: e.target.value})}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-1 pl-1">
                  <label className="block text-xs font-bold text-[#0A2540] uppercase tracking-wider">Senha</label>
                  <a href="#" className="text-xs text-[#008056] hover:underline font-bold">Esqueceu a senha?</a>
                </div>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-500">
                    <Lock size={18} />
                  </span>
                  <input 
                    type={showPassword ? 'text' : 'password'} 
                    required
                    placeholder="••••••••"
                    className="w-full h-12 pl-11 pr-12 border border-slate-300 rounded-xl text-sm text-slate-900 placeholder-slate-400 font-medium focus:outline-none focus:ring-2 focus:ring-[#008056] focus:border-transparent transition bg-slate-50/50"
                    value={loginData.password}
                    onChange={(e) => setLoginData({...loginData, password: e.target.value})}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 flex items-center pr-3.5 text-slate-400 hover:text-slate-600 transition"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <button 
                type="submit"
                disabled={isLoading}
                className="w-full h-12 bg-[#008056] hover:bg-[#006644] active:scale-[0.98] text-white rounded-xl text-sm font-bold shadow-md shadow-emerald-100 hover:shadow-lg transition duration-150 mt-2"
              >
                {isLoading ? 'Autenticando...' : 'Entrar no Sistema'}
              </button>
            </form>
          ) : (
            /* Registro */
            <form onSubmit={handleRegisterSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#0A2540] uppercase tracking-wider mb-1 pl-1">Nome Completo</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-500">
                    <User size={18} />
                  </span>
                  <input 
                    type="text" 
                    required
                    placeholder="Dr(a). Nome Sobrenome"
                    className="w-full h-12 pl-11 pr-4 border border-slate-300 rounded-xl text-sm text-slate-900 placeholder-slate-400 font-medium focus:outline-none focus:ring-2 focus:ring-[#008056] focus:border-transparent transition bg-slate-50/50"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#0A2540] uppercase tracking-wider mb-1 pl-1">Data de Nascimento</label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-500">
                      <Calendar size={18} />
                    </span>
                    <input 
                      type="date" 
                      required
                      className="w-full h-12 pl-11 pr-4 border border-slate-300 rounded-xl text-sm text-slate-900 placeholder-slate-400 font-medium focus:outline-none focus:ring-2 focus:ring-[#008056] focus:border-transparent transition bg-slate-50/50"
                      value={formData.birthDate}
                      onChange={(e) => setFormData({...formData, birthDate: e.target.value})}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#0A2540] uppercase tracking-wider mb-1 pl-1">Celular / WhatsApp</label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-500">
                      <Phone size={18} />
                    </span>
                    <input 
                      type="tel" 
                      required
                      placeholder="(44) 99999-9999"
                      className="w-full h-12 pl-11 pr-4 border border-slate-300 rounded-xl text-sm text-slate-900 placeholder-slate-400 font-medium focus:outline-none focus:ring-2 focus:ring-[#008056] focus:border-transparent transition bg-slate-50/50"
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="col-span-2">
                  <label className="block text-xs font-bold text-[#0A2540] uppercase tracking-wider mb-1 pl-1">CRM</label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-500">
                      <Award size={18} />
                    </span>
                    <input 
                      type="text" 
                      required
                      placeholder="123456"
                      className="w-full h-12 pl-11 pr-4 border border-slate-300 rounded-xl text-sm text-slate-900 placeholder-slate-400 font-medium focus:outline-none focus:ring-2 focus:ring-[#008056] focus:border-transparent transition bg-slate-50/50"
                      value={formData.crm}
                      onChange={(e) => setFormData({...formData, crm: e.target.value})}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#0A2540] uppercase tracking-wider mb-1 pl-1">UF</label>
                  <select 
                    className="w-full h-12 px-3 border border-slate-300 rounded-xl text-sm text-slate-900 font-semibold bg-slate-50/50 focus:outline-none focus:ring-2 focus:ring-[#008056] focus:border-transparent transition"
                    value={formData.crmUf}
                    onChange={(e) => setFormData({...formData, crmUf: e.target.value})}
                  >
                    <option value="PR">PR</option>
                    <option value="SP">SP</option>
                    <option value="SC">SC</option>
                    <option value="RS">RS</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0A2540] uppercase tracking-wider mb-1 pl-1">E-mail Profissional</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-500">
                    <Mail size={18} />
                  </span>
                  <input 
                    type="email" 
                    required
                    placeholder="nome@provedor.com"
                    className="w-full h-12 pl-11 pr-4 border border-slate-300 rounded-xl text-sm text-slate-900 placeholder-slate-400 font-medium focus:outline-none focus:ring-2 focus:ring-[#008056] focus:border-transparent transition bg-slate-50/50"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#0A2540] uppercase tracking-wider mb-1 pl-1">Senha</label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-500">
                      <Lock size={18} />
                    </span>
                    <input 
                      type={showPassword ? 'text' : 'password'} 
                      required
                      placeholder="Mín. 6 dígitos"
                      className="w-full h-12 pl-11 pr-12 border border-slate-300 rounded-xl text-sm text-slate-900 placeholder-slate-400 font-medium focus:outline-none focus:ring-2 focus:ring-[#008056] focus:border-transparent transition bg-slate-50/50"
                      value={formData.password}
                      onChange={(e) => setFormData({...formData, password: e.target.value})}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute inset-y-0 right-0 flex items-center pr-3.5 text-slate-400 hover:text-slate-600 transition"
                    >
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#0A2540] uppercase tracking-wider mb-1 pl-1">Confirmar Senha</label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-500">
                      <Lock size={18} />
                    </span>
                    <input 
                      type={showConfirmPassword ? 'text' : 'password'} 
                      required
                      placeholder="Mín. 6 dígitos"
                      className="w-full h-12 pl-11 pr-12 border border-slate-300 rounded-xl text-sm text-slate-900 placeholder-slate-400 font-medium focus:outline-none focus:ring-2 focus:ring-[#008056] focus:border-transparent transition bg-slate-50/50"
                      value={formData.confirmPassword}
                      onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute inset-y-0 right-0 flex items-center pr-3.5 text-slate-400 hover:text-slate-600 transition"
                    >
                      {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </div>
              </div>

              <button 
                type="submit"
                disabled={isLoading}
                className="w-full h-12 bg-[#008056] hover:bg-[#006644] text-white rounded-xl text-sm font-bold shadow-md transition duration-150 mt-4"
              >
                {isLoading ? 'Criando Perfil...' : 'Criar Perfil Profissional'}
              </button>
            </form>
          )}

          <div className="mt-8 text-center text-sm pb-6 sm:pb-0">
            <span className="text-slate-500">
              {isLogin ? 'Novo por aqui?' : 'Já possui uma conta?'}
            </span>{' '}
            <button 
              type="button"
              onClick={() => setIsLogin(!isLogin)}
              className="text-[#008056] hover:underline font-bold"
            >
              {isLogin ? 'Cadastre seu perfil' : 'Fazer Login'}
            </button>
          </div>

        </div>
      </div>
    </main>
  );
}