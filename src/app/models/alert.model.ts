export type AlertSeverity = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
export type AlertStatus = 'NEW' | 'INVESTIGATING' | 'RESOLVED';

export interface SecurityAlert {
  id: string;
  title: string;
  sourceIp: string;
  ruleName: string;
  severity: AlertSeverity;
  status: AlertStatus;
  riskScore: number;
  detectedAt: string;
  description: string;
}

export type CreateAlertDto = Omit<SecurityAlert, 'id'>;