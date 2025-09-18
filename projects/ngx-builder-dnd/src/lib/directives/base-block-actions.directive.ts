import { Directive, ElementRef, Input, OnDestroy, OnInit, Optional, Renderer2, Self } from '@angular/core';
import { BuilderBlockHoverDirective } from './builder-block-hover.directive';
import { DraggableDropBlockDirective } from './draggable-drop-block.directive';
import { BlockTreeItem } from '../models/builder-blocks.model';
import { DropTargetBlockDirective } from './drop-target-block.directive';
import { BuilderBlockSelectionService } from '../services/builder-block-selection.service';
import { Subject, takeUntil } from 'rxjs';

@Directive()
export abstract class BaseBlockActionsDirective implements OnInit, OnDestroy {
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
  protected dropDirective: DraggableDropBlockDirective<BlockTreeItem<any, any>> | DropTargetBlockDirective<BlockTreeItem<any, any>>;

  protected readonly _destroy$ = new Subject<void>();

  constructor(
    protected el: ElementRef<HTMLElement>,
    protected renderer: Renderer2,
    protected builderBlockSelectionService: BuilderBlockSelectionService,
    @Optional() @Self() protected hostHover: BuilderBlockHoverDirective,
    @Optional() @Self() protected builderBlock: DraggableDropBlockDirective<BlockTreeItem<any, any>>,
    @Optional() @Self() protected dropTargetBlockDirective?: DropTargetBlockDirective<BlockTreeItem<any, any>>,
  ) {
    this.dropDirective = this.builderBlock ?? this.dropTargetBlockDirective;

    if (!this.dropDirective) {
      throw Error('BuilderBlockActionsDirective: No compatible directive found. (DraggableDropBlockDirective or dropTargetBlockDirective)');
    }

    if (!this.hostHover) {
      throw Error('No provider found for BuilderBlockHoverDirective.');
    }

    this.setDbClickListener();
  }

  ngOnInit(): void {
    this.hostHover.isHovered$.pipe(takeUntil(this._destroy$)).subscribe((isHovered) => {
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
      this.builderBlockSelectionService.selectItem(this.dropDirective.block.id, this.el.nativeElement);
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
