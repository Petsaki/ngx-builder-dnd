import { AfterViewInit, Directive, ElementRef, Input, OnDestroy, OnInit } from '@angular/core';
import { BlockTreeItem } from '../models/builder-blocks.model';
import { DropTargetBase } from '../bases/drop-target-base';

@Directive({
  selector: '[ngxDropTargetBlock]',
})
export class DropTargetBlockDirective<T extends BlockTreeItem<any, any>> extends DropTargetBase<T> implements OnInit, AfterViewInit, OnDestroy {
  @Input('ngxDropTargetBlock') block!: T;
  @Input() allowedBlocks!: Array<string | number> | undefined;

  element!: HTMLElement;

  private cleanup: (() => void) | null = null;

  constructor(private el: ElementRef<HTMLElement>) {
    super();
  }

  ngOnInit(): void {
    if (!this.block) {
      throw new Error('DropTargetBlockDirective: No block input provided');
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
