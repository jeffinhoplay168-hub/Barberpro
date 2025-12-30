
export enum UserRole {
  GUEST = 'GUEST',
  CLIENT = 'CLIENT',
  BARBER = 'BARBER',
  CHIEF_BARBER = 'CHIEF_BARBER'
}

export enum AppointmentStatus {
  PENDING = 'PENDING',
  CONFIRMED = 'CONFIRMED',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED'
}

export interface Service {
  id: string;
  name: string;
  price: number;
  durationMinutes: number;
  description: string;
}

export interface ClientNote {
  barberId: string;
  text: string;
  date: string;
}

export interface Client {
  id: string;
  name: string;
  phone: string;
  email: string;
  password?: string;
  notes?: string;
  technicalNotes?: ClientNote[]; // Notas específicas de cada barbeiro para o cliente
}

export interface WorkingHours {
  start: string;
  end: string;
  active: boolean;
}

export interface Barber {
  id: string;
  name: string;
  email: string;
  password?: string;
  role: UserRole.BARBER | UserRole.CHIEF_BARBER;
  commission: number;
  color: string;
  schedule?: {
    [key: string]: WorkingHours; // 'seg', 'ter', etc.
  };
}

export interface Appointment {
  id: string;
  clientId: string;
  clientName: string;
  barberId: string;
  serviceIds: string[];
  date: string;
  time: string;
  status: AppointmentStatus;
  isCommissionPaid?: boolean;
  notes?: string;
}

export interface User {
  id: string;
  name: string;
  role: UserRole;
  email: string;
}

export interface BarbershopSettings {
  shopName: string;
  address: string;
  phone: string;
  openingTime: string;
  closingTime: string;
  promoMessage: string;
}
