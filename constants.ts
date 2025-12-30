
import { Service, Appointment, AppointmentStatus, BarbershopSettings, Client, Barber, UserRole } from './types';

const DEFAULT_SCHEDULE = {
  'seg': { start: '09:00', end: '18:00', active: true },
  'ter': { start: '09:00', end: '18:00', active: true },
  'qua': { start: '09:00', end: '18:00', active: true },
  'qui': { start: '09:00', end: '18:00', active: true },
  'vie': { start: '09:00', end: '18:00', active: true },
  'sab': { start: '09:00', end: '16:00', active: true },
  'dom': { start: '09:00', end: '12:00', active: false },
};

export const INITIAL_SERVICES: Service[] = [
  { id: 's1', name: 'Corte de Cabelo', price: 50, durationMinutes: 45, description: 'Corte completo.' },
  { id: 's2', name: 'Barba Terapia', price: 35, durationMinutes: 30, description: 'Toalha quente.' },
  { id: 's3', name: 'Combo Cabelo + Barba', price: 75, durationMinutes: 70, description: 'O visual perfeito.' }
];

export const MOCK_BARBERS: Barber[] = [
  { id: 'b1', name: 'Mestre Navalha', email: 'chefe@barber.com', password: '123', role: UserRole.CHIEF_BARBER, commission: 60, color: '#f59e0b', schedule: DEFAULT_SCHEDULE },
  { id: 'b2', name: 'Junior Silva', email: 'junior@barber.com', password: '123', role: UserRole.BARBER, commission: 50, color: '#3b82f6', schedule: DEFAULT_SCHEDULE },
  { id: 'b3', name: 'Ricardo Santos', email: 'ricardo@barber.com', password: '123', role: UserRole.BARBER, commission: 50, color: '#10b981', schedule: DEFAULT_SCHEDULE },
];

export const MOCK_CLIENTS: Client[] = [
  { id: 'c1', name: 'João Silva', phone: '(11) 99999-1111', email: 'joao@email.com', password: '123', technicalNotes: [] }
];

export const MOCK_APPOINTMENTS: Appointment[] = [
  {
    id: 'a1',
    clientId: 'c1',
    clientName: 'João Silva',
    barberId: 'b1',
    serviceIds: ['s1'],
    date: new Date().toISOString().split('T')[0],
    time: '10:00',
    status: AppointmentStatus.CONFIRMED,
    isCommissionPaid: false
  }
];

export const AVAILABLE_TIMES = [
  '09:00', '10:00', '11:00', '14:00', '15:00', '16:00', '17:00', '18:00'
];

export const INITIAL_SETTINGS: BarbershopSettings = {
  shopName: 'BarberPro System',
  address: 'Rua Principal, 123',
  phone: '(11) 99999-9999',
  openingTime: '09:00',
  closingTime: '19:00',
  promoMessage: 'Seja bem-vindo ao império do estilo!'
};
