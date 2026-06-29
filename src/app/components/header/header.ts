import { Component, inject, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { TripService } from '../../services/trip.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class HeaderComponent {
  private readonly tripService = inject(TripService);

  readonly favoritesCount = computed(() => this.tripService.favorites().length);
  readonly isMobileMenuOpen = false;
}
