import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { AuthService } from './auth.service';

@Injectable({ providedIn: 'root' })
export class WishlistService {

  private wishlistCount = new BehaviorSubject<number>(0);
  wishlistCount$ = this.wishlistCount.asObservable();

  constructor(private auth: AuthService) {
    // Initialize count for current user on service load
    this.wishlistCount.next(this.getIds().length);
  }

  // Returns user-specific localStorage key
  private get key(): string {
    const email = this.auth.getUserEmail();
    return email ? `wishlist_${email}` : 'wishlist_guest';
  }

  // Get current user's wishlist IDs
  getIds(): number[] {
    return JSON.parse(localStorage.getItem(this.key) || '[]');
  }

  private save(ids: number[]) {
    localStorage.setItem(this.key, JSON.stringify(ids));
    this.wishlistCount.next(ids.length);
  }

  toggle(id: number) {
    const ids = this.getIds();
    const updated = ids.includes(id)
      ? ids.filter((i: number) => i !== id)
      : [...ids, id];
    this.save(updated);
  }

  isWishlisted(id: number): boolean {
    return this.getIds().includes(id);
  }

  remove(id: number) {
    this.save(this.getIds().filter((i: number) => i !== id));
  }

  // Call this after login/logout to refresh the count
  refresh() {
    this.wishlistCount.next(this.getIds().length);
  }
}
