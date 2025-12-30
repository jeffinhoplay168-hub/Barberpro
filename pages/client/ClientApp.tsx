
import React, { useState } from 'react';
import { User, Service, Appointment, AppointmentStatus, BarbershopSettings, Client, Barber, UserRole } from '../../types';
import { Button, Card, Input, Badge } from '../../components/ui';
import { getStyleAdvice } from '../../services/geminiService';
import { Home, Calendar, BrainCircuit, User as UserIcon, LogOut, Scissors, Clock, Check, ChevronRight, ChevronLeft, Sparkles } from 'lucide-react';

interface ClientAppProps {
  user: User;
  clients: Client[];
  setClients: React.Dispatch<React.SetStateAction<Client[]>>;
  services: Service[];
  barbers: Barber[];
  appointments: Appointment[];
  setAppointments: React.Dispatch<React.SetStateAction<Appointment[]>>;
  settings: BarbershopSettings;
  logout: () => void;
}

const ClientApp: React.FC<ClientAppProps> = ({ user, clients, setClients, services, barbers, appointments, setAppointments, settings, logout }) => {
  const [activeTab, setActiveTab] = useState<'home' | 'book' | 'ai' | 'profile'>('home');

  return (
    <div className="min-h-screen bg-dark-950 pb-24 md:pb-0 md:pl-72">
      {/* Sidebar Desktop */}
      <aside className="hidden md:flex flex-col w-72 fixed left-0 top-0 bottom-0 bg-dark-900 border-r border-white/5 p-8">
        <div className="mb-12 flex items-center gap-3 px-2">
          <div className="p-2.5 bg-gold-500 rounded-xl gold-gradient shadow-lg shadow-gold-500/20">
            <Scissors className="text-dark-950" size={24} />
          </div>
          <span className="font-extrabold text-2xl text-white tracking-tighter italic">Barber<span className="text-gold-500 not-italic">PRO</span></span>
        </div>
        
        <nav className="flex flex-col gap-3 flex-1">
          <button 
            onClick={() => setActiveTab('home')} 
            className={`flex items-center gap-4 px-5 py-4 rounded-2xl transition-all ${activeTab === 'home' ? 'bg-gold-500/10 text-gold-500 font-bold border border-gold-500/20' : 'text-zinc-500 hover:text-zinc-300 hover:bg-white/5'}`}
          >
            <Home size={22} /> Início
          </button>
          <button 
            onClick={() => setActiveTab('book')} 
            className={`flex items-center gap-4 px-5 py-4 rounded-2xl transition-all ${activeTab === 'book' ? 'bg-gold-500/10 text-gold-500 font-bold border border-gold-500/20' : 'text-zinc-500 hover:text-zinc-300 hover:bg-white/5'}`}
          >
            <Calendar size={22} /> Agendar
          </button>
          <button 
            onClick={() => setActiveTab('ai')} 
            className={`flex items-center gap-4 px-5 py-4 rounded-2xl transition-all ${activeTab === 'ai' ? 'bg-gold-500/10 text-gold-500 font-bold border border-gold-500/20' : 'text-zinc-500 hover:text-zinc-300 hover:bg-white/5'}`}
          >
            <Sparkles size={22} /> Estilo IA
          </button>
          <button 
            onClick={() => setActiveTab('profile')} 
            className={`flex items-center gap-4 px-5 py-4 rounded-2xl transition-all ${activeTab === 'profile' ? 'bg-gold-500/10 text-gold-500 font-bold border border-gold-500/20' : 'text-zinc-500 hover:text-zinc-300 hover:bg-white/5'}`}
          >
            <UserIcon size={22} /> Perfil
          </button>
        </nav>

        <div className="pt-8 border-t border-white/5">
          <Button variant="ghost" className="w-full justify-start text-zinc-500" onClick={logout}>
            <LogOut size={20} /> Encerrar Sessão
          </Button>
        </div>
      </aside>

      <main className="p-6 md:p-12 max-w-5xl mx-auto">
        {activeTab === 'home' && (
          <div className="space-y-8 animate-in fade-in duration-700 slide-in-from-bottom-4">
             <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
               <div>
                 <p className="text-gold-500 font-bold text-xs uppercase tracking-widest mb-2">Bem-vindo de volta</p>
                 <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight">Olá, {user.name.split(' ')[0]}</h2>
               </div>
               <div className="hidden md:block text-right">
                  <p className="text-zinc-500 text-sm">{new Date().toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' })}</p>
               </div>
             </div>

             <Card className="bg-gradient-to-br from-gold-500/10 to-transparent border-gold-500/10 p-8 overflow-hidden relative group">
                <div className="absolute -right-10 -bottom-10 opacity-5 group-hover:opacity-10 transition-opacity rotate-12">
                   <Scissors size={200} />
                </div>
                <div className="relative z-10">
                  <Badge color="gold">Aviso Especial</Badge>
                  <p className="text-2xl font-bold text-zinc-100 mt-4 leading-relaxed">{settings.promoMessage}</p>
                </div>
             </Card>

             <div className="flex items-center justify-between">
                <h3 className="text-2xl font-black text-white italic tracking-tighter uppercase">Meus Agendamentos</h3>
                <button onClick={() => setActiveTab('book')} className="text-gold-500 text-sm font-bold flex items-center gap-1 hover:underline">Novo agendamento <ChevronRight size={16}/></button>
             </div>

             <div className="grid gap-4">
                {appointments.filter(a => a.clientId === user.id && a.status !== AppointmentStatus.CANCELLED).length === 0 ? (
                  <Card className="text-center py-16 border-dashed border-white/10 flex flex-col items-center">
                    <div className="w-16 h-16 rounded-full bg-dark-800 flex items-center justify-center text-zinc-700 mb-4">
                       <Calendar size={32} />
                    </div>
                    <p className="text-zinc-500 font-medium">Nenhum horário marcado para os próximos dias.</p>
                  </Card>
                ) : (
                  appointments.filter(a => a.clientId === user.id && a.status !== AppointmentStatus.CANCELLED).map(app => (
                    <Card key={app.id} className="flex justify-between items-center group hover:bg-white/5 transition-all">
                      <div className="flex items-center gap-6">
                        <div className="bg-dark-950 h-16 w-16 rounded-2xl flex flex-col items-center justify-center border border-white/5">
                          <span className="text-gold-500 font-black text-lg leading-none">{app.time.split(':')[0]}</span>
                          <span className="text-zinc-500 text-[10px] font-bold uppercase tracking-tighter">H</span>
                        </div>
                        <div>
                          <p className="font-black text-xl text-white italic tracking-tight uppercase">
                            {app.date.split('-').reverse().slice(0,2).join('/')}
                          </p>
                          <p className="text-sm text-zinc-500 flex items-center gap-1">
                             Profissional: <span className="text-zinc-300 font-bold">{barbers.find(b => b.id === app.barberId)?.name}</span>
                          </p>
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-2">
                        <Badge color={app.status === AppointmentStatus.CONFIRMED ? 'green' : 'yellow'}>{app.status}</Badge>
                        <p className="text-xs text-zinc-600 font-mono">{app.id.slice(0,6).toUpperCase()}</p>
                      </div>
                    </Card>
                  ))
                )}
             </div>
          </div>
        )}

        {activeTab === 'book' && (
          <ClientBooking 
            user={user} 
            barbers={barbers}
            appointments={appointments} 
            services={services} 
            setAppointments={setAppointments} 
            settings={settings} 
            onComplete={() => setActiveTab('home')} 
          />
        )}

        {activeTab === 'ai' && (
          <div className="space-y-8 animate-in fade-in duration-500">
             <div>
               <h2 className="text-4xl font-black text-white italic tracking-tighter uppercase mb-2">Consultoria <span className="text-gold-500">IA</span></h2>
               <p className="text-zinc-500">Analise de visagismo e tendências com inteligência artificial.</p>
             </div>
             <AIConsultation />
          </div>
        )}

        {activeTab === 'profile' && (
          <div className="space-y-8 animate-in fade-in duration-500">
             <h2 className="text-4xl font-black text-white italic tracking-tighter uppercase mb-2">Perfil</h2>
             <Card className="relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gold-500/10 blur-3xl rounded-full translate-x-10 -translate-y-10" />
                
                <div className="flex flex-col md:flex-row items-center gap-8 mb-10 relative z-10">
                  <div className="w-28 h-28 rounded-3xl bg-gold-500 p-1 gold-gradient shadow-2xl">
                    <div className="w-full h-full rounded-2xl bg-dark-900 flex items-center justify-center text-gold-500 text-4xl font-black">
                      {user.name.charAt(0)}
                    </div>
                  </div>
                  <div className="text-center md:text-left">
                    <h3 className="text-3xl font-black text-white tracking-tight italic uppercase">{user.name}</h3>
                    <p className="text-zinc-500 font-medium mb-4">{user.email}</p>
                    <div className="flex gap-2 justify-center md:justify-start">
                       <Badge color="gold">Membro Premium</Badge>
                       <Badge color="zinc">Nível 5</Badge>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Button variant="secondary" className="w-full py-4">Editar Informações</Button>
                  <Button variant="outline" className="w-full py-4 text-red-500 border-red-500/20 hover:bg-red-500/10" onClick={logout}>Encerrar Sessão</Button>
                </div>
             </Card>
          </div>
        )}
      </main>

      {/* Bottom Nav Mobile */}
      <nav className="md:hidden fixed bottom-6 left-6 right-6 h-18 glass-card border-white/10 rounded-3xl p-2 z-50 flex justify-around items-center gold-glow">
        <button onClick={() => setActiveTab('home')} className={`p-3 flex flex-col items-center gap-1 transition-all ${activeTab === 'home' ? 'text-gold-500 bg-gold-500/10 rounded-2xl' : 'text-zinc-600'}`}>
          <Home size={22} />
        </button>
        <button onClick={() => setActiveTab('book')} className={`p-3 flex flex-col items-center gap-1 transition-all ${activeTab === 'book' ? 'text-gold-500 bg-gold-500/10 rounded-2xl' : 'text-zinc-600'}`}>
          <Calendar size={22} />
        </button>
        <button onClick={() => setActiveTab('ai')} className={`p-3 flex flex-col items-center gap-1 transition-all ${activeTab === 'ai' ? 'text-gold-500 bg-gold-500/10 rounded-2xl' : 'text-zinc-600'}`}>
          <Sparkles size={22} />
        </button>
        <button onClick={() => setActiveTab('profile')} className={`p-3 flex flex-col items-center gap-1 transition-all ${activeTab === 'profile' ? 'text-gold-500 bg-gold-500/10 rounded-2xl' : 'text-zinc-600'}`}>
          <UserIcon size={22} />
        </button>
      </nav>
    </div>
  );
};

const AIConsultation: React.FC = () => {
  const [query, setQuery] = useState('');
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);

  const handleAsk = async () => {
    if (!query) return;
    setLoading(true);
    const advice = await getStyleAdvice(query);
    setResponse(advice);
    setLoading(false);
  };

  return (
    <Card className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-gold-500/10 flex items-center justify-center text-gold-500">
           <BrainCircuit size={24} />
        </div>
        <div>
           <h4 className="font-bold text-white">Especialista Virtual</h4>
           <p className="text-xs text-zinc-500">Consultoria baseada em tendências globais</p>
        </div>
      </div>
      
      <div className="space-y-4">
        <Input 
          value={query} 
          onChange={e => setQuery(e.target.value)} 
          placeholder="Ex: Que tipo de barba combina com cabelo médio?" 
        />
        <Button onClick={handleAsk} disabled={loading} className="w-full h-14">
          {loading ? (
             <div className="flex items-center gap-2">
               <div className="w-4 h-4 border-2 border-dark-900 border-t-transparent rounded-full animate-spin" />
               Consultando Estilista...
             </div>
          ) : 'Iniciar Consultoria Virtual'}
        </Button>
      </div>

      {response && (
        <div className="mt-6 p-6 bg-dark-950/50 rounded-2xl border border-gold-500/20 text-zinc-300 italic animate-in zoom-in duration-500">
          <div className="flex items-center gap-2 mb-4 text-gold-500 font-black text-xs uppercase tracking-tighter">
            <Sparkles size={14} /> Resposta do Consultor
          </div>
          <p className="leading-relaxed">"{response}"</p>
        </div>
      )}
    </Card>
  );
};

