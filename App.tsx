
import React, { useState, useEffect } from 'react';
import { UserRole, User, Appointment, Service, BarbershopSettings, Client, Barber } from './types';
import { INITIAL_SERVICES, MOCK_APPOINTMENTS, INITIAL_SETTINGS, MOCK_CLIENTS, MOCK_BARBERS } from './constants';
import Landing from './pages/Landing';
import ClientApp from './pages/client/ClientApp';
import AdminApp from './pages/admin/AdminApp';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [barbers, setBarbers] = useState<Barber[]>(() => {
    const saved = localStorage.getItem('barbers');
    return saved ? JSON.parse(saved) : MOCK_BARBERS;
  });

  const [appointments, setAppointments] = useState<Appointment[]>(() => {
    const saved = localStorage.getItem('appointments');
    return saved ? JSON.parse(saved) : MOCK_APPOINTMENTS;
  });

  const [services, setServices] = useState<Service[]>(() => {
    const saved = localStorage.getItem('services');
    return saved ? JSON.parse(saved) : INITIAL_SERVICES;
  });

  const [clients, setClients] = useState<Client[]>(() => {
    const saved = localStorage.getItem('clients');
    return saved ? JSON.parse(saved) : MOCK_CLIENTS;
  });

  const [settings, setSettings] = useState<BarbershopSettings>(() => {
    const saved = localStorage.getItem('settings');
    return saved ? JSON.parse(saved) : INITIAL_SETTINGS;
  });

  useEffect(() => {
    localStorage.setItem('appointments', JSON.stringify(appointments));
    localStorage.setItem('services', JSON.stringify(services));
    localStorage.setItem('clients', JSON.stringify(clients));
    localStorage.setItem('settings', JSON.stringify(settings));
    localStorage.setItem('barbers', JSON.stringify(barbers));
  }, [appointments, services, clients, settings, barbers]);

  const handleLogin = (role: UserRole, data?: any) => {
    if (!data) return;
    const { email, password, name, phone, isRegister, isGoogle } = data;

    if (role === UserRole.CLIENT) {
      if (isGoogle) {
        let client = clients.find(c => c.email.toLowerCase() === email.toLowerCase());
        if (!client) {
          client = { id: `c_goog_${Date.now()}`, name: name || 'Cliente Google', email, phone: '', technicalNotes: [] };
          setClients(prev => [...prev, client!]);
        }
        setUser({ id: client.id, name: client.name, role: UserRole.CLIENT, email: client.email });
        return;
      }

      if (isRegister) {
        const exists = clients.some(c => c.email.toLowerCase() === email.toLowerCase());
        if (exists) { alert("Este e-mail já está cadastrado como cliente!"); return; }
        const newClient: Client = { id: `c${Date.now()}`, name, email, phone, password, notes: '' };
        setClients(prev => [...prev, newClient]);
        setUser({ id: newClient.id, name: newClient.name, role: UserRole.CLIENT, email: newClient.email });
      } else {
        const client = clients.find(c => c.email.toLowerCase() === email.toLowerCase() && c.password === password);
        if (client) setUser({ id: client.id, name: client.name, role: UserRole.CLIENT, email: client.email });
        else alert("E-mail ou senha de cliente inválidos.");
      }
    } else {
      if (isGoogle) {
        let barber = barbers.find(b => b.email.toLowerCase() === email.toLowerCase());
        if (!barber) {
          const colors = ['#f59e0b', '#3b82f6', '#10b981', '#8b5cf6', '#ec4899', '#f43f5e'];
          barber = { 
            id: `b_goog_${Date.now()}`, 
            name: name || 'Barbeiro Google', 
            email, 
            role: UserRole.BARBER, 
            commission: 50, 
            color: colors[Math.floor(Math.random() * colors.length)] 
          };
          setBarbers(prev => [...prev, barber!]);
        }
        setUser({ id: barber.id, name: barber.name, role: barber.role, email: barber.email });
        return;
      }

      if (isRegister) {
        const exists = barbers.some(b => b.email.toLowerCase() === email.toLowerCase());
        if (exists) { alert("Este e-mail já está cadastrado como profissional!"); return; }
        
        const colors = ['#f59e0b', '#3b82f6', '#10b981', '#8b5cf6', '#ec4899', '#f43f5e'];
        const randomColor = colors[Math.floor(Math.random() * colors.length)];
        
        const newBarber: Barber = { 
          id: `b${Date.now()}`, 
          name, 
          email, 
          password, 
          role: UserRole.BARBER, 
          commission: 50, 
          color: randomColor 
        };
        
        setBarbers(prev => [...prev, newBarber]);
        setUser({ id: newBarber.id, name: newBarber.name, role: newBarber.role, email: newBarber.email });
      } else {
        const barber = barbers.find(b => b.email.toLowerCase() === email.toLowerCase() && b.password === password);
        if (barber) {
          setUser({ id: barber.id, name: barber.name, role: barber.role, email: barber.email });
        } else {
          alert("Credenciais profissionais incorretas.");
        }
      }
    }
  };

  const handleResetPassword = (role: UserRole, email: string, newPass: string): boolean => {
    if (role === UserRole.CLIENT) {
      const idx = clients.findIndex(c => c.email.toLowerCase() === email.toLowerCase());
      if (idx !== -1) {
        const newClients = [...clients];
        newClients[idx] = { ...newClients[idx], password: newPass };
        setClients(newClients);
        return true;
      }
    } else {
      const idx = barbers.findIndex(b => b.email.toLowerCase() === email.toLowerCase());
      if (idx !== -1) {
        const newBarbers = [...barbers];
        newBarbers[idx] = { ...newBarbers[idx], password: newPass };
        setBarbers(newBarbers);
        return true;
      }
    }
    return false;
  };

  return (
    <>
      {!user ? (
        <Landing onLogin={handleLogin} onResetPassword={handleResetPassword} />
      ) : user.role === UserRole.CLIENT ? (
        <ClientApp 
          user={user} 
          clients={clients} setClients={setClients} 
          services={services} barbers={barbers}
          appointments={appointments} setAppointments={setAppointments}
          settings={settings} logout={() => setUser(null)}
        />
      ) : (
        <AdminApp 
          user={user} barbers={barbers} setBarbers={setBarbers}
          services={services} setServices={setServices}
          clients={clients} setClients={setClients}
          appointments={appointments} setAppointments={setAppointments}
          settings={settings} setSettings={setSettings}
          logout={() => setUser(null)}
        />
      )}
    </>
  );
};

export default App;
