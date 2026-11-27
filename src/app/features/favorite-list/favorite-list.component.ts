import { Component, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FavoritesService } from '../../core/services/favorites.service';
import { FavoriteAdvice } from '../../core/models/advice.model';
import { ButtonComponent } from '../../shared/ui/atoms/button/button.component';

@Component({
  selector: 'app-favorite-list',
  standalone: true,
  imports: [CommonModule, ButtonComponent],
  template: `
    <section class="min-h-[calc(100vh-12rem)] p-4 max-w-5xl mx-auto">
      <!-- Section Header -->
      <div class="flex flex-col sm:flex-row justify-between items-center gap-4 mb-8">
        <div>
          <h2 class="text-2xl md:text-3xl font-black text-indigo-950 font-serif">
            Saved Whimsies 💖
          </h2>
          <p class="text-xs md:text-sm text-indigo-700">
            Collection of your cherished advice slips and personal reflections.
          </p>
        </div>

        @if (favoritesService.favoriteCount() > 0) {
          <app-button variant="danger" size="sm" (clicked)="clearAll()">
            🗑️ Clear All
          </app-button>
        }
      </div>

      <!-- Search & Filter Bar -->
      <div class="mb-6 flex flex-col sm:flex-row gap-3">
        <input
          type="text"
          aria-label="Search saved advice"
          placeholder="Search saved advice..."
          [value]="searchQuery()"
          (input)="onSearchInput($event)"
          class="flex-1 px-4 py-2.5 rounded-2xl bg-white border-2 border-purple-200 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-purple-400 text-indigo-950 shadow-sm"
        />
      </div>

      <!-- Empty State -->
      @if (filteredFavorites().length === 0) {
        <div class="text-center py-16 px-4 bg-white/60 backdrop-blur-sm rounded-3xl border-4 border-dashed border-purple-200 shadow-sm">
          <p class="text-4xl mb-3">✨</p>
          <h3 class="text-lg font-bold text-indigo-900 mb-1">No favorite slips found</h3>
          <p class="text-xs text-indigo-600">
            {{ searchQuery() ? 'Try clearing your search query.' : 'Save some wisdom from the main generator page!' }}
          </p>
        </div>
      } @else {
        <!-- Favorites Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          @for (item of filteredFavorites(); track item.id) {
            <div class="relative bg-gradient-to-br from-purple-50 via-pink-50 to-amber-50 rounded-3xl p-6 border-2 border-purple-200 shadow-md flex flex-col justify-between hover:shadow-lg transition-shadow">
              <div class="flex justify-between items-start mb-4">
                <span class="text-xs font-black text-pink-600 bg-pink-100 px-3 py-1 rounded-full border border-pink-200">
                  #{{ item.id }}
                </span>
                <button
                  (click)="remove(item.id)"
                  class="text-xs text-rose-500 hover:text-rose-700 bg-rose-50 hover:bg-rose-100 p-2 min-w-6 min-h-6 rounded-full transition-colors"
                  aria-label="Remove favorite"
                >
                  ✕
                </button>
              </div>

              <p class="text-base font-bold text-indigo-950 font-serif leading-snug mb-4">
                "{{ item.advice }}"
              </p>

              @if (item.note) {
                <div class="mt-auto mb-3 p-3 bg-white/80 rounded-2xl border border-purple-100">
                  <span class="text-[10px] font-black uppercase tracking-wider text-purple-700 block mb-0.5">Note:</span>
                  <p class="text-xs text-indigo-900 font-medium italic">
                    {{ item.note }}
                  </p>
                </div>
              }

              <div class="text-[10px] font-semibold text-purple-400 text-right mt-2">
                Saved: {{ item.favoritedAt | date:'mediumDate' }}
              </div>
            </div>
          }
        </div>
      }
    </section>
  `
})
export class FavoriteListComponent {
  protected readonly favoritesService = inject(FavoritesService);

  protected searchQuery = signal<string>('');

  protected filteredFavorites = computed(() => {
    const query = this.searchQuery().toLowerCase().trim();
    const all = this.favoritesService.favorites();

    if (!query) return all;

    return all.filter(
      (item) =>
        item.advice.toLowerCase().includes(query) ||
        (item.note && item.note.toLowerCase().includes(query))
    );
  });

  protected onSearchInput(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.searchQuery.set(target.value);
  }

  protected remove(id: number): void {
    this.favoritesService.removeFavorite(id);
  }

  protected clearAll(): void {
    if (confirm('Are you sure you want to clear all saved favorites?')) {
      this.favoritesService.clearAllFavorites();
    }
  }
}