const ClientBooking: React.FC<any> = ({ user, barbers, services, setAppointments, settings, onComplete }) => {
  const [step, setStep] = useState(1);
  const [selectedBarber, setSelectedBarber] = useState<string>('');
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedTime, setSelectedTime] = useState<string>('');

  const handleBooking = () => {
    if (!selectedBarber || selectedServices.length === 0 || !selectedDate || !selectedTime) return;

    const newApp: Appointment = {
      id: Math.random().toString(36).substr(2, 9),
      clientId: user.id,
      clientName: user.name,
      barberId: selectedBarber,
      serviceIds: selectedServices,
      date: selectedDate,
      time: selectedTime,
      status: AppointmentStatus.PENDING,
      isCommissionPaid: false
    };
    setAppointments((prev: any) => [...prev, newApp]);
    onComplete();
  };

  const toggleService = (id: string) => {
    setSelectedServices(prev => 
      prev.includes(id) ? prev.filter(sId => sId !== id) : [...prev, id]
    );
  };

  return (
    <div className="animate-in fade-in slide-in-from-right-8 duration-700 space-y-8">
      <div className="flex justify-between items-center bg-dark-900/50 p-6 rounded-3xl border border-white/5">
         <h3 className="text-3xl font-black text-white italic tracking-tighter uppercase">Agendamento</h3>
         <div className="flex gap-1.5">
            {[1, 2, 3].map(i => (
              <div key={i} className={`h-2 w-8 rounded-full transition-all duration-500 ${step >= i ? 'bg-gold-500 gold-glow' : 'bg-dark-700'}`} />
            ))}
         </div>
      </div>

      {step === 1 && (
        <div className="space-y-6 animate-in fade-in slide-in-from-right-4">
          <div className="flex items-center gap-3">
            <Badge color="gold">Etapa 01</Badge>
            <h4 className="text-2xl font-black text-white uppercase italic tracking-tighter">Escolha do Artista</h4>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {barbers.map((b: Barber) => (
              <Card 
                key={b.id} 
                className={`cursor-pointer border-2 transition-all p-5 hover:scale-[1.01] ${selectedBarber === b.id ? 'border-gold-500 bg-gold-500/10' : 'border-white/5 opacity-60 hover:opacity-100'}`}
                onClick={() => setSelectedBarber(b.id)}
              >
                <div className="flex items-center gap-4">
                  <div className="w-20 h-20 rounded-2xl shadow-2xl border-2 border-dark-950 flex items-center justify-center text-white font-black text-2xl" style={{ backgroundColor: b.color }}>
                    {b.name.charAt(0)}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-black text-xl text-white italic tracking-tight uppercase">{b.name}</h4>
                    <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold mt-1">
                      {b.role === UserRole.CHIEF_BARBER ? 'Master Barber' : 'Barbeiro Profissional'}
                    </p>
                  </div>
                  {selectedBarber === b.id && (
                    <div className="w-8 h-8 rounded-full bg-gold-500 flex items-center justify-center text-dark-950">
                      <Check size={20} />
                    </div>
                  )}
                </div>
              </Card>
            ))}
          </div>
          
          <div className="pt-6">
            <Button 
              disabled={!selectedBarber} 
              onClick={() => setStep(2)} 
              className="w-full h-16 text-xl"
            >
              Próximo Passo <ChevronRight size={24} />
            </Button>
          </div>
        </div>
      )}
      
      {step === 2 && (
        <div className="space-y-6 animate-in fade-in slide-in-from-right-4">
           <div className="flex items-center gap-3">
            <Badge color="gold">Etapa 02</Badge>
            <h4 className="text-2xl font-black text-white uppercase italic tracking-tighter">Menu de Serviços</h4>
          </div>
           
           <div className="grid gap-3">
             {services.map((s:any) => {
               const isSelected = selectedServices.includes(s.id);
               return (
                <Card 
                  key={s.id} 
                  className={`flex justify-between items-center cursor-pointer border-2 transition-all px-6 py-6 ${isSelected ? 'border-gold-500 bg-gold-500/5' : 'border-white/5 opacity-80'}`} 
                  onClick={() => toggleService(s.id)}
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-all ${isSelected ? 'bg-gold-500 border-gold-500' : 'border-dark-600'}`}>
                      {isSelected && <Check size={14} className="text-dark-950 font-black" />}
                    </div>
                    <div>
                      <p className="font-black text-lg text-white italic tracking-tight uppercase">{s.name}</p>
                      <p className="text-xs text-zinc-500 font-bold uppercase tracking-widest">{s.durationMinutes} minutos de serviço</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-gold-500 font-black text-xl italic">R$ {s.price.toFixed(2)}</span>
                  </div>
                </Card>
               )
             })}
           </div>

           <div className="flex gap-4 mt-8">
             <Button variant="secondary" onClick={() => setStep(1)} className="flex-1 h-14">
               <ChevronLeft size={20} /> Voltar
             </Button>
             <Button disabled={selectedServices.length === 0} onClick={() => setStep(3)} className="flex-1 h-14">
               Prosseguir <ChevronRight size={20} />
             </Button>
           </div>
        </div>
      )}

      {step === 3 && (
        <div className="space-y-8 animate-in fade-in slide-in-from-right-4">
          <div className="flex items-center gap-3">
            <Badge color="gold">Etapa 03</Badge>
            <h4 className="text-2xl font-black text-white uppercase italic tracking-tighter">Tempo & Data</h4>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <Input 
                type="date" 
                label="Data Reservada" 
                value={selectedDate} 
                onChange={(e) => setSelectedDate(e.target.value)} 
                min={new Date().toISOString().split('T')[0]}
              />
            </div>
            
            <div className="space-y-4">
              <label className="text-xs font-black uppercase tracking-widest text-zinc-500 px-1">Horário</label>
              <div className="grid grid-cols-2 gap-2">
                {['09:00', '10:00', '11:00', '14:00', '15:00', '16:00', '17:00', '18:00'].map(t => (
                  <button 
                    key={t}
                    onClick={() => setSelectedTime(t)}
                    className={`py-4 rounded-2xl border-2 text-sm font-black transition-all ${selectedTime === t ? 'border-gold-500 bg-gold-500/20 text-gold-500 gold-glow' : 'border-white/5 text-zinc-600 hover:border-white/10'}`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Resumo Final */}
          {(selectedDate || selectedTime || selectedBarber) && (
            <Card className="bg-dark-950 border-dashed border-white/10 p-8">
               <h5 className="text-[10px] font-black text-zinc-600 uppercase tracking-widest mb-6 border-b border-white/5 pb-2">Confirmação de Reserva</h5>
               <div className="space-y-4">
                 <div className="flex justify-between items-center">
                   <span className="text-zinc-500 font-bold uppercase text-xs">Artista Responsável</span>
                   <span className="text-white font-black italic uppercase">{barbers.find(b => b.id === selectedBarber)?.name || '---'}</span>
                 </div>
                 <div className="flex justify-between items-center">
                   <span className="text-zinc-500 font-bold uppercase text-xs">Data & Hora</span>
                   <span className="text-white font-black italic uppercase">{selectedDate ? selectedDate.split('-').reverse().join('/') : '--'} @ {selectedTime || '--'}</span>
                 </div>
                 <div className="flex justify-between items-center border-t border-white/5 pt-4 mt-4">
                   <span className="text-gold-500 font-black uppercase text-sm">Investimento Total</span>
                   <span className="text-gold-500 font-black text-2xl italic">
                     R$ {services.filter(s => selectedServices.includes(s.id)).reduce((acc, s) => acc + s.price, 0).toFixed(2)}
                   </span>
                 </div>
               </div>
            </Card>
          )}

          <div className="flex gap-4">
             <Button variant="secondary" onClick={() => setStep(2)} className="flex-1 h-14">
               Voltar
             </Button>
             <Button disabled={!selectedDate || !selectedTime} onClick={handleBooking} className="flex-1 h-14">
               Finalizar Agendamento
             </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ClientApp;
