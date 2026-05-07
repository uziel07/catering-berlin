import { Injectable } from '@angular/core';
import { Reservation } from '../models/reservation';

@Injectable({
  providedIn: 'root'
})
export class ReservationService {
  private storageKey = 'reservations';

  createReservation(data: Omit<Reservation, 'id' | 'createdAt' | 'status'>): Reservation {
    const reservations = this.getAllReservations();
    
    const newReservation: Reservation = {
      ...data,
      id: this.generateId(),
      createdAt: new Date(),
      status: 'pending'
    };

    reservations.push(newReservation);
    localStorage.setItem(this.storageKey, JSON.stringify(reservations));
    
    return newReservation;
  }

  getAllReservations(): Reservation[] {
    const data = localStorage.getItem(this.storageKey);
    if (!data) return [];
    
    const reservations = JSON.parse(data);
    return reservations.map((r: any) => ({
      ...r,
      createdAt: new Date(r.createdAt)
    }));
  }

  getReservationById(id: string): Reservation | undefined {
    return this.getAllReservations().find(r => r.id === id);
  }

  updateReservationStatus(id: string, status: Reservation['status']): boolean {
    const reservations = this.getAllReservations();
    const index = reservations.findIndex(r => r.id === id);
    
    if (index === -1) return false;
    
    reservations[index].status = status;
    localStorage.setItem(this.storageKey, JSON.stringify(reservations));
    
    return true;
  }

  deleteReservation(id: string): boolean {
    const reservations = this.getAllReservations();
    const filtered = reservations.filter(r => r.id !== id);
    
    if (filtered.length === reservations.length) return false;
    
    localStorage.setItem(this.storageKey, JSON.stringify(filtered));
    return true;
  }

  private generateId(): string {
    return 'RES-' + Date.now().toString(36) + '-' + Math.random().toString(36).substr(2, 9);
  }
}