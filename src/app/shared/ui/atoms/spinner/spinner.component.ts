import { Component, input, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SpinnerSize } from '../../../../core/models/advice.model';

@Component({
  selector: 'app-spinner',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div 
      role="status" 
      aria-label="Loading" 
      class="inline-flex flex-col items-center justify-center gap-2"
    >
      <div [class]="containerClasses()">
        <div class="absolute inset-0 rounded-full border-4 border-purple-200 opacity-40"></div>
        <div class="absolute inset-0 rounded-full border-4 border-t-purple-400 border-r-pink-300 border-b-sky-300 border-l-teal-300 animate-spin"></div>
        <div class="w-2 h-2 bg-pink-400 rounded-full animate-ping"></div>
      </div>
      @if (label()) {
        <span class="text-xs font-semibold text-purple-700 tracking-wider animate-pulse">
          {{ label() }}
        </span>
      }
      <span class="sr-only">Loading...</span>
    </div>
  `
})
export class SpinnerComponent {
  size = input<SpinnerSize>('md');
  label = input<string>('');

  protected containerClasses = computed(() => {
    const sizeMap: Record<SpinnerSize, string> = {
      sm: 'w-6 h-6',
      md: 'w-10 h-10',
      lg: 'w-16 h-16'
    };

    return `relative flex items-center justify-center ${sizeMap[this.size()]}`;
  });
}