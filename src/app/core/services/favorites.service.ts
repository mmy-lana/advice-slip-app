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
    const data = localStorage.getItem(this.STORAGE_KEY);
    if (!data) return [];
    try {
      const parsed: unknown = JSON.parse(data);
      if (!this.isValidFavoriteList(parsed)) {
        // Parseable but wrong-shape payload: preserve the raw value for
        // recovery, then fall back to an empty list.
        this.preserveCorruptSnapshot(data);
        return [];
      }
      return parsed;
    } catch (e) {
      // Unparseable payload: preserve the raw value, fall back to empty.
      this.preserveCorruptSnapshot(data);
      console.error('Error loading favorites from localStorage', e);
      return [];
    }
  }

  private isValidFavoriteList(value: unknown): value is FavoriteAdvice[] {
    return (
      Array.isArray(value) &&
      value.every(
        (item: unknown) =>
          typeof item === 'object' &&
          item !== null &&
          typeof (item as { id?: unknown }).id === 'number' &&
          typeof (item as { advice?: unknown }).advice === 'string' &&
          typeof (item as { favoritedAt?: unknown }).favoritedAt === 'string'
      )
    );
  }

  private preserveCorruptSnapshot(raw: string): void {
    try {
      localStorage.setItem(`${this.STORAGE_KEY}_corrupt`, raw);
    } catch {
      // Best-effort backup; storage may be disabled or full.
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