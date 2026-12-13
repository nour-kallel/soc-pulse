import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { AlertService } from './alert.service';
import { SecurityAlert } from '../models/alert.model';

describe('AlertService', () => {
  let service: AlertService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(AlertService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('charge la liste des alertes depuis json-server', () => {
    const mockData: SecurityAlert[] = [
      {
        id: '10',
        title: 'Test intrusion',
        sourceIp: '10.0.0.9',
        ruleName: 'TEST_RULE',
        severity: 'HIGH',
        status: 'NEW',
        riskScore: 80,
        detectedAt: '2026-11-21T08:00:00Z',
        description: 'Description test',
      },
    ];

    service.loadAlerts();
    const req = httpMock.expectOne('http://localhost:3000/alerts');
    expect(req.request.method).toBe('GET');
    req.flush(mockData);

    service.alerts$.subscribe((list) => {
      expect(list.length).toBe(1);
      expect(list[0].title).toBe('Test intrusion');
    });
  });
});