import { Component, input, output, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AdviceSlip } from '../../../../core/models/advice.model';
import { ButtonComponent } from '../../atoms/button/button.component';
import { SpinnerComponent } from '../../atoms/spinner/spinner.component';

@Component({
  selector: 'app-advice-card',
  standalone: true,
  imports: [CommonModule, ButtonComponent, SpinnerComponent],
  template: `
    <div class="perspective-1000 w-full max-w-lg mx-auto h-80 my-4">
      <div 
        class="relative w-full h-full transition-transform duration-700 motion-reduce:transition-none transform-style-3d cursor-default"
        [class.rotate-y-180]="isFlipped()"
      >
        <!-- FRONT SIDE -->
        <div 
          class="absolute inset-0 w-full h-full backface-hidden rounded-3xl p-8 bg-gradient-to-br from-pink-100 via-purple-100 to-indigo-100 border-4 border-pink-200 shadow-xl flex flex-col justify-between items-center text-center select-none"
        >
          <div class="flex justify-between items-center w-full text-xs font-black tracking-widest text-purple-600 uppercase">
            <span>✨ Spark of Wisdom ✨</span>
            <span class="bg-white/80 px-3 py-1 rounded-full shadow-sm text-pink-600">
              #{{ advice()?.id || '---' }}
            </span>
          </div>

          <div class="my-auto px-4 flex items-center justify-center min-h-[100px]">
            @if (loading()) {
              <app-spinner size="lg" label="Whispering wisdom..."></app-spinner>
            } @else if (advice()) {
              <p class="text-xl md:text-2xl font-bold text-indigo-950 leading-relaxed font-serif">
                "{{ advice()?.advice }}"
              </p>
            } @else {
              <p class="text-sm font-medium text-purple-400 italic">
                Press the button below to draw your first advice slip!
              </p>
            }
          </div>

          <div class="flex items-center gap-3 w-full justify-center">
            <app-button 
              variant="secondary" 
              size="sm"
              [disabled]="loading() || !advice()"
              (clicked)="onToggleFavorite()"
              [ariaLabel]="isFavorite() ? 'Remove from favorites' : 'Add to favorites'"
            >
              <span class="text-lg">{{ isFavorite() ? '❤️' : '🤍' }}</span>
              <span>{{ isFavorite() ? 'Saved' : 'Save' }}</span>
            </app-button>

            <app-button 
              variant="accent" 
              size="sm"
              [disabled]="!advice()"
              (clicked)="toggleFlip()"
              ariaLabel="Flip card for details"
            >
              🔄 Details & Note
            </app-button>
          </div>
        </div>

        <!-- BACK SIDE -->
        <div 
          class="absolute inset-0 w-full h-full backface-hidden rotate-y-180 rounded-3xl p-6 bg-gradient-to-br from-teal-100 via-sky-100 to-purple-100 border-4 border-teal-200 shadow-xl flex flex-col justify-between text-indigo-950"
        >
          <div class="flex justify-between items-center w-full">
            <h3 class="font-extrabold text-sm uppercase tracking-wider text-teal-800">
              Personal Reflection
            </h3>
            <button 
              (click)="toggleFlip()" 
              class="text-xs font-bold text-teal-700 bg-teal-200/60 hover:bg-teal-200 px-3 py-1 rounded-full transition-colors"
            >
              ↩ Back to Advice
            </button>
          </div>

          <div class="flex-1 my-3 flex flex-col justify-center gap-2">
            <label for="card-note" class="text-xs font-bold text-teal-900">Card Note / Thoughts:</label>
            <textarea
              #noteInput
              id="card-note"
              rows="3"
              [value]="existingNote()"
              placeholder="Write a personal note about this advice..."
              class="w-full text-xs p-3 rounded-2xl bg-white/90 border-2 border-teal-200 focus:outline-none focus:ring-2 focus:ring-teal-400 resize-none text-indigo-950"
            ></textarea>
          </div>

          <div class="flex justify-between items-center gap-2">
            <app-button 
              variant="ghost" 
              size="sm"
              (clicked)="copyToClipboard()"
            >
              📋 {{ copied() ? 'Copied!' : copyFailed() ? 'Copy failed — select text to copy' : 'Copy Text' }}
            </app-button>

            <app-button 
              variant="primary" 
              size="sm"
              [disabled]="!advice()"
              (clicked)="saveNote(noteInput.value)"
            >
              💾 Save Reflection
            </app-button>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    :host {
      display: block;
      width: 100%;
    }
    .perspective-1000 {
      perspective: 1000px;
    }
    .transform-style-3d {
      transform-style: preserve-3d;
    }
    .backface-hidden {
      backface-visibility: hidden;
      -webkit-backface-visibility: hidden;
    }
    .rotate-y-180 {
      transform: rotateY(180deg);
    }
  `]
})
export class AdviceCardComponent {
  advice = input<AdviceSlip | null>(null);
  isFavorite = input<boolean>(false);
  loading = input<boolean>(false);
  existingNote = input<string>('');

  toggleFav = output<void>();
  saveNoteEvent = output<string>();

  protected isFlipped = signal<boolean>(false);
  protected copied = signal<boolean>(false);
  protected copyFailed = signal<boolean>(false);

  protected toggleFlip(): void {
    this.isFlipped.update((val) => !val);
  }

  protected onToggleFavorite(): void {
    this.toggleFav.emit();
  }

  protected saveNote(note: string): void {
    this.saveNoteEvent.emit(note);
    this.toggleFlip();
  }

  protected copyToClipboard(): void {
    const text = this.advice()?.advice;
    if (!text) return;
    navigator.clipboard
      .writeText(text)
      .then(() => {
        this.copied.set(true);
        setTimeout(() => this.copied.set(false), 2000);
      })
      .catch(() => {
        // Clipboard denied or unavailable (permissions, insecure context):
        // never show a false "Copied!" — tell the user to select the text.
        this.copyFailed.set(true);
        setTimeout(() => this.copyFailed.set(false), 4000);
      });
  }
}