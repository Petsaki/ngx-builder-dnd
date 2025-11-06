import { Directive, ElementRef, OnDestroy } from '@angular/core';
import { isTouchDevice } from '../utils/device.utils';

@Directive({
  selector: '[ngxClickOutside]',
})
export class ClickOutsideDirective implements OnDestroy {
  private listener = (event: MouseEvent): void => this.onClick(event);

  constructor(protected el: ElementRef) {
    if (isTouchDevice) {
      this.listener = (event: MouseEvent) => this.onClick(event);
      document.addEventListener('click', this.listener, true);
    }
  }

  private onClick(event: MouseEvent): void {
    if (!this.el.nativeElement.contains(event.target)) {
      this.emitClickOutside();
    } else {
      this.emitClickInside(event.target as HTMLElement);
    }
  }

  protected emitClickOutside(): void {}

  protected emitClickInside(element: HTMLElement): void {}

  protected onDestroy(): void {}

  ngOnDestroy(): void {
    if (this.listener) {
      document.removeEventListener('click', this.listener, true);
    }

    this.onDestroy();
  }
}
