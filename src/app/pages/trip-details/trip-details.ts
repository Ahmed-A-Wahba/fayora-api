import { Component, inject, signal, computed, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { TripService, Trip } from '../../services/trip.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-trip-details',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './trip-details.html',
  styleUrl: './trip-details.css'
})
export class TripDetailsComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly tripService = inject(TripService);

  readonly trip = signal<Trip | null>(null);
  
  // Form bindings
  readonly selectedDate = signal('');
  readonly guestsCount = signal(1);
  readonly currentImageIndex = signal(1);
  readonly totalImagesCount = 12;

  // Pricing calculations
  readonly basePrice = computed(() => this.trip()?.priceEgp || 0);
  readonly accommodationPrice = computed(() => this.basePrice() * this.guestsCount());
  readonly serviceFee = computed(() => Math.round(this.accommodationPrice() * 0.15)); // 15% service fee
  readonly totalPrice = computed(() => this.accommodationPrice() + this.serviceFee());

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id) {
        const found = this.tripService.getTripById(id);
        if (found) {
          this.trip.set(found);
          // Set initial date to tomorrow
          const tomorrow = new Date();
          tomorrow.setDate(tomorrow.getDate() + 1);
          this.selectedDate.set(tomorrow.toISOString().split('T')[0]);
        } else {
          // Redirect to home if not found
          this.router.navigate(['/']);
        }
      } else {
        this.router.navigate(['/']);
      }
    });
  }

  incrementGuests(): void {
    if (this.guestsCount() < 10) {
      this.guestsCount.set(this.guestsCount() + 1);
    }
  }

  decrementGuests(): void {
    if (this.guestsCount() > 1) {
      this.guestsCount.set(this.guestsCount() - 1);
    }
  }

  toggleFavorite(): void {
    const currentTrip = this.trip();
    if (currentTrip) {
      this.tripService.toggleFavorite(currentTrip.id);
    }
  }

  isFavorite(): boolean {
    const currentTrip = this.trip();
    return currentTrip ? this.tripService.isFavorite(currentTrip.id) : false;
  }

  nextImage(): void {
    if (this.currentImageIndex() < this.totalImagesCount) {
      this.currentImageIndex.set(this.currentImageIndex() + 1);
    } else {
      this.currentImageIndex.set(1);
    }
  }

  prevImage(): void {
    if (this.currentImageIndex() > 1) {
      this.currentImageIndex.set(this.currentImageIndex() - 1);
    } else {
      this.currentImageIndex.set(this.totalImagesCount);
    }
  }

  submitBooking(): void {
    const currentTrip = this.trip();
    if (currentTrip && this.selectedDate()) {
      // Save state to TripService
      this.tripService.updateBooking({
        tripId: currentTrip.id,
        date: this.selectedDate(),
        travelers: this.guestsCount(),
        accommodationPrice: this.accommodationPrice(),
        serviceFee: this.serviceFee(),
        totalPrice: this.totalPrice()
      });
      // Redirect to checkout
      this.router.navigate(['/checkout']);
    }
  }
}
