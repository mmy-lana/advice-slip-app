export interface AdviceSlip {
  id: number;
  advice: string;
  dateAdded?: string;
}

export interface AdviceResponse {
  slip: AdviceSlip;
}

export interface FavoriteAdvice extends AdviceSlip {
  favoritedAt: string;
  category?: 'wisdom' | 'humor' | 'life' | 'motivation' | 'general';
  note?: string;
}

export type ButtonVariant = 'primary' | 'secondary' | 'accent' | 'ghost' | 'danger';
export type ButtonSize = 'sm' | 'md' | 'lg';
export type SpinnerSize = 'sm' | 'md' | 'lg';