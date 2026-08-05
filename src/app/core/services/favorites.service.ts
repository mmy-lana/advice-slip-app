import { Injectable, signal, computed, effect } from '@angular/core';
import { AdviceSlip, FavoriteAdvice } from '../models/advice.model';

@Injectable({
  providedIn: 'root'
})
export class FavoritesService {
  private readonly STORAGE_KEY = 'whimsical_favorite_advices_v1';

  favorites = signal<FavoriteAdvice[]>(this.loadFromStorage());

  favoriteCount = computed(() => this.favorites().length);

  constructor() {
    effect(() => {
      this.saveToStorage(this.favorites());
    });
  }

  isFavorite(id: number): boolean {
    return this.favorites().some((item) => item.id === id);
  }

  toggleFavorite(slip: AdviceSlip, category: FavoriteAdvice['category'] = 'general', note: string = ''): boolean {
    const existingIndex = this.favorites().findIndex((item) => item.id === slip.id);

    if (existingIndex > -1) {
      this.favorites.update((items) => items.filter((item) => item.id !== slip.id));
      return false;
    } else {
      const newFavorite: FavoriteAdvice = {
        ...slip,
        favoritedAt: new Date().toISOString(),
        category,
        note
      };
      this.favorites.update((items) => [newFavorite, ...items]);
      return true;
    }
  }

  updateFavoriteNote(id: number, note: string): void {
    this.favorites.update((items) =>
      items.map((item) => (item.id === id ? { ...item, note } : item))
    );
  }

  removeFavorite(id: number): void {
    this.favorites.update((items) => items.filter((item) => item.id !== id));
  }

  clearAllFavorites(): void {
    this.favorites.set([]);
  }

  private loadFromStorage(): FavoriteAdvice[] {
    try {
      const data = localStorage.getItem(this.STORAGE_KEY);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      console.error('Error loading favorites from localStorage', e);
      return [];
    }
  }

  private saveToStorage(items: FavoriteAdvice[]): void {
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(items));
    } catch (e) {
      console.error('Error saving favorites to localStorage', e);
    }
  }
}