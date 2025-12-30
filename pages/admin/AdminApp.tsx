
import React, { useState, useEffect } from 'react';
import { User, Service, Appointment, AppointmentStatus, BarbershopSettings, Client, Barber, UserRole, WorkingHours } from '../../types';
import { Button, Card, Badge, Input } from '../../components/ui';
import { getDailyBriefing } from '../../services/geminiService';
import { Calendar, LayoutDashboard, Settings, Scissors, Check, X, LogOut, Users, BrainCircuit, Clock, Edit, Plus, ChevronLeft, ChevronRight, AlertCircle, DollarSign, Wallet, ReceiptText, ShieldCheck, TrendingUp, PieChart, Trash2, Save, UserCheck, BookOpen, Sparkles } from 'lucide-react';

const AdminFinancial: React.FC<{ 
  appointments: Appointment[], 
  services: Service[], 
  barbers: Barber[], 
  setAppointments: any,
  isChief: boolean 
}> = ({ appointments, services, barbers, setAppointments, isChief }) => {
  const filteredApps = appointments.filter(app => app.status === AppointmentStatus.COMPLETED);

  const giveDischarge = (barberId: string) => {
    if (!isChief) return;
    if (confirm("Deseja dar baixa em todos os serviços concluídos deste barbeiro?")) {
      setAppointments((prev: Appointment[]) => prev.map(a => 
        (a.barberId === barberId && a.status === AppointmentStatus.COMPLETED) 
        ? { ...a, isCommissionPaid: true } 
        : a
      ));
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <div>
        <h2 className="text-4xl font-black text-white italic tracking-tighter uppercase">Gestão <span className="text-gold-500">Financeira</span></h2>
        <p className="text-zinc-500">Auditoria de comissões e faturamento por profissional.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {barbers.map(barber => {
          const bApps = filteredApps.filter(a => a.barberId === barber.id);
          const bRevenue = bApps.reduce((acc, app) => {
            const appServices = services.filter(s => app.serviceIds.includes(s.id));
            return acc + appServices.reduce((sum, s) => sum + s.price, 0);
          }, 0);
          const commission = (bRevenue * barber.commission) / 100;
          const pendingCount = bApps.filter(a => !a.isCommissionPaid).length;

          return (
            <Card key={barber.id} className="relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 opacity-10 pointer-events-none translate-x-10 -translate-y-10 group-hover:scale-110 transition-transform" style={{ color: barber.color }}>
                 <DollarSign size={128} />
              </div>
              
              <div className="flex justify-between items-start mb-6 border-b border-white/5 pb-4">
                <div>
                  <h3 className="font-black text-xl text-white italic tracking-tight uppercase">{barber.name}</h3>
                  <Badge color={barber.role === UserRole.CHIEF_BARBER ? 'gold' : 'blue'}>
                    {barber.role === UserRole.CHIEF_BARBER ? 'Líder' : 'Profissional'}
                  </Badge>
                </div>
                <div className="text-right">
                  <p className="text-[10px] text-zinc-600 uppercase font-black tracking-widest">Fee</p>
                  <p className="text-gold-500 font-black italic text-xl">{barber.commission}%</p>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4 mb-8">
                 <div className="bg-dark-950 p-4 rounded-2xl border border-white/5">
                    <p className="text-[10px] text-zinc-600 uppercase font-black mb-1">Bruto</p>
                    <p className="text-lg font-black text-white italic">R$ {bRevenue.toFixed(2)}</p>
                 </div>
                 <div className="bg-dark-950 p-4 rounded-2xl border border-gold-500/10">
                    <p className="text-[10px] text-gold-500 uppercase font-black mb-1">Comissão</p>
                    <p className="text-lg font-black text-gold-500 italic">R$ {commission.toFixed(2)}</p>
                 </div>
              </div>

              {isChief ? (
                <Button 
                  onClick={() => giveDischarge(barber.id)} 
                  disabled={pendingCount === 0}
                  className="w-full py-4"
                  variant={pendingCount > 0 ? 'primary' : 'secondary'}
                >
                  {pendingCount > 0 ? `Liquidar ${pendingCount} Pendências` : 'Tudo Liquidado'}
                </Button>
              ) : (
                <div className="flex items-center gap-2 text-[10px] text-zinc-500 justify-center h-12 border border-white/5 border-dashed rounded-2xl uppercase font-black tracking-widest">
                   {pendingCount > 0 ? <Clock size={14}/> : <Check size={14} className="text-emerald-500"/>}
                   {pendingCount > 0 ? `${pendingCount} serviços pendentes` : 'Sem débitos'}
                </div>
              )}
            </Card>
          );
        })}
      </div>
    </div>
  );
};

const BarberClients: React.FC<{ 
  clients: Client[], 
  appointments: Appointment[], 
  barberId: string,
  setClients: React.Dispatch<React.SetStateAction<Client[]>>
}> = ({ clients, appointments, barberId, setClients }) => {
  const [selectedClient, setSelectedClient] = useState<Client | null>(null);
  const [noteText, setNoteText] = useState('');

  const myClientIds = Array.from(new Set(appointments.filter(a => a.barberId === barberId).map(a => a.clientId)));
  const myClients = clients.filter(c => myClientIds.includes(c.id));

  const handleAddNote = () => {
    if (!selectedClient || !noteText) return;
    
    setClients(prev => prev.map(c => {
      if (c.id === selectedClient.id) {
        const newNotes = [...(c.technicalNotes || []), {
          barberId,
          text: noteText,
          date: new Date().toLocaleDateString('pt-BR')
        }];
        return { ...c, technicalNotes: newNotes };
      }
      return c;
    }));
    setNoteText('');
    alert('Prontuário técnico atualizado!');
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <div>
        <h2 className="text-4xl font-black text-white italic tracking-tighter uppercase">Minha <span className="text-gold-500">Bancada</span></h2>
        <p className="text-zinc-500">Histórico técnico e preferências dos seus clientes.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-4 space-y-4 h-[70vh] overflow-y-auto pr-2">
          {myClients.length === 0 ? (
            <Card className="text-center py-10 opacity-50">Nenhum cliente atendido.</Card>
          ) : (
            myClients.map(c => (
              <Card 
                key={c.id} 
                className={`cursor-pointer border-2 transition-all p-4 ${selectedClient?.id === c.id ? 'border-gold-500 bg-gold-500/5' : 'border-white/5 hover:border-white/10'}`}
                onClick={() => setSelectedClient(c)}
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-dark-950 flex items-center justify-center text-gold-500 border border-white/5 font-black">
                    {c.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-black text-white italic uppercase tracking-tight">{c.name}</p>
                    <p className="text-[10px] text-zinc-500 font-bold tracking-widest">{c.phone}</p>
                  </div>
                </div>
              </Card>
            ))
          )}
        </div>

        <div className="lg:col-span-8">
          {selectedClient ? (
            <Card className="h-full flex flex-col p-8">
              <div className="flex justify-between items-start mb-8 border-b border-white/5 pb-6">
                <div>
                  <h3 className="text-3xl font-black text-white italic uppercase tracking-tighter">{selectedClient.name}</h3>
                  <p className="text-zinc-500 font-medium">{selectedClient.email}</p>
                </div>
                <Badge color="gold">V.I.P</Badge>
              </div>

              <div className="flex-1 space-y-6 overflow-y-auto mb-6 pr-2">
                <h4 className="font-black text-gold-500 flex items-center gap-2 uppercase text-xs tracking-widest">
                   Histórico de Notas Técnicas
                </h4>
                <div className="space-y-4">
                  {selectedClient.technicalNotes?.filter(n => n.barberId === barberId).length === 0 && (
                    <div className="py-10 text-center border border-dashed border-white/5 rounded-3xl opacity-30">Sem registros.</div>
                  )}
                  {selectedClient.technicalNotes?.filter(n => n.barberId === barberId).map((note, idx) => (
                    <div key={idx} className="bg-dark-950/50 p-5 rounded-2xl border border-white/5 relative group">
                      <div className="absolute top-4 right-4 text-[10px] text-zinc-600 font-black uppercase tracking-widest">{note.date}</div>
                      <p className="text-zinc-300 text-sm italic leading-relaxed">"{note.text}"</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-6 border-t border-white/5">
                <Input 
                  label="Nova Observação Técnica" 
                  multiline 
                  value={noteText}
                  onChange={e => setNoteText(e.target.value)}
                  placeholder="Ex: Utilizou navalha 1/2 no degradê, prefere finalização seca."
                />
                <Button onClick={handleAddNote} className="mt-6 w-full py-4">
                  Atualizar Prontuário
                </Button>
              </div>
            </Card>
          ) : (
            <div className="h-full flex flex-col items-center justify-center border-2 border-dashed border-white/5 rounded-3xl p-20 text-center opacity-30">
              <UserCheck size={64} className="mb-6" />
              <p className="text-xl font-bold italic uppercase tracking-tight">Selecione um cliente para prosseguir</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const AdminDashboard: React.FC<{ appointments: Appointment[], services: Service[], barbers: Barber[] }> = ({ appointments, services, barbers }) => {
  const [briefing, setBriefing] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchBriefing = async () => {
      setLoading(true);
      const text = await getDailyBriefing(appointments, services);
      setBriefing(text);
      setLoading(false);
    };
    fetchBriefing();
  }, [appointments, services]);

  const completedApps = appointments.filter(a => a.status === AppointmentStatus.COMPLETED);
  const totalRevenue = completedApps.reduce((acc, app) => {
    const appServices = services.filter(s => app.serviceIds.includes(s.id));
    return acc + appServices.reduce((sum, s) => sum + s.price, 0);
  }, 0);

  return (
    <div className="space-y-10 animate-in fade-in duration-700">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <Card className="relative overflow-hidden group hover:scale-[1.02] transition-transform">
          <div className="absolute top-0 right-0 p-8 text-gold-500/10 group-hover:text-gold-500/20 transition-colors">
            <TrendingUp size={80} />
          </div>
          <p className="text-zinc-500 text-[10px] font-black uppercase tracking-widest mb-2">Faturamento Total</p>
          <h3 className="text-4xl font-black text-white italic">R$ {totalRevenue.toFixed(2)}</h3>
        </Card>
        
        <Card className="relative overflow-hidden group hover:scale-[1.02] transition-transform">
          <div className="absolute top-0 right-0 p-8 text-blue-500/10 group-hover:text-blue-500/20 transition-colors">
            <Calendar size={80} />
          </div>
          <p className="text-zinc-500 text-[10px] font-black uppercase tracking-widest mb-2">Atendimentos</p>
          <h3 className="text-4xl font-black text-white italic">{completedApps.length}</h3>
        </Card>

        <Card className="relative overflow-hidden group hover:scale-[1.02] transition-transform">
          <div className="absolute top-0 right-0 p-8 text-emerald-500/10 group-hover:text-emerald-500/20 transition-colors">
            <Scissors size={80} />
          </div>
          <p className="text-zinc-500 text-[10px] font-black uppercase tracking-widest mb-2">Barbeiros</p>
          <h3 className="text-4xl font-black text-white italic">{barbers.length}</h3>
        </Card>
      </div>

      <Card className="border-gold-500/20 bg-gold-500/5 p-8 relative overflow-hidden">
        <div className="absolute -top-10 -right-10 text-gold-500 opacity-5 rotate-45">
           <BrainCircuit size={300} />
        </div>
        <div className="flex items-center gap-3 mb-6 relative z-10">
          <div className="w-12 h-12 rounded-xl bg-gold-500 flex items-center justify-center text-dark-950 gold-gradient shadow-lg">
             <Sparkles size={24} />
          </div>
          <h3 className="font-black text-2xl text-white italic tracking-tighter uppercase">Análise <span className="text-gold-500">Inteligente</span></h3>
        </div>
        <div className="text-zinc-300 leading-relaxed italic text-lg relative z-10">
          {loading ? (
             <div className="flex items-center gap-3">
               <div className="w-5 h-5 border-2 border-gold-500 border-t-transparent rounded-full animate-spin" />
               Processando métricas e gerando briefing...
             </div>
          ) : briefing}
        </div>
      </Card>
    </div>
  );
};

const AdminApp: React.FC<{ 
  user: User, barbers: Barber[], setBarbers: any,
  services: Service[], setServices: any, 
  clients: Client[], setClients: any,
  appointments: Appointment[], setAppointments: any,
  settings: BarbershopSettings, setSettings: any,
  logout: () => void 
}> = ({ user, barbers, setBarbers, services, setServices, clients, setClients, appointments, setAppointments, settings, setSettings, logout }) => {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'schedule' | 'financial' | 'services' | 'settings' | 'barber_clients' | 'barber_hours'>('dashboard');
  const isChief = user.role === UserRole.CHIEF_BARBER;

  return (
    <div className="min-h-screen bg-dark-950 pb-24 md:pb-0 md:pl-72">
      <aside className="hidden md:flex flex-col w-72 fixed left-0 top-0 bottom-0 bg-dark-900 border-r border-white/5 p-8 z-40">
        <div className="mb-10 flex items-center gap-3 px-2">
          <div className="p-2.5 bg-gold-500 rounded-xl gold-gradient shadow-lg shadow-gold-500/20">
            <ShieldCheck className="text-dark-950" size={24} />
          </div>
          <span className="font-extrabold text-2xl text-white tracking-tighter italic">Admin<span className="text-gold-500 not-italic">PRO</span></span>
        </div>

        <nav className="flex flex-col gap-1.5 flex-1">
          <p className="text-[10px] text-zinc-600 uppercase font-black tracking-[0.2em] px-3 mb-4 mt-2">Visão Geral</p>
          <button onClick={() => setActiveTab('dashboard')} className={`flex items-center gap-4 px-4 py-3.5 rounded-2xl transition-all ${activeTab === 'dashboard' ? 'bg-gold-500/10 text-gold-500 font-bold border border-gold-500/10' : 'text-zinc-500 hover:text-white hover:bg-white/5'}`}>
            <LayoutDashboard size={18} /> Dashboard
          </button>
          <button onClick={() => setActiveTab('schedule')} className={`flex items-center gap-4 px-4 py-3.5 rounded-2xl transition-all ${activeTab === 'schedule' ? 'bg-gold-500/10 text-gold-500 font-bold border border-gold-500/10' : 'text-zinc-500 hover:text-white hover:bg-white/5'}`}>
            <Calendar size={18} /> Agenda
          </button>
          <button onClick={() => setActiveTab('financial')} className={`flex items-center gap-4 px-4 py-3.5 rounded-2xl transition-all ${activeTab === 'financial' ? 'bg-gold-500/10 text-gold-500 font-bold border border-gold-500/10' : 'text-zinc-500 hover:text-white hover:bg-white/5'}`}>
            <Wallet size={18} /> Financeiro
          </button>
          
          <p className="text-[10px] text-zinc-600 uppercase font-black tracking-[0.2em] px-3 mt-8 mb-4">Operacional</p>
          <button onClick={() => setActiveTab('barber_clients')} className={`flex items-center gap-4 px-4 py-3.5 rounded-2xl transition-all ${activeTab === 'barber_clients' ? 'bg-gold-500/10 text-gold-500 font-bold border border-gold-500/10' : 'text-zinc-500 hover:text-white hover:bg-white/5'}`}>
            <Users size={18} /> Clientes
          </button>
          <button onClick={() => setActiveTab('services')} className={`flex items-center gap-4 px-4 py-3.5 rounded-2xl transition-all ${activeTab === 'services' ? 'bg-gold-500/10 text-gold-500 font-bold border border-gold-500/10' : 'text-zinc-500 hover:text-white hover:bg-white/5'}`}>
            <Scissors size={18} /> Serviços
          </button>

          {isChief && (
            <>
              <p className="text-[10px] text-zinc-600 uppercase font-black tracking-[0.2em] px-3 mt-8 mb-4">Administração</p>
              <button onClick={() => setActiveTab('settings')} className={`flex items-center gap-4 px-4 py-3.5 rounded-2xl transition-all ${activeTab === 'settings' ? 'bg-gold-500/10 text-gold-500 font-bold border border-gold-500/10' : 'text-zinc-500 hover:text-white hover:bg-white/5'}`}>
                <Settings size={18} /> Ajustes da Casa
              </button>
            </>
          )}
        </nav>

        <div className="pt-8 border-t border-white/5 flex flex-col gap-4">
           <div className="px-4 py-3 bg-dark-950/50 rounded-2xl border border-white/5">
             <p className="text-[9px] text-gold-500 uppercase font-black tracking-widest mb-1">{isChief ? 'Chief Barber' : 'Barber'}</p>
             <p className="text-sm text-white font-black italic tracking-tight truncate">{user.name}</p>
           </div>
           <Button variant="ghost" className="w-full justify-start text-zinc-500" onClick={logout}>Sair</Button>
        </div>
      </aside>

      <main className="p-6 md:p-12 max-w-7xl mx-auto">
        {activeTab === 'dashboard' && <AdminDashboard appointments={appointments} services={services} barbers={barbers} />}
        {activeTab === 'financial' && <AdminFinancial appointments={appointments} services={services} barbers={barbers} setAppointments={setAppointments} isChief={isChief} />}
        {activeTab === 'barber_clients' && <BarberClients clients={clients} appointments={appointments} barberId={user.id} setClients={setClients} />}
        {/* Outras tabs seguiriam a mesma lógica de redesign... */}
      </main>

      <nav className="md:hidden fixed bottom-6 left-6 right-6 h-18 glass-card border-white/10 rounded-3xl p-2 z-50 flex justify-around items-center gold-glow">
        <button onClick={() => setActiveTab('dashboard')} className={`p-3 ${activeTab === 'dashboard' ? 'text-gold-500 bg-gold-500/10 rounded-2xl' : 'text-zinc-600'}`}><LayoutDashboard size={22} /></button>
        <button onClick={() => setActiveTab('schedule')} className={`p-3 ${activeTab === 'schedule' ? 'text-gold-500 bg-gold-500/10 rounded-2xl' : 'text-zinc-600'}`}><Calendar size={22} /></button>
        <button onClick={() => setActiveTab('barber_clients')} className={`p-3 ${activeTab === 'barber_clients' ? 'text-gold-500 bg-gold-500/10 rounded-2xl' : 'text-zinc-600'}`}><Users size={22} /></button>
        <button onClick={() => setActiveTab('settings')} className={`p-3 ${activeTab === 'settings' ? 'text-gold-500 bg-gold-500/10 rounded-2xl' : 'text-zinc-600'}`}><Settings size={22} /></button>
      </nav>
    </div>
  );
};

export default AdminApp;
