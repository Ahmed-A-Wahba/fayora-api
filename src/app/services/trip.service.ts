import { Injectable, signal, computed } from '@angular/core';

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
  tag?: string; // e.g. "شائع", "مختارة", "الأكثر طلباً"
  tagColor?: string; // e.g. "gold", "gray", "blue"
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

@Injectable({
  providedIn: 'root'
})
export class TripService {
  // Trip Database
  private readonly tripsList = signal<Trip[]>([
    {
      id: 'tunis-village',
      title: 'رحلة واحة الاسترخاء في قرية تونس',
      location: 'قرية تونس، بحيرة قارون',
      duration: 'يوم واحد',
      priceUsd: 35,
      priceEgp: 2500,
      category: 'day-trip',
      cardImage: 'images/tunis_village_card-e8d057.png',
      favImage: 'images/tunis_village_hero-442b42.png',
      tag: 'مختارة',
      tagColor: 'gray',
      organizer: {
        name: 'ليلى',
        avatar: 'images/layla_guide-56586a.png',
        badge: 'منظم متميز'
      },
      description: 'استمتع بتجربة فريدة في قلب قرية تونس بالفيوم، حيث تلتقي العمارة الريفية الأصيلة بالمناظر الخلابة لبحيرة قارون. تم تصميم هذه الرحلة لتمنحك الصفاء والهدوء بعيداً عن صخب المدينة. ستكتشف جمال الفخار اليدوي، وتستمتع بوجبات ريفية طازجة، وتقيم في منزل ريفي يجمع بين الأصالة والراحة الحديثة.',
      features: ['واي فاي سريع', 'حمام سباحة خاص', 'وجبات ريفية جاهزة', 'تكييف هواء'],
      reviewsCount: 148,
      rating: 4.9
    },
    {
      id: 'wadi-el-hitan',
      title: 'رحلة عبر الزمن في وادي الحيتان',
      location: 'وادي الحيتان، موقع اليونسكو',
      duration: 'يومان',
      priceUsd: 90,
      priceEgp: 850,
      category: 'multi-day',
      cardImage: 'images/wadi_el_hitan_card-6f6f9a.png',
      favImage: 'images/wadi_el_hitan-56586a.png',
      tag: 'الأكثر طلباً',
      tagColor: 'blue',
      organizer: {
        name: 'أحمد',
        avatar: 'images/layla_guide-56586a.png', // Reusing guide image
        badge: 'مرشد جيولوجي محترف'
      },
      description: 'رحلة سفاري وتخييم استثنائية في وادي الحيتان، محمية اليونسكو الطبيعية بالفيوم. سنستكشف هياكل الحيتان المتحجرة التي تعود لملايين السنين، ونسير بين تشكيلات الصخور الصحراوية الفريدة، ثم نقضي ليلة تحت سماء مرصعة بالنجوم اللامعة في تجربة تخييم بدوية أصيلة تشمل وجبات مشوية على الحطب.',
      features: ['خيام تخييم مجهزة', 'وجبات بدوية تقليدية', 'مرشد سياحي مختص', 'انتقالات دفع رباعي'],
      reviewsCount: 96,
      rating: 4.8
    },
    {
      id: 'magic-lake',
      title: 'سفاري ومغامرات بحيرة السحر',
      location: 'وادي الريان، الفيوم',
      duration: 'يوم واحد',
      priceUsd: 45,
      priceEgp: 1200,
      category: 'day-trip',
      cardImage: 'images/magic_lake_card-e8d057.png',
      favImage: 'images/magic_lake-56586a.png',
      tag: 'شائع',
      tagColor: 'gold',
      organizer: {
        name: 'كريم',
        avatar: 'images/layla_guide-56586a.png',
        badge: 'قائد مغامرات'
      },
      description: 'انضم إلينا في سفاري إثارة وتشويق إلى بحيرة السحر الخلابة المحاطة بالكثبان الرملية الذهبية في وادي الريان. تتضمن الرحلة التزلج على الرمال (Sandboarding)، ركوب سيارات الدفع الرباعي المثيرة، السباحة في البحيرة، والجلوس حول نار المخيم لشرب الشاي البدوي والاستمتاع بغروب الشمس الساحر.',
      features: ['أدوات التزلج على الرمال', 'سيارات دفع رباعي', 'شاي بدوي وضيافة', 'تصوير فوتوغرافي'],
      reviewsCount: 215,
      rating: 4.9
    },
    {
      id: 'qarun-lake',
      title: 'غروب الشمس في بحيرة قارون',
      location: 'بحيرة قارون، الفيوم',
      duration: 'يوم واحد',
      priceUsd: 25,
      priceEgp: 600,
      category: 'day-trip',
      cardImage: 'images/qarun_lake-56586a.png',
      favImage: 'images/qarun_lake-56586a.png',
      tag: 'هدوء ورخاء',
      tagColor: 'gray',
      organizer: {
        name: 'ياسمين',
        avatar: 'images/layla_guide-56586a.png',
        badge: 'منسق رحلات هادئة'
      },
      description: 'جولة استرخاء مثالية على ضفاف بحيرة قارون التاريخية. تشمل جولة بالقارب الفلوكة التقليدي وقت الغروب لالتقاط أجمل الصور الساحرة، يتبعها عشاء سمك طازج في أحد المطاعم المطلة على البحيرة مع أجواء ريفية شرقية دافئة.',
      features: ['جولة فلوكة خاصة', 'عشاء مأكولات بحرية', 'جلسة ريفية على البحيرة', 'انتقالات مريحة'],
      reviewsCount: 74,
      rating: 4.7
    }
  ]);

  // Favorites state (Set of trip IDs)
  private readonly favoritesSet = signal<Set<string>>(new Set(['tunis-village', 'wadi-el-hitan', 'magic-lake']));

  constructor() {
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
  }

  // Active Booking details state (default to tunis-village)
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
    
    // Recalculate price details dynamically based on travelers and selected trip price
    const trip = this.tripsList().find(t => t.id === updated.tripId);
    if (trip) {
      const basePrice = trip.priceEgp;
      updated.accommodationPrice = basePrice * updated.travelers;
      updated.serviceFee = Math.round(updated.accommodationPrice * 0.15); // 15% service fee
      updated.totalPrice = updated.accommodationPrice + updated.serviceFee;
    }

    this.activeBooking.set(updated);
  }

  getTripById(id: string): Trip | undefined {
    return this.tripsList().find(trip => trip.id === id);
  }
}
