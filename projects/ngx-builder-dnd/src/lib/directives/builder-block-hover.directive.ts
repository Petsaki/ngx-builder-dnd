import { Directive, ElementRef, Self, OnDestroy, OnInit, Optional, Renderer2 } from '@angular/core';
import { BehaviorSubject, Observable, Subject, takeUntil } from 'rxjs';
import { BuilderBlockSelectionService } from '../services/builder-block-selection.service';
import { DraggableDropBlockDirective } from './draggable-drop-block.directive';
import { BlockTreeItem } from '../models/builder-blocks.model';
import { BuilderBlockHoverService } from '../services/builder-block-hover.service';
import { DropTargetBlockDirective } from './drop-target-block.directive';

@Directive({
  selector: '[ngxBuilderBlockHover]',
})
export class BuilderBlockHoverDirective implements OnInit, OnDestroy {
  private readonly element: HTMLElement;
  private readonly hoverClass = 'lp-builder-drop-zone--block__is-hovered';
  private readonly activeClass = 'lp-builder-drop-zone--block__is-active';

  private _isHovered$ = new BehaviorSubject<boolean>(false);
  private readonly _destroy$ = new Subject<void>();

  private isSelected = false;
  private dropDirective: DraggableDropBlockDirective<BlockTreeItem<any, any>> | DropTargetBlockDirective<BlockTreeItem<any, any>>;

  get isHovered$(): Observable<boolean> {
    return this._isHovered$;
  }

  constructor(
    private el: ElementRef,
    private renderer: Renderer2,
    private builderBlockSelectionService: BuilderBlockSelectionService,
    private hoverService: BuilderBlockHoverService,
    @Optional() @Self() private builderBlock?: DraggableDropBlockDirective<BlockTreeItem<any, any>>,
    @Optional() @Self() private dropTargetBlockDirective?: DropTargetBlockDirective<BlockTreeItem<any, any>>,
  ) {
    this.element = el.nativeElement;
  }

  ngOnInit(): void {
    this.dropDirective = this.builderBlock ?? this.dropTargetBlockDirective;

    if (!this.dropDirective) {
      throw Error('BuilderBlockHoverDirective: No compatible directive found. (DraggableDropBlockDirective or dropTargetBlockDirective)');
    }

    this.el.nativeElement.setAttribute(this.hoverService.BUILDER_BLOCK_ATTR, '');

    this.subscribeToBlockSelection();

    this.hoverService.hovered$.pipe(takeUntil(this._destroy$)).subscribe((hoveredEl) => {
      const isHovered = hoveredEl === this.el.nativeElement;

      if (isHovered) {
        this.renderer.addClass(this.element, this.hoverClass);
        this._isHovered$.next(true);
      } else {
        this.clearHoverState();
      }
    });
  }

  subscribeToBlockSelection(): void {
    this.builderBlockSelectionService.selectedItem$.pipe(takeUntil(this._destroy$)).subscribe((selectedItem) => {
      if (selectedItem?.itemId === this.dropDirective.block.id) {
        this.isSelected = true;
        this.renderer.addClass(this.element, this.hoverClass);
        this.renderer.addClass(this.element, this.activeClass);
      } else {
        this.isSelected = false;
        this.clearHoverState();
        this.renderer.removeClass(this.element, this.activeClass);
      }
    });
  }

  private clearHoverState(): void {
    if (!this.isSelected) {
      this.renderer.removeClass(this.element, this.hoverClass);
    }

    this._isHovered$.next(false);
  }

  ngOnDestroy(): void {
    this._destroy$.next();
    this._destroy$.complete();
  }
}
