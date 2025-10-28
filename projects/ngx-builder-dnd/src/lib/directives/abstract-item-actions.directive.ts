import { Directive, ElementRef, Input, OnDestroy, OnInit, Optional, Renderer2, Self } from '@angular/core';
import { HoverIndicatorDirective } from './hover-indicator.directive';
import { DragDropZoneDirective } from './drag-drop-zone.directive';
import { BlockTreeItem } from '../models/builder-blocks.model';
import { DropZoneDirective } from './drop-zone.directive';
import { BuilderBlockSelectionService } from '../services/builder-block-selection.service';
import { Subject, takeUntil } from 'rxjs';

@Directive()
export abstract class AbstractItemActionsDirective implements OnInit, OnDestroy {
  protected _disabledDbClick = false;

  @Input('disabledDbClick')
  get disabledDbClick(): boolean {
    return this._disabledDbClick;
  }

  set disabledDbClick(value: boolean | string) {
    this._disabledDbClick = '' + value !== 'false';

    if (this._disabledDbClick && this.removeDblClickListener) {
      this.removeDblClickListener();
      this.removeDblClickListener = undefined;
    } else if (!this._disabledDbClick && !this.removeDblClickListener) {
      this.setDbClickListener();
    }
  }

  protected removeDblClickListener?: () => void;
  protected zoneDirective: DragDropZoneDirective<BlockTreeItem> | DropZoneDirective<BlockTreeItem>;

  protected readonly _destroy$ = new Subject<void>();

  constructor(
    protected el: ElementRef<HTMLElement>,
    protected renderer: Renderer2,
    protected builderBlockSelectionService: BuilderBlockSelectionService,
    @Optional() @Self() protected hoverIndicatorDirective: HoverIndicatorDirective,
    @Optional() @Self() protected dragDropZoneDirective: DragDropZoneDirective<BlockTreeItem>,
    @Optional() @Self() protected dropZoneDirective?: DropZoneDirective<BlockTreeItem>,
  ) {
    this.zoneDirective = this.dragDropZoneDirective ?? this.dropZoneDirective;

    if (!this.zoneDirective) {
      throw Error('AbstractItemActionsDirective: No compatible directive found. (DragDropZoneDirective or DropZoneDirective)');
    }

    if (!this.hoverIndicatorDirective) {
      throw Error('No provider found for HoverIndicatorDirective.');
    }

    this.setDbClickListener();
  }

  ngOnInit(): void {
    this.hoverIndicatorDirective.isHovered$.pipe(takeUntil(this._destroy$)).subscribe((isHovered) => {
      if (isHovered) {
        this.showComponent();
      } else {
        this.hideComponent();
      }
    });

    this.onInit();
  }

  setDbClickListener(): void {
    this.removeDblClickListener = this.renderer.listen(this.el.nativeElement, 'dblclick', (event: MouseEvent) => {
      event.stopPropagation();
      this.builderBlockSelectionService.selectItem(this.zoneDirective.block.id, this.el.nativeElement);
    });
  }

  protected abstract showComponent(): void;
  protected abstract hideComponent(): void;

  protected onInit(): void {}

  protected onDestroy(): void {}

  ngOnDestroy(): void {
    this._destroy$.next();
    this._destroy$.complete();
    this.onDestroy();
  }
}
