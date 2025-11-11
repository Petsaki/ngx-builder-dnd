import { Directive, ElementRef, OnDestroy } from '@angular/core';
import { isTouchDevice } from '../utils/device.utils';

/**
 * Detects click events occurring outside of the host element.
 */
@Directive({
  selector: '[ngxClickOutside]',
})
export class ClickOutsideDirective implements OnDestroy {
  private listener = (event: MouseEvent): void => this.onClick(event);

  constructor(protected el: ElementRef) {
    // Register listener only on touch devices to improve performance.
    if (isTouchDevice) {
      this.listener = (event: MouseEvent) => this.onClick(event);
      document.addEventListener('click', this.listener, true);
    }
  }

  /**
   * Handles all document click events and determines whether the click
   * occurred inside or outside the host element.
   */
  private onClick(event: MouseEvent): void {
    if (!this.el.nativeElement.contains(event.target)) {
      this.emitClickOutside();
    } else {
      this.emitClickInside(event.target as HTMLElement);
    }
  }

  /** Triggered when a click occurs outside of the host element. */
  protected emitClickOutside(): void {}

  /** Triggered when a click occurs inside the host element. */
  protected emitClickInside(element: HTMLElement): void {}

  /** Optional cleanup logic for subclasses. */
  protected onDestroy(): void {}

  /** Remove document listener on destroy to prevent memory leaks. */
  ngOnDestroy(): void {
    if (this.listener) {
      document.removeEventListener('click', this.listener, true);
    }

    this.onDestroy();
  }
}
