import { Pipe, PipeTransform } from '@angular/core';
import { AlertSeverity } from '../models/alert.model';

export interface SeverityVisual {
  label: string;
  classes: string;
}

@Pipe({
  name: 'severityBadge',
  standalone: true,
})
export class SeverityBadgePipe implements PipeTransform {
  private readonly styles: Record<AlertSeverity, SeverityVisual> = {
    CRITICAL: {
      label: 'Critique',
      classes: 'bg-rose-950 text-rose-300 border-rose-500/60',
    },
    HIGH: {
      label: 'Élevée',
      classes: 'bg-orange-950 text-orange-300 border-orange-500/60',
    },
    MEDIUM: {
      label: 'Moyenne',
      classes: 'bg-amber-950 text-amber-300 border-amber-500/60',
    },
    LOW: {
      label: 'Faible',
      classes: 'bg-emerald-950 text-emerald-300 border-emerald-500/60',
    },
  };

  transform(severity: AlertSeverity | undefined): SeverityVisual {
    return severity ? this.styles[severity] : this.styles.MEDIUM;
  }
}