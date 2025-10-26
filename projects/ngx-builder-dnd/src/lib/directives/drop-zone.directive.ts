import { AfterViewInit, Directive, ElementRef, Input, OnDestroy, OnInit } from '@angular/core';
import { BlockTreeItem } from '../models/builder-blocks.model';
import { DropZone } from '../core/drop-zone';

@Directive({
  selector: '[ngxDropZone]',
})
export class DropZoneDirective<T extends BlockTreeItem> extends DropZone<T> implements OnInit, AfterViewInit, OnDestroy {
  @Input('ngxDropZone') block!: T;
  @Input() allowedBlocks!: Array<string | number> | undefined;

  element!: HTMLElement;

  private cleanup: (() => void) | null = null;

  constructor(private el: ElementRef<HTMLElement>) {
    super();
  }

  ngOnInit(): void {
    if (!this.block) {
      throw new Error('DropZoneDirective: No block input provided');
    }

    this.element = this.el.nativeElement;
  }

  ngAfterViewInit(): void {
    this.cleanup = this.combineDragDrop();
  }

  ngOnDestroy(): void {
    this.cleanup?.();
  }
}
