import { Directive, ElementRef, OnDestroy } from '@angular/core';

@Directive({
  selector: '[ngxClickOutside]',
})
export class ClickOutsideDirective implements OnDestroy {
  private listener = (event: MouseEvent): void => this.onClick(event);

  protected isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;

  constructor(protected el: ElementRef) {
    if (this.isTouchDevice) {
      this.listener = (event: MouseEvent) => this.onClick(event);
      document.addEventListener('click', this.listener, true);
    }
  }

  private onClick(event: MouseEvent): void {
    if (!this.el.nativeElement.contains(event.target)) {
      this.emitClickOutside();
    } else {
      this.emitClickInside();
    }
  }

  protected emitClickOutside(): void {}

  protected emitClickInside(): void {}

  protected onDestroy(): void {}

  ngOnDestroy(): void {
    if (this.listener) {
      document.removeEventListener('click', this.listener, true);
    }

    this.onDestroy();
  }
}
