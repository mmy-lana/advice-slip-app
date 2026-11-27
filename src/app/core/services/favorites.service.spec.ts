import { TestBed } from '@angular/core/testing';
import { FavoritesService } from './favorites.service';
import { AdviceSlip } from '../models/advice.model';

const slip = (id: number, advice: string): AdviceSlip => ({ id, advice });

describe('FavoritesService', () => {
  let service: FavoritesService;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({});
    service = TestBed.inject(FavoritesService);
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('toggleFavorite adds a slip and reports it as favorite', () => {
    const added = service.toggleFavorite(slip(1, 'Stay curious'));
    expect(added).toBe(true);
    expect(service.isFavorite(1)).toBe(true);
    expect(service.favoriteCount()).toBe(1);
    expect(service.favorites()[0]?.advice).toBe('Stay curious');
  });

  it('toggleFavorite removes an existing favorite on the second call', () => {
    service.toggleFavorite(slip(1, 'Stay curious'));
    const removed = service.toggleFavorite(slip(1, 'Stay curious'));
    expect(removed).toBe(false);
    expect(service.isFavorite(1)).toBe(false);
    expect(service.favoriteCount()).toBe(0);
  });

  it('toggleFavorite stores category and note', () => {
    service.toggleFavorite(slip(2, 'Keep going'), 'motivation', 'for later');
    const stored = service.favorites()[0];
    expect(stored?.category).toBe('motivation');
    expect(stored?.note).toBe('for later');
  });

  it('updateFavoriteNote patches only the matching item', () => {
    service.toggleFavorite(slip(1, 'A'), 'general', 'old');
    service.toggleFavorite(slip(2, 'B'), 'general', 'keep');
    service.updateFavoriteNote(1, 'new');
    expect(service.favorites().find((f) => f.id === 1)?.note).toBe('new');
    expect(service.favorites().find((f) => f.id === 2)?.note).toBe('keep');
  });

  it('removeFavorite deletes a single item', () => {
    service.toggleFavorite(slip(1, 'A'));
    service.toggleFavorite(slip(2, 'B'));
    service.removeFavorite(1);
    expect(service.favorites().map((f) => f.id)).toEqual([2]);
  });

  it('clearAllFavorites empties the list', () => {
    service.toggleFavorite(slip(1, 'A'));
    service.toggleFavorite(slip(2, 'B'));
    service.clearAllFavorites();
    expect(service.favoriteCount()).toBe(0);
  });
});

describe('FavoritesService corrupt storage handling', () => {
  afterEach(() => {
    localStorage.clear();
    TestBed.resetTestingModule();
  });

  it('falls back to [] and preserves a snapshot for shape-corrupt payloads', () => {
    localStorage.setItem('whimsical_favorite_advices_v1', '{"bad":"shape"}');
    TestBed.configureTestingModule({});
    const service = TestBed.inject(FavoritesService);
    expect(service.favorites()).toEqual([]);
    expect(service.favoriteCount()).toBe(0);
    expect(localStorage.getItem('whimsical_favorite_advices_v1_corrupt')).toBe('{"bad":"shape"}');
  });

  it('falls back to [] and preserves a snapshot for unparseable payloads', () => {
    localStorage.setItem('whimsical_favorite_advices_v1', '{ not json');
    TestBed.configureTestingModule({});
    const service = TestBed.inject(FavoritesService);
    expect(service.favorites()).toEqual([]);
    expect(localStorage.getItem('whimsical_favorite_advices_v1_corrupt')).toBe('{ not json');
  });

  it('rejects arrays containing wrong-shaped items', () => {
    localStorage.setItem('whimsical_favorite_advices_v1', JSON.stringify([{ id: 'x' }]));
    TestBed.configureTestingModule({});
    const service = TestBed.inject(FavoritesService);
    expect(service.favorites()).toEqual([]);
    expect(localStorage.getItem('whimsical_favorite_advices_v1_corrupt')).not.toBeNull();
  });

  it('accepts a valid stored array', () => {
    const valid = JSON.stringify([{ id: 1, advice: 'x', favoritedAt: '2026-01-01T00:00:00.000Z' }]);
    localStorage.setItem('whimsical_favorite_advices_v1', valid);
    TestBed.configureTestingModule({});
    const service = TestBed.inject(FavoritesService);
    expect(service.favorites().length).toBe(1);
    expect(localStorage.getItem('whimsical_favorite_advices_v1_corrupt')).toBeNull();
  });
});
