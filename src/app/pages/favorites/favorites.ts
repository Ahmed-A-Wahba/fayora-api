import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, Router } from '@angular/router';
import { TripService } from '../../services/trip.service';

@Component({
  selector: 'app-favorites',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './favorites.html',
  styleUrl: './favorites.css'
})
export class FavoritesComponent {
  private readonly tripService = inject(TripService);
  private readonly router = inject(Router);

  // Sync favorites dynamically from service computed property
  readonly favorites = this.tripService.favorites;

  toggleFavorite(event: Event, tripId: string): void {
    event.stopPropagation();
    event.preventDefault();
    this.tripService.toggleFavorite(tripId);
  }

  goToDetails(tripId: string): void {
    this.router.navigate(['/trip', tripId]);
  }
}
