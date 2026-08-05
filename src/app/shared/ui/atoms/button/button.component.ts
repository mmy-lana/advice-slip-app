import { Component, input, output, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonSize, ButtonVariant } from '../../../../core/models/advice.model';

@Component({
  selector: 'app-button',
  standalone: true,
  imports: [CommonModule],
  template: `
    <button
      [type]="type()"
      [disabled]="disabled() || loading()"
      [attr.aria-label]="ariaLabel() || null"
      [attr.aria-disabled]="disabled() || loading()"
      [class]="computedClasses()"
      (click)="onClick($event)"
    >
      @if (loading()) {
        <svg
          class="animate-spin -ml-1 mr-2 h-4 w-4 text-current"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <circle
            class="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            stroke-width="4"
          ></circle>
          <path
            class="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          ></path>
        </svg>
      }
      <span class="inline-flex items-center gap-2">
        <ng-content></ng-content>
      </span>
    </button>
  `,
  styles: [`
    :host {
      display: inline-block;
    }
  `]
})
export class ButtonComponent {
  variant = input<ButtonVariant>('primary');
  size = input<ButtonSize>('md');
  type = input<'button' | 'submit' | 'reset'>('button');
  disabled = input<boolean>(false);
  loading = input<boolean>(false);
  fullWidth = input<boolean>(false);
  ariaLabel = input<string>('');

  clicked = output<MouseEvent>();

  protected computedClasses = computed(() => {
    const base = 'inline-flex items-center justify-center font-bold tracking-wide transition-all duration-300 ease-out focus:outline-none focus:ring-4 cursor-pointer select-none border-2';
    
    const sizeClasses: Record<ButtonSize, string> = {
      sm: 'px-3 py-1.5 text-xs rounded-xl gap-1.5 shadow-sm',
      md: 'px-5 py-2.5 text-sm rounded-2xl gap-2 shadow-md hover:shadow-lg',
      lg: 'px-7 py-3.5 text-base rounded-3xl gap-2.5 shadow-lg hover:shadow-xl'
    };

    const variantClasses: Record<ButtonVariant, string> = {
      primary: 'bg-indigo-100 hover:bg-indigo-200 text-indigo-900 border-indigo-300 focus:ring-indigo-200 active:scale-95',
      secondary: 'bg-rose-100 hover:bg-rose-200 text-rose-900 border-rose-300 focus:ring-rose-200 active:scale-95',
      accent: 'bg-amber-100 hover:bg-amber-200 text-amber-900 border-amber-300 focus:ring-amber-200 active:scale-95',
      ghost: 'bg-transparent hover:bg-teal-50 text-teal-800 border-transparent focus:ring-teal-200 active:scale-95',
      danger: 'bg-red-100 hover:bg-red-200 text-red-900 border-red-300 focus:ring-red-200 active:scale-95'
    };

    const width = this.fullWidth() ? 'w-full' : '';
    const state = (this.disabled() || this.loading()) 
      ? 'opacity-50 cursor-not-allowed transform-none pointer-events-none' 
      : 'transform hover:-translate-y-0.5';

    return `${base} ${sizeClasses[this.size()]} ${variantClasses[this.variant()]} ${width} ${state}`;
  });

  protected onClick(event: MouseEvent): void {
    if (!this.disabled() && !this.loading()) {
      this.clicked.emit(event);
    }
  }
}