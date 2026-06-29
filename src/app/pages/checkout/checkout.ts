import { Component, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, Router } from '@angular/router';
import { TripService } from '../../services/trip.service';
import { FormsModule } from '@angular/forms';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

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
  private readonly sanitizer = inject(DomSanitizer);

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
  readonly phoneNumber = signal('');

  readonly isLoading = signal(false);
  readonly isSuccess = signal(false);
  readonly errorMessage = signal<string | null>(null);

  // PayMob iframe state
  readonly showPayMobIframe = signal(false);
  readonly payMobIframeUrl = signal<SafeResourceUrl | null>(null);

  selectPaymentMethod(method: 'card' | 'wallet'): void {
    this.paymentMethod.set(method);
  }

  onCardNumberInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    let value = input.value.replace(/\D/g, '');
    value = value.substring(0, 16);
    const parts = [];
    for (let i = 0; i < value.length; i += 4) {
      parts.push(value.substring(i, i + 4));
    }
    const formatted = parts.join(' ');
    this.cardNumber.set(formatted);
    input.value = formatted;
  }

  onExpiryInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    let value = input.value.replace(/\D/g, '');
    value = value.substring(0, 4);
    if (value.length > 2) {
      const formatted = value.substring(0, 2) + '/' + value.substring(2);
      this.cardExpiry.set(formatted);
      input.value = formatted;
    } else {
      this.cardExpiry.set(value);
      input.value = value;
    }
  }

  onCvvInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    let value = input.value.replace(/\D/g, '');
    value = value.substring(0, 3);
    this.cardCvv.set(value);
    input.value = value;
  }

  submitPayment(): void {
    this.errorMessage.set(null);
    const bookingData = this.booking();

    // Validate phone number
    const phone = this.phoneNumber().trim();
    if (!phone || phone.length < 10) {
      this.errorMessage.set('برجاء إدخال رقم هاتف صحيح (10 أرقام على الأقل).');
      return;
    }

    this.isLoading.set(true);

    // Step 1: Create booking in the backend
    this.tripService.createBooking(
      bookingData.tripId,
      bookingData.date,
      bookingData.travelers,
      phone
    ).subscribe({
      next: (bookingResponse) => {
        // Step 2: Initiate PayMob payment with the booking ID
        this.tripService.initiatePayment(bookingResponse.bookingId, this.paymentMethod()).subscribe({
          next: (paymentResponse) => {
            this.isLoading.set(false);
            // Open PayMob iframe in a modal overlay
            const safeUrl = this.sanitizer.bypassSecurityTrustResourceUrl(paymentResponse.iframeUrl);
            this.payMobIframeUrl.set(safeUrl);
            this.showPayMobIframe.set(true);
          },
          error: (err) => {
            this.isLoading.set(false);
            this.errorMessage.set('حدث خطأ أثناء تهيئة الدفع. يرجى المحاولة مرة أخرى.');
            console.error('Payment initiation error:', err);
          }
        });
      },
      error: (err) => {
        this.isLoading.set(false);
        this.errorMessage.set('حدث خطأ أثناء إنشاء الحجز. يرجى المحاولة مرة أخرى.');
        console.error('Booking creation error:', err);
      }
    });
  }

  closePayMobIframe(): void {
    this.showPayMobIframe.set(false);
    this.payMobIframeUrl.set(null);
  }

  onPaymentSuccess(): void {
    this.showPayMobIframe.set(false);
    this.isSuccess.set(true);
    setTimeout(() => {
      this.isSuccess.set(false);
      this.router.navigate(['/']);
    }, 4000);
  }
}
