import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ReservationService } from '../../../lib/services/reservation.service';

@Component({
  selector: 'page-reservation',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './reservation.html',
  styleUrl: './reservation.css',
})
export class ReservationPage {
  formData = {
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    guests: 2,
    specialRequests: ''
  };

  submitted = false;
  reservationId = '';
  error = '';

  constructor(private reservationService: ReservationService) {}

  onSubmit() {
    this.error = '';
    
    if (!this.formData.name || !this.formData.email || !this.formData.phone || 
        !this.formData.date || !this.formData.time) {
      this.error = 'Por favor completa todos los campos requeridos';
      return;
    }

    try {
      const reservation = this.reservationService.createReservation({
        name: this.formData.name,
        email: this.formData.email,
        phone: this.formData.phone,
        date: this.formData.date,
        time: this.formData.time,
        guests: this.formData.guests,
        specialRequests: this.formData.specialRequests
      });

      this.reservationId = reservation.id;
      this.submitted = true;
    } catch (e) {
      this.error = 'Error al crear la reserva. Intenta de nuevo.';
    }
  }

  resetForm() {
    this.formData = {
      name: '',
      email: '',
      phone: '',
      date: '',
      time: '',
      guests: 2,
      specialRequests: ''
    };
    this.submitted = false;
    this.reservationId = '';
  }
}