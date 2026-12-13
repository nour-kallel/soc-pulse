import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { BehaviorSubject, Observable, catchError, tap, throwError } from 'rxjs';
import { AlertSeverity, AlertStatus, CreateAlertDto, SecurityAlert } from '../models/alert.model';

@Injectable({
  providedIn: 'root',
})
export class AlertService {
  private readonly apiUrl = 'http://localhost:3001/alerts';

  private readonly alertsSubject = new BehaviorSubject<SecurityAlert[]>([]);
  readonly alerts$: Observable<SecurityAlert[]> = this.alertsSubject.asObservable();

  private readonly severityFilterSubject = new BehaviorSubject<'ALL' | AlertSeverity>('ALL');
  readonly severityFilter$ = this.severityFilterSubject.asObservable();

  private readonly errorSubject = new BehaviorSubject<string | null>(null);
  readonly error$ = this.errorSubject.asObservable();

  constructor(private readonly http: HttpClient) {}

  loadAlerts(): void {
    this.errorSubject.next(null);
    this.http
      .get<SecurityAlert[]>(this.apiUrl)
      .pipe(
        catchError((err) =>
          this.handleError(err, 'Impossible de récupérer les alertes depuis json-server.')
        )
      )
      .subscribe((alerts) => this.alertsSubject.next(alerts));
  }

getAlertById(id: string): Observable<SecurityAlert> {
  return this.http.get<SecurityAlert>(`${this.apiUrl}/${id}`);
}

  createAlert(payload: CreateAlertDto): Observable<SecurityAlert> {
    this.errorSubject.next(null);
    return this.http.post<SecurityAlert>(this.apiUrl, payload).pipe(
      tap((created) => {
        this.alertsSubject.next([created, ...this.alertsSubject.value]);
      }),
      catchError((err) =>
        this.handleError(err, "Erreur lors de l'enregistrement de l'alerte.")
      )
    );
  }

  updateStatus(id: string, status: AlertStatus): Observable<SecurityAlert> {
    this.errorSubject.next(null);
    return this.http.patch<SecurityAlert>(`${this.apiUrl}/${id}`, { status }).pipe(
      tap((updated) => {
        this.alertsSubject.next(
          this.alertsSubject.value.map((a) => (a.id === id ? updated : a))
        );
      }),
      catchError((err) =>
        this.handleError(err, 'Erreur lors de la mise à jour du statut.')
      )
    );
  }

  deleteAlert(id: string): Observable<void> {
    this.errorSubject.next(null);
    return this.http.delete<void>(`${this.apiUrl}/${id}`).pipe(
      tap(() => {
        this.alertsSubject.next(this.alertsSubject.value.filter((a) => a.id !== id));
      }),
      catchError((err) =>
        this.handleError(err, "Erreur lors de la suppression de l'alerte.")
      )
    );
  }

  setSeverityFilter(filter: 'ALL' | AlertSeverity): void {
    this.severityFilterSubject.next(filter);
  }

  private handleError(error: HttpErrorResponse, message: string): Observable<never> {
    console.error('AlertService HTTP Error:', error);
    this.errorSubject.next(message);
    return throwError(() => new Error(message));
  }
}