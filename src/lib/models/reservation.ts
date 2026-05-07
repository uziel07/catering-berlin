export interface Reservation {
  id: string;
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  specialRequests: string;
  createdAt: Date;
  status: 'pending' | 'confirmed' | 'cancelled';
}