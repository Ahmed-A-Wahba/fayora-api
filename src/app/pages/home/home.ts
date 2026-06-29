import { Component, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { TripService, Trip } from '../../services/trip.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class HomeComponent {
  private readonly tripService = inject(TripService);
  private readonly router = inject(Router);

  readonly trips = this.tripService.trips;
  readonly searchQuery = signal('');
  readonly selectedCategory = signal<'all' | 'day-trip' | 'multi-day'>('all');

  // Filtered trips list computed dynamically
  readonly filteredTrips = computed(() => {
    const query = this.searchQuery().trim().toLowerCase();
    const category = this.selectedCategory();
    let list = this.trips();

    if (category !== 'all') {
      list = list.filter(trip => trip.category === category);
    }

    if (query) {
      list = list.filter(trip => 
        trip.title.toLowerCase().includes(query) || 
        trip.location.toLowerCase().includes(query)
      );
    }

    return list;
  });

  selectCategory(category: 'all' | 'day-trip' | 'multi-day'): void {
    this.selectedCategory.set(category);
  }

  toggleFavorite(event: Event, tripId: string): void {
    event.stopPropagation();
    event.preventDefault();
    this.tripService.toggleFavorite(tripId);
  }

  isFavorite(tripId: string): boolean {
    return this.tripService.isFavorite(tripId);
  }

  goToDetails(tripId: string): void {
    this.router.navigate(['/trip', tripId]);
  }
}
