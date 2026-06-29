import { Component, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, Router } from '@angular/router';
import { TripService } from '../../services/trip.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './checkout.html',
  styleUrl: './checkout.css'
})
export class CheckoutComponent {
  private readonly tripService = inject(TripService);
  private readonly router = inject(Router);

  // Active booking cart state
  readonly booking = this.tripService.currentBooking;
  
  // Load trip information based on booking state
  readonly trip = computed(() => {
    const bookingCart = this.booking();
    return this.tripService.getTripById(bookingCart.tripId);
  });

  // Form parameters
  readonly paymentMethod = signal<'card' | 'wallet'>('card');
  readonly cardName = signal('');
  readonly cardNumber = signal('');
  readonly cardExpiry = signal('');
  readonly cardCvv = signal('');
  
  readonly isSuccess = signal(false);

  selectPaymentMethod(method: 'card' | 'wallet'): void {
    this.paymentMethod.set(method);
  }

  // Formatting helper for Card Number
  onCardNumberInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    let value = input.value.replace(/\D/g, ''); // strip non-digits
    value = value.substring(0, 16); // max 16 digits
    // Format as 0000 0000 0000 0000
    const parts = [];
    for (let i = 0; i < value.length; i += 4) {
      parts.push(value.substring(i, i + 4));
    }
    const formatted = parts.join(' ');
    this.cardNumber.set(formatted);
    input.value = formatted;
  }

  // Formatting helper for Expiry Date
  onExpiryInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    let value = input.value.replace(/\D/g, ''); // strip non-digits
    value = value.substring(0, 4); // max 4 digits
    if (value.length > 2) {
      const formatted = value.substring(0, 2) + '/' + value.substring(2);
      this.cardExpiry.set(formatted);
      input.value = formatted;
    } else {
      this.cardExpiry.set(value);
      input.value = value;
    }
  }

  // Formatting helper for CVV
  onCvvInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    let value = input.value.replace(/\D/g, '');
    value = value.substring(0, 3);
    this.cardCvv.set(value);
    input.value = value;
  }

  submitPayment(): void {
    if (this.paymentMethod() === 'card') {
      if (!this.cardName() || this.cardNumber().replace(/\s/g, '').length < 16 || this.cardExpiry().length < 5 || this.cardCvv().length < 3) {
        alert('برجاء إدخال بيانات بطاقة الائتمان كاملة وبشكل صحيح.');
        return;
      }
    }
    
    // Simulate successful payment
    this.isSuccess.set(true);
    
    // Auto redirect to home after 4 seconds
    setTimeout(() => {
      this.isSuccess.set(false);
      this.router.navigate(['/']);
    }, 4000);
  }
}
