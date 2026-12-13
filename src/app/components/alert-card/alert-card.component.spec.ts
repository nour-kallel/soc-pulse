import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { describe, beforeEach, it, expect, vi } from 'vitest';
import { AlertCardComponent } from './alert-card.component';
import { SecurityAlert } from '../../models/alert.model';

describe('AlertCardComponent', () => {
  let fixture: ComponentFixture<AlertCardComponent>;
  let component: AlertCardComponent;

  const sampleAlert: SecurityAlert = {
    id: '1',
    title: 'Alerte test',
    sourceIp: '192.168.1.10',
    ruleName: 'RULE_01',
    severity: 'CRITICAL',
    status: 'NEW',
    riskScore: 90,
    detectedAt: '2026-11-21T08:00:00Z',
    description: 'Détail test',
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AlertCardComponent],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(AlertCardComponent);
    component = fixture.componentInstance;
    component.alert = sampleAlert;
    fixture.detectChanges();
  });

  it('émet deleteClicked lorsqu’on clique sur Supprimer', () => {
    const emitSpy = vi.spyOn(component.deleteClicked, 'emit');
    const btn: HTMLButtonElement = fixture.nativeElement.querySelector('button');
    btn.click();
    expect(emitSpy).toHaveBeenCalledWith('1');
  });
});