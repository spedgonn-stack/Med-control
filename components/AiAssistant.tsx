'use client';

import { useState, useRef, useEffect } from 'react';
import { Sparkles, X, Send, MessageSquare, Mic, MicOff } from 'lucide-react';

interface Message {
  sender: 'user' | 'ai';
  text: string;
  timestamp?: Date;
}

export default function AiAssistant() {
  const [isAiOpen, setIsAiOpen] = useState(false);
  const [aiCommand, setAiCommand] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [chatHistory, setChatHistory] = useState<Message[]>([
    { 
      sender: 'ai', 
      text: 'Olá, Dr. Edilson! Digite seu plantão ou recebimento para eu registrar.',
      timestamp: new Date()
    }
  ]);
  
  const chatEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const recognitionRef = useRef<any>(null);

  // Auto-scroll para nova mensagem
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatHistory]);

  // Foco no input quando abre
  useEffect(() => {
    if (isAiOpen) {
      setTimeout(() => inputRef.current?.focus(), 300);
    }
  }, [isAiOpen]);

  // Configurar reconhecimento de voz
  useEffect(() => {
    if (typeof window !== 'undefined' && 'webkitSpeechRecognition' in window) {
      const SpeechRecognition = window.webkitSpeechRecognition || window.SpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.lang = 'pt-BR';
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;

      recognitionRef.current.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setAiCommand(transcript);
        setIsRecording(false);
        setTimeout(() => {
          if (transcript.trim()) {
            handleSubmitDirect(transcript);
          }
        }, 300);
      };

      recognitionRef.current.onerror = () => {
        setIsRecording(false);
        addAiMessage('Não consegui entender. Pode digitar? 🎤');
      };

      recognitionRef.current.onend = () => {
        setIsRecording(false);
      };
    }

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.abort();
      }
    };
  }, []);

  const addAiMessage = (text: string) => {
    setChatHistory(prev => [...prev, { 
      sender: 'ai', 
      text,
      timestamp: new Date()
    }]);
  };

  const handleSubmitDirect = (text: string) => {
    if (!text.trim()) return;

    setChatHistory(prev => [...prev, { 
      sender: 'user', 
      text: text.trim(),
      timestamp: new Date()
    }]);
    
    setAiCommand('');

    setTimeout(() => {
      const responses = [
        `✅ Plantão registrado com sucesso!\n📋 Detalhes: ${text.substring(0, 50)}...`,
        `📊 Entendido! Vou processar sua solicitação.`,
        `💰 Registro financeiro iniciado.`,
        `📅 Agendamento confirmado!`
      ];
      
      const randomResponse = responses[Math.floor(Math.random() * responses.length)];
      addAiMessage(randomResponse);
    }, 800);
  };

  const handleAiCommandSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSubmitDirect(aiCommand);
  };

  const handleVoiceRecording = () => {
    if (typeof window === 'undefined') return;

    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      addAiMessage('Seu navegador não suporta reconhecimento de voz.');
      return;
    }

    if (isRecording) {
      recognitionRef.current?.abort();
      setIsRecording(false);
      return;
    }

    try {
      recognitionRef.current?.start();
      setIsRecording(true);
      setAiCommand('🎤 Ouvindo...');
    } catch (error) {
      console.error('Erro no reconhecimento de voz:', error);
      setIsRecording(false);
      addAiMessage('Erro ao iniciar o microfone.');
    }
  };

  const quickSuggestions = [
    { label: 'Plantão hoje', command: 'Trabalhei hoje das 8h às 18h na ConsultClinic' },
    { label: 'Plantão ontem', command: 'Trabalhei ontem das 19h às 7h no Hospital Municipal' },
    { label: 'Recebimento', command: 'Recebi R$ 1.500,00 da ConsultClinic' }
  ];

  return (
    <div className="fixed bottom-20 md:bottom-6 right-4 md:right-6 z-50 flex flex-col items-end pointer-events-none">
      
      {isAiOpen && (
        <div className="w-[calc(100vw-32px)] sm:w-[380px] max-w-[400px] bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden mb-3 flex flex-col h-[460px] sm:h-[500px] pointer-events-auto">
          
          {/* Header */}
          <div className="bg-[#0A2540] text-white p-4 flex items-center justify-between flex-shrink-0">
            <div className="flex items-center gap-2.5">
              <Sparkles className="text-[#008056] fill-[#008056] h-5 w-5" />
              <div>
                <h4 className="font-bold text-sm leading-none">MEDCONTROL AI</h4>
                <span className="text-[10px] text-slate-300 font-medium">Assistente</span>
              </div>
            </div>
            <button 
              type="button"
              onClick={() => setIsAiOpen(false)} 
              className="text-slate-400 hover:text-white p-1.5 rounded-full hover:bg-slate-700/50 transition active:scale-90"
            >
              <X size={18} />
            </button>
          </div>

          {/* Chat History */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-slate-50">
            {chatHistory.map((msg, index) => (
              <div key={index} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] rounded-2xl p-3 text-sm ${
                  msg.sender === 'user' 
                    ? 'bg-[#008056] text-white rounded-tr-sm' 
                    : 'bg-white text-slate-800 border border-slate-200 rounded-tl-sm shadow-sm'
                }`}>
                  {msg.text.split('\n').map((line, i) => (
                    <div key={i}>{line}</div>
                  ))}
                  {msg.timestamp && (
                    <div className={`text-[9px] mt-1 ${msg.sender === 'user' ? 'text-emerald-100' : 'text-slate-400'}`}>
                      {msg.timestamp.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
                    </div>
                  )}
                </div>
              </div>
            ))}
            <div ref={chatEndRef} />
          </div>

          {/* Sugestões */}
          <div className="px-4 py-2.5 bg-slate-50 border-t border-slate-200 flex-shrink-0 overflow-x-auto">
            <div className="flex gap-1.5 min-w-max">
              {quickSuggestions.map((suggestion, index) => (
                <button 
                  key={index}
                  type="button"
                  onClick={() => {
                    setAiCommand(suggestion.command);
                    setTimeout(() => {
                      if (suggestion.command.trim()) {
                        handleSubmitDirect(suggestion.command);
                      }
                    }, 200);
                  }}
                  className="text-[10px] whitespace-nowrap bg-white border border-slate-200 hover:border-[#008056] text-slate-600 hover:text-[#008056] px-2.5 py-1.5 rounded-full transition active:scale-95 shadow-sm"
                >
                  {suggestion.label}
                </button>
              ))}
            </div>
          </div>

          {/* Input */}
          <form onSubmit={handleAiCommandSubmit} className="p-3 bg-white border-t border-slate-200 flex gap-2 flex-shrink-0">
            <div className="relative flex-1">
              <input 
                ref={inputRef}
                type="text" 
                placeholder={isRecording ? '🎤 Gravando...' : 'Digite ou fale...'}
                className="w-full px-3 py-2.5 pr-10 border border-slate-200 rounded-xl text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#008056] focus:border-transparent placeholder-slate-400 font-medium bg-slate-50"
                value={aiCommand}
                onChange={(e) => setAiCommand(e.target.value)}
                disabled={isRecording}
              />
              <button
                type="button"
                onClick={handleVoiceRecording}
                className={`absolute right-1 top-1/2 -translate-y-1/2 p-1.5 rounded-full transition active:scale-90 ${
                  isRecording 
                    ? 'text-red-500 bg-red-50 animate-pulse' 
                    : 'text-slate-400 hover:text-[#008056] hover:bg-emerald-50'
                }`}
              >
                {isRecording ? <MicOff size={18} /> : <Mic size={18} />}
              </button>
            </div>
            <button 
              type="submit" 
              className="bg-[#008056] hover:bg-[#006644] text-white p-2.5 rounded-xl transition active:scale-90 min-w-[44px] disabled:opacity-50"
              disabled={!aiCommand.trim() || isRecording}
            >
              <Send size={18} />
            </button>
          </form>
        </div>
      )}

      {/* Botão FAB */}
      <button 
        type="button"
        onClick={() => setIsAiOpen(!isAiOpen)}
        className={`flex items-center justify-center w-14 h-14 rounded-full text-white shadow-2xl transition-all duration-200 transform active:scale-90 cursor-pointer pointer-events-auto hover:scale-105 ${
          isAiOpen ? 'bg-red-500 hover:bg-red-600' : 'bg-[#008056] hover:bg-[#006644]'
        }`}
        style={{ touchAction: 'manipulation' }}
      >
        {isAiOpen ? <X size={22} /> : <MessageSquare size={22} />}
        {!isAiOpen && (
          <span className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-400 rounded-full animate-pulse" />
        )}
      </button>

    </div>
  );
}