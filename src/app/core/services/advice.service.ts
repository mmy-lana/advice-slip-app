import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { catchError, finalize, tap } from 'rxjs/operators';
import { Observable, of } from 'rxjs';
import { AdviceResponse, AdviceSlip } from '../models/advice.model';

@Injectable({
  providedIn: 'root'
})
export class AdviceService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'https://api.adviceslip.com/advice';

  currentAdvice = signal<AdviceSlip | null>(null);
  isLoading = signal<boolean>(false);
  errorMessage = signal<string | null>(null);

  fetchRandomAdvice(): Observable<AdviceResponse | null> {
    this.isLoading.set(true);
    this.errorMessage.set(null);

    // Cache buster appended to avoid stale responses from AdviceSlip API
    const cacheBusterUrl = `${this.apiUrl}?t=${Date.now()}`;

    return this.http.get<AdviceResponse>(cacheBusterUrl).pipe(
      tap((response) => {
        if (response && response.slip) {
          this.currentAdvice.set(response.slip);
        } else {
          this.errorMessage.set('Received an unexpected response format from the server.');
        }
      }),
      catchError((error) => {
        console.error('Failed to fetch advice slip:', error);
        this.errorMessage.set('Oopsie! Could not fetch a new advice slip. Please check your connection.');
        return of(null);
      }),
      finalize(() => {
        this.isLoading.set(false);
      })
    );
  }

  fetchAdviceById(id: number): Observable<AdviceResponse | null> {
    this.isLoading.set(true);
    this.errorMessage.set(null);

    return this.http.get<AdviceResponse>(`${this.apiUrl}/${id}`).pipe(
      tap((response) => {
        if (response && response.slip) {
          this.currentAdvice.set(response.slip);
        }
      }),
      catchError((error) => {
        console.error(`Failed to fetch advice ID ${id}:`, error);
        this.errorMessage.set(`Could not retrieve advice #${id}.`);
        return of(null);
      }),
      finalize(() => {
        this.isLoading.set(false);
      })
    );
  }
}