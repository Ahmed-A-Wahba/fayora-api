import { Injectable, signal, computed, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { catchError, of } from 'rxjs';

const API_BASE = 'https://fayoraapi.runasp.net/api';

export interface Trip {
  id: string;
  title: string;
  location: string;
  duration: string;
  priceUsd: number;
  priceEgp: number;
  category: 'day-trip' | 'multi-day';
  cardImage: string;
  favImage: string;
  tag?: string;
  tagColor?: string;
  organizer?: {
    name: string;
    avatar: string;
    badge: string;
  };
  description?: string;
  features?: string[];
  reviewsCount?: number;
  rating?: number;
}

export interface BookingState {
  tripId: string;
  date: string;
  travelers: number;
  accommodationPrice: number;
  serviceFee: number;
  totalPrice: number;
}

interface ApiTrip {
  id: string;
  title: string;
  location: string;
  duration: string;
  priceUsd: number;
  priceEgp: number;
  category: string;
  cardImage: string;
  favImage: string;
  tag?: string;
  tagColor?: string;
  organizerName?: string;
  organizerAvatar?: string;
  organizerBadge?: string;
  description?: string;
  features?: string[];
  reviewsCount: number;
  rating: number;
}

interface TripsResponse {
  items: ApiTrip[];
  pageNumber: number;
  pageSize: number;
  totalCount: number;
}

@Injectable({
  providedIn: 'root'
})
export class TripService {
  private readonly http = inject(HttpClient);

  // Trip list state — starts empty, populated from API
  private readonly tripsList = signal<Trip[]>([]);
  readonly isLoading = signal(true);

  // Favorites state (Set of trip IDs) — stored in localStorage
  private readonly favoritesSet = signal<Set<string>>(new Set());

  constructor() {
    // Restore favorites from localStorage
    if (typeof window !== 'undefined' && window.localStorage) {
      const stored = localStorage.getItem('fayora_favorites');
      if (stored) {
        try {
          const ids = JSON.parse(stored) as string[];
          this.favoritesSet.set(new Set(ids));
        } catch (e) {
          console.error('Error loading favorites from localStorage', e);
        }
      }
    }

    // Load trips from the backend API
    this.loadTripsFromApi();
  }

  private loadTripsFromApi(category?: string, searchQuery?: string, page = 1, pageSize = 20): void {
    this.isLoading.set(true);

    let params: Record<string, string> = { pageNumber: String(page), pageSize: String(pageSize) };
    if (category && category !== 'all') params['category'] = category;
    if (searchQuery) params['searchQuery'] = searchQuery;

    const queryString = new URLSearchParams(params).toString();

    this.http.get<TripsResponse>(`${API_BASE}/trips?${queryString}`)
      .pipe(catchError(() => of(null)))
      .subscribe(response => {
        if (response) {
          this.tripsList.set(response.items.map(this.mapApiTrip));
        }
        this.isLoading.set(false);
      });
  }

  private mapApiTrip(t: ApiTrip): Trip {
    return {
      id: t.id,
      title: t.title,
      location: t.location,
      duration: t.duration,
      priceUsd: t.priceUsd,
      priceEgp: t.priceEgp,
      category: t.category as 'day-trip' | 'multi-day',
      cardImage: t.cardImage,
      favImage: t.favImage,
      tag: t.tag,
      tagColor: t.tagColor,
      organizer: t.organizerName ? {
        name: t.organizerName,
        avatar: t.organizerAvatar ?? '',
        badge: t.organizerBadge ?? ''
      } : undefined,
      description: t.description,
      features: t.features,
      reviewsCount: t.reviewsCount,
      rating: t.rating
    };
  }

  // Active Booking details state
  private readonly activeBooking = signal<BookingState>({
    tripId: 'tunis-village',
    date: '2026-10-14',
    travelers: 2,
    accommodationPrice: 2000,
    serviceFee: 500,
    totalPrice: 2500
  });

  // Selectors
  readonly trips = this.tripsList.asReadonly();

  readonly favorites = computed(() => {
    return this.tripsList().filter(trip => this.favoritesSet().has(trip.id));
  });

  readonly currentBooking = this.activeBooking.asReadonly();

  // Actions
  toggleFavorite(tripId: string): void {
    const updated = new Set(this.favoritesSet());
    if (updated.has(tripId)) {
      updated.delete(tripId);
    } else {
      updated.add(tripId);
    }
    this.favoritesSet.set(updated);

    if (typeof window !== 'undefined' && window.localStorage) {
      localStorage.setItem('fayora_favorites', JSON.stringify(Array.from(updated)));
    }
  }

  isFavorite(tripId: string): boolean {
    return this.favoritesSet().has(tripId);
  }

  updateBooking(booking: Partial<BookingState>): void {
    const current = this.activeBooking();
    const updated = { ...current, ...booking };

    const trip = this.tripsList().find(t => t.id === updated.tripId);
    if (trip) {
      const basePrice = trip.priceEgp;
      updated.accommodationPrice = basePrice * updated.travelers;
      updated.serviceFee = Math.round(updated.accommodationPrice * 0.15);
      updated.totalPrice = updated.accommodationPrice + updated.serviceFee;
    }

    this.activeBooking.set(updated);
  }

  getTripById(id: string): Trip | undefined {
    return this.tripsList().find(trip => trip.id === id);
  }

  // ─── PayMob Integration ────────────────────────────────────────────
  createBooking(tripId: string, date: string, travelers: number, phoneNumber: string) {
    return this.http.post<{ bookingId: string; totalPrice: number; status: string }>(
      `${API_BASE}/bookings`,
      { tripId, date, travelers, phoneNumber }
    );
  }

  initiatePayment(bookingId: string, paymentMethod: string) {
    return this.http.post<{ paymentKey: string; iframeUrl: string }>(
      `${API_BASE}/payments/initiate`,
      { bookingId, paymentMethod }
    );
  }
}
