import { Component, OnInit, inject } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  Validators,
} from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AlertService } from '../../services/alert.service';
import { AlertSeverity, CreateAlertDto } from '../../models/alert.model';

export interface RuleOption {
  value: string;
  label: string;
  description: string;
}

function ipv4Validator(control: AbstractControl): ValidationErrors | null {
  const value = String(control.value ?? '').trim();
  if (!value) return null;
  const ipv4Regex =
    /^(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}$/;
  return ipv4Regex.test(value) ? null : { invalidIpv4: true };
}

@Component({
  selector: 'app-alert-form',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './alert-form.component.html',
})
export class AlertFormComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly alertService = inject(AlertService);
  private readonly router = inject(Router);

  saving = false;

  private readonly defaultRules: RuleOption[] = [
    {
      value: 'SSH_BRUTE_FORCE_DETECTED',
      label: 'SSH_BRUTE_FORCE_DETECTED — Force brute SSH',
      description: 'Multiplication rapide de tentatives de connexion SSH échouées sur un serveur.',
    },
    {
      value: 'INTERNAL_PORT_SCAN',
      label: 'INTERNAL_PORT_SCAN — Scan de ports interne',
      description: 'Une machine interne sonde de nombreux ports réseau pour repérer des services actifs.',
    },
    {
      value: 'LARGE_HTTP_DOWNLOAD',
      label: 'LARGE_HTTP_DOWNLOAD — Téléchargement HTTP volumineux',
      description:
        'Transfert important de données via HTTP pouvant indiquer une exfiltration ou un téléchargement atypique.',
    },
    {
      value: 'PKG_UPDATE_COMPLETED',
      label: 'PKG_UPDATE_COMPLETED — Mise à jour de paquets terminée',
      description: 'Installation standard de correctifs ou paquets système (souvent bénigne ou planifiée).',
    },
    {
      value: 'ENCODED_POWERSHELL_EXEC',
      label: 'ENCODED_POWERSHELL_EXEC — PowerShell encodé',
      description: 'Exécution d’une commande PowerShell encodée, souvent utilisée pour masquer un script.',
    },
    {
      value: 'PRIVILEGED_GROUP_CHANGE',
      label: 'PRIVILEGED_GROUP_CHANGE — Changement de groupe privilégié',
      description: 'Ajout ou modification d’un compte dans un groupe à hauts privilèges (ex. administrateurs).',
    },
    {
      value: 'NEWLY_OBSERVED_DNS_DOMAIN',
      label: 'NEWLY_OBSERVED_DNS_DOMAIN — Domaine DNS récent',
      description: 'Requête DNS vers un nom de domaine récemment apparu ou peu connu sur le réseau.',
    },
    {
      value: 'OFF_HOURS_VPN_LOGIN',
      label: 'OFF_HOURS_VPN_LOGIN — Connexion VPN hors horaires',
      description: 'Authentification VPN détectée en dehors des heures habituelles d’activité.',
    },
    {
      value: 'DNS_TUNNEL_ALERT',
      label: 'DNS_TUNNEL_ALERT — Tunneling DNS suspect',
      description: 'Utilisation détournée du protocole DNS pour faire transiter des données cachées.',
    },
  ];

  ruleOptions: RuleOption[] = [...this.defaultRules];

  readonly form = this.fb.nonNullable.group({
    title: ['', [Validators.required, Validators.minLength(5)]],
    sourceIp: ['', [Validators.required, ipv4Validator]],
    ruleName: ['', Validators.required],
    severity: ['MEDIUM' as AlertSeverity, Validators.required],
    riskScore: [50, [Validators.required, Validators.min(0), Validators.max(100)]],
    description: ['', [Validators.required, Validators.minLength(10)]],
  });

  get selectedRuleInfo(): RuleOption | undefined {
    const currentValue = this.form.controls.ruleName.value;
    return this.ruleOptions.find((r) => r.value === currentValue);
  }

  ngOnInit(): void {
    this.alertService.loadAlerts();
    this.alertService.alerts$.subscribe((alerts) => {
      const knownValues = new Set(this.ruleOptions.map((r) => r.value));
      const extraOptions: RuleOption[] = alerts
        .map((a) => a.ruleName)
        .filter((name): name is string => Boolean(name) && !knownValues.has(name))
        .map((name) => ({
          value: name,
          label: name,
          description: 'Règle détectée dans l’historique des alertes.',
        }));

      if (extraOptions.length > 0) {
        this.ruleOptions = [...this.ruleOptions, ...extraOptions];
      }
    });
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.saving = true;
    const raw = this.form.getRawValue();
    const payload: CreateAlertDto = {
      ...raw,
      status: 'NEW',
      detectedAt: new Date().toISOString(),
    };

    this.alertService.createAlert(payload).subscribe({
      next: () => {
        this.saving = false;
        this.router.navigate(['/alerts']);
      },
      error: () => {
        this.saving = false;
      },
    });
  }
}