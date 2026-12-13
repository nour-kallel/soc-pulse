import { Component, OnInit, inject } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { combineLatest, map } from 'rxjs';
import { AlertService } from '../../services/alert.service';
import { AlertSeverity, AlertStatus } from '../../models/alert.model';
import { AlertCardComponent } from '../alert-card/alert-card.component';

@Component({
  selector: 'app-alert-list',
  standalone: true,
  imports: [AsyncPipe, AlertCardComponent],
  templateUrl: './alert-list.component.html',
})
export class AlertListComponent implements OnInit {
  readonly alertService = inject(AlertService);

  readonly filters: Array<{ label: string; value: 'ALL' | AlertSeverity }> = [
    { label: 'Toutes', value: 'ALL' },
    { label: 'Critique', value: 'CRITICAL' },
    { label: 'Élevée', value: 'HIGH' },
    { label: 'Moyenne', value: 'MEDIUM' },
    { label: 'Faible', value: 'LOW' },
  ];

  readonly activeFilter$ = this.alertService.severityFilter$;
  readonly error$ = this.alertService.error$;

  readonly filteredAlerts$ = combineLatest([
    this.alertService.alerts$,
    this.alertService.severityFilter$,
  ]).pipe(
    map(([alerts, filter]) =>
      filter === 'ALL' ? alerts : alerts.filter((a) => a.severity === filter)
    )
  );

  ngOnInit(): void {
    this.alertService.loadAlerts();
  }

  onStatusChanged(event: { id: string; status: AlertStatus }): void {
    this.alertService.updateStatus(event.id, event.status).subscribe();
  }

  onResolveAlert(id: string): void {
    this.alertService.updateStatus(id, 'RESOLVED').subscribe();
  }

  onDeleteAlert(id: string): void {
    this.alertService.deleteAlert(id).subscribe();
  }
}