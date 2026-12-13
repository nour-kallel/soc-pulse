import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AsyncPipe } from '@angular/common';
import { map } from 'rxjs';
import { AlertService } from '../../services/alert.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, AsyncPipe],
  templateUrl: './navbar.component.html',
})
export class NavbarComponent {
  private readonly alertService = inject(AlertService); //INJECT POUR RECUPERE LE SERVICE ALERT

  readonly activeCriticalCount$ = this.alertService.alerts$.pipe(
    map(
      (alerts) =>
        alerts.filter((a) => a.severity === 'CRITICAL' && a.status !== 'RESOLVED').length
    ) // transforme cette liste en un seule nombre selon la la liste des alertes uniquement critiques et non résolues 
  );
}