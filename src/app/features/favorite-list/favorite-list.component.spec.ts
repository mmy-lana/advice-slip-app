import { TestBed } from '@angular/core/testing';
import { FavoriteListComponent } from './favorite-list.component';
import { FavoritesService } from '../../core/services/favorites.service';
import { FavoriteAdvice } from '../../core/models/advice.model';

const favorite = (id: number, advice: string, note = ''): FavoriteAdvice => ({
  id,
  advice,
  favoritedAt: '2026-01-01T00:00:00.000Z',
  category: 'general',
  note,
});

describe('FavoriteListComponent search filtering', () => {
  let service: FavoritesService;

  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({
      imports: [FavoriteListComponent],
    }).compileComponents();
    service = TestBed.inject(FavoritesService);
    service.favorites.set([
      favorite(1, 'Stay curious', ''),
      favorite(2, 'Keep going', 'morning reminder'),
      favorite(3, 'Rest well', ''),
    ]);
  });

  afterEach(() => {
    localStorage.clear();
  });

  function search(fixture: { nativeElement: HTMLElement }, query: string): void {
    const input = fixture.nativeElement.querySelector('input');
    if (!input) throw new Error('search input not found');
    input.value = query;
    input.dispatchEvent(new Event('input'));
  }

  it('shows all favorites when the query is empty', () => {
    const fixture = TestBed.createComponent(FavoriteListComponent);
    fixture.detectChanges();
    const text = (fixture.nativeElement as HTMLElement).textContent ?? '';
    expect(text).toContain('Stay curious');
    expect(text).toContain('Keep going');
    expect(text).toContain('Rest well');
  });

  it('filters favorites by advice text', () => {
    const fixture = TestBed.createComponent(FavoriteListComponent);
    fixture.detectChanges();
    search(fixture, 'curious');
    fixture.detectChanges();
    const text = (fixture.nativeElement as HTMLElement).textContent ?? '';
    expect(text).toContain('Stay curious');
    expect(text).not.toContain('Keep going');
    expect(text).not.toContain('Rest well');
  });

  it('filters favorites by note text', () => {
    const fixture = TestBed.createComponent(FavoriteListComponent);
    fixture.detectChanges();
    search(fixture, 'morning');
    fixture.detectChanges();
    const text = (fixture.nativeElement as HTMLElement).textContent ?? '';
    expect(text).toContain('Keep going');
    expect(text).not.toContain('Stay curious');
    expect(text).not.toContain('Rest well');
  });

  it('is case-insensitive and trims the query', () => {
    const fixture = TestBed.createComponent(FavoriteListComponent);
    fixture.detectChanges();
    search(fixture, '  CURIOUS  ');
    fixture.detectChanges();
    const text = (fixture.nativeElement as HTMLElement).textContent ?? '';
    expect(text).toContain('Stay curious');
    expect(text).not.toContain('Rest well');
  });
});
