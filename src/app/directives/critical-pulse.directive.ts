import { Directive, ElementRef, Input, OnChanges, Renderer2 } from '@angular/core';
import { AlertSeverity, AlertStatus } from '../models/alert.model';

@Directive({
  selector: '[appCriticalPulse]',
  standalone: true,
})
export class CriticalPulseDirective implements OnChanges {
  @Input('appCriticalPulse') severity: AlertSeverity = 'LOW';
  @Input() alertStatus: AlertStatus = 'NEW';

  private readonly highlightClasses = [
    'border-rose-500',
    'ring-2',
    'ring-rose-500/40',
    'shadow-lg',
    'shadow-rose-950/60',
  ]; //liste des styles visuels pour les appliqués a la balise html ciblée 

  constructor(
    private readonly el: ElementRef<HTMLElement>,
    private readonly renderer: Renderer2 //outil pour faire des changeents depuis la directive sur un element html précis 
  ) {}

  ngOnChanges(): void {
    const shouldHighlight =
      this.severity === 'CRITICAL' && this.alertStatus !== 'RESOLVED';
//si shouldHighLight est true , classes CSS vont etre ajoutés sinon elle vont ztre supprimés via renderer2
    for (const cls of this.highlightClasses) {
      if (shouldHighlight) {
        this.renderer.addClass(this.el.nativeElement, cls);
      } else {
        this.renderer.removeClass(this.el.nativeElement, cls);
      }
    }
  }
}