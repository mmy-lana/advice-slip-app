import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AdviceService } from '../../core/services/advice.service';
import { FavoritesService } from '../../core/services/favorites.service';
import { AdviceCardComponent } from '../../shared/ui/molecules/advice-card/advice-card.component';
import { ButtonComponent } from '../../shared/ui/atoms/button/button.component';

@Component({
  selector: 'app-advice-generator',
  standalone: true,
  imports: [CommonModule, AdviceCardComponent, ButtonComponent],
  template: `
    <section class="flex flex-col items-center justify-center min-h-[calc(100vh-12rem)] p-4 max-w-4xl mx-auto">
      <!-- Whimsical Banner Header -->
      <div class="text-center mb-6 space-y-2">
        <h2 class="text-3xl md:text-4xl font-black text-purple-900 tracking-tight font-serif">
          Daily Whimsy & Wisdom 🌸
        </h2>
        <p class="text-sm md:text-base text-purple-700 font-medium">
          Flip the card for reflections or draw a new slip below!
        </p>
      </div>

      <!-- Error Message Banner -->
      @if (adviceService.errorMessage()) {
        <div class="w-full max-w-lg mb-4 p-4 rounded-2xl bg-rose-100 border-2 border-rose-300 text-rose-900 text-sm font-semibold text-center shadow-md animate-bounce">
          {{ adviceService.errorMessage() }}
        </div>
      }

      <!-- Interactive Advice Slip Card -->
      <div class="w-full max-w-lg flex justify-center">
        <app-advice-card
          [advice]="adviceService.currentAdvice()"
          [loading]="adviceService.isLoading()"
          [isFavorite]="isCurrentFavorite()"
          [existingNote]="currentNote()"
          (toggleFav)="onToggleFavorite()"
          (saveNoteEvent)="onSaveNote($event)"
        ></app-advice-card>
      </div>

      <!-- Action Button Controls -->
      <div class="mt-8 flex flex-col sm:flex-row items-center gap-4">
        <app-button
          variant="primary"
          size="lg"
          [loading]="adviceService.isLoading()"
          (clicked)="fetchNextAdvice()"
        >
          <span>✨ Give Me Advice</span>
        </app-button>
      </div>
    </section>
  `
})
export class AdviceGeneratorComponent implements OnInit {
  protected readonly adviceService = inject(AdviceService);
  protected readonly favoritesService = inject(FavoritesService);

  protected currentNote = signal<string>('');

  ngOnInit(): void {
    if (!this.adviceService.currentAdvice()) {
      this.fetchNextAdvice();
    }
  }

  protected fetchNextAdvice(): void {
    this.adviceService.fetchRandomAdvice().subscribe();
  }

  protected isCurrentFavorite(): boolean {
    const current = this.adviceService.currentAdvice();
    return current ? this.favoritesService.isFavorite(current.id) : false;
  }

  protected onToggleFavorite(): void {
    const current = this.adviceService.currentAdvice();
    if (current) {
      this.favoritesService.toggleFavorite(current);
    }
  }

  protected onSaveNote(note: string): void {
    const current = this.adviceService.currentAdvice();
    if (current) {
      if (!this.favoritesService.isFavorite(current.id)) {
        this.favoritesService.toggleFavorite(current, 'general', note);
      } else {
        this.favoritesService.updateFavoriteNote(current.id, note);
      }
      this.currentNote.set(note);
    }
  }
}