import { Component, EventEmitter, Input, Output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DatePipe, DecimalPipe, UpperCasePipe } from '@angular/common';
import { AlertStatus, SecurityAlert } from '../../models/alert.model';
import { SeverityBadgePipe } from '../../pipes/severity-badge.pipe';
import { CriticalPulseDirective } from '../../directives/critical-pulse.directive';

@Component({
  selector: 'app-alert-card',
  standalone: true,
  imports: [
    RouterLink,
    DatePipe,
    DecimalPipe,
    UpperCasePipe,
    SeverityBadgePipe,
    CriticalPulseDirective,
  ],
  templateUrl: './alert-card.component.html',
})
export class AlertCardComponent {
  @Input({ required: true }) alert!: SecurityAlert;
  @Output() statusChanged = new EventEmitter<{ id: string; status: AlertStatus }>();
  @Output() resolveClicked = new EventEmitter<string>();
  @Output() deleteClicked = new EventEmitter<string>();

  onStatusChange(event: Event): void {
    const select = event.target as HTMLSelectElement;
    this.statusChanged.emit({
      id: this.alert.id,
      status: select.value as AlertStatus,
    });
  }

  onResolveClick(): void {
    this.resolveClicked.emit(this.alert.id);
  }
}