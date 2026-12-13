import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { DatePipe, DecimalPipe, UpperCasePipe } from '@angular/common';
import { EMPTY, switchMap } from 'rxjs';
import { AlertService } from '../../services/alert.service';
import { SecurityAlert } from '../../models/alert.model';
import { SeverityBadgePipe } from '../../pipes/severity-badge.pipe';

@Component({
  selector: 'app-alert-detail',
  standalone: true,
  imports: [RouterLink, DatePipe, DecimalPipe, UpperCasePipe, SeverityBadgePipe],
  templateUrl: './alert-detail.component.html',
})
export class AlertDetailComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly alertService = inject(AlertService);

  alert: SecurityAlert | null = null;
  errorMessage: string | null = null;

  ngOnInit(): void {
    this.route.paramMap
      .pipe(
        switchMap((params) => {
          const id = params.get('id');
          if (!id) {
            this.errorMessage = "Identifiant d'alerte manquant.";
            return EMPTY;
          }
          return this.alertService.getAlertById(id);
        })
      )
      .subscribe({
        next: (data) => {
          this.alert = data;
          this.errorMessage = null;
        },
        error: () => {
          this.errorMessage = 'Impossible de charger le détail de cette alerte.';
        },
      });
  }

  onDelete(id: string): void {
    this.alertService.deleteAlert(id).subscribe(() => this.router.navigate(['/alerts']));
  }
}