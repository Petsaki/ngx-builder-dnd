import { Directive, ElementRef, EventEmitter, OnDestroy, Output } from '@angular/core';

@Directive({
  selector: '[ngxClickOutside]',
})
export class ClickOutsideDirective implements OnDestroy {
  @Output() clickOutside = new EventEmitter<void>();
  private listener = (event: MouseEvent): void => this.onClick(event);

  private isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;

  constructor(private el: ElementRef) {
    if (this.isTouchDevice) {
      this.listener = (event: MouseEvent) => this.onClick(event);
      document.addEventListener('click', this.listener, true);
    }
  }

  private onClick(event: MouseEvent): void {
    if (!this.el.nativeElement.contains(event.target)) {
      this.clickOutside.emit();
    }
  }

  ngOnDestroy(): void {
    if (this.listener) {
      document.removeEventListener('click', this.listener, true);
    }
  }
}
