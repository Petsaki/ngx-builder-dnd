import { ComponentRef, Directive, ElementRef, EnvironmentInjector, Host, Input, OnDestroy, OnInit, Optional, ViewContainerRef } from '@angular/core';
import { combineLatest, Subscription } from 'rxjs';
import { DropIndicatorComponent } from '../components/drop-indicator/drop-indicator.component';
import { DraggableDropBlockDirective } from './draggable-drop-block.directive';
import { BlockTreeItem } from '../models/builder-blocks.model';
import { Edge } from '@atlaskit/pragmatic-drag-and-drop-hitbox/closest-edge';
import { DropTargetBlockDirective } from './drop-target-block.directive';
import { BuilderDropZoneDirective } from './builder-drop-zone.directive';
import { TreeItem } from '../models/tree-state.model';
import { NGX_BUILDER_BLOCK_WRAPPER_ID } from '../utils/builder-blocks.constants';

@Directive({
  selector: '[ngxBuilderBlockDropIndicator]',
})
export class BuilderBlockDropIndicatorDirective implements OnInit, OnDestroy {
  @Input() customContainer?: ViewContainerRef;
  @Input() customDropIndicatorClass?: string;

  private indicatorRef?: ComponentRef<DropIndicatorComponent>;
  private subs = new Subscription();

  constructor(
    private elementRef: ElementRef<HTMLElement>,
    private viewContainerRef: ViewContainerRef,
    private injector: EnvironmentInjector,
    @Optional() @Host() private blockDirective?: DraggableDropBlockDirective<BlockTreeItem<any, any>>,
    @Optional() @Host() private dropTargetBlockDirective?: DropTargetBlockDirective<BlockTreeItem<any, any>>,
    @Optional() @Host() private builderDropZoneDirective?: BuilderDropZoneDirective<TreeItem<any>>,
  ) {}

  ngOnInit(): void {
    const dropDirective = this.blockDirective ?? this.dropTargetBlockDirective ?? this.builderDropZoneDirective;

    if (!dropDirective) {
      throw Error('BuilderBlockDropIndicatorDirective: No compatible directive found. (BuilderDropZoneDirective or blockDirective or dropTargetBlockDirective)');
    }

    // this.showDropIndicator('top');

    this.subs.add(
      combineLatest([dropDirective.dropTarget$, dropDirective.closestEdge$]).subscribe(([state, edge]) => {
        if (state === 'is-dragging-over' && edge) {
          this.showDropIndicator(edge);
        } else {
          this.removeDropIndicator();
        }
      }),
    );
  }

  private showDropIndicator(edge: Edge): void {
    if (this.indicatorRef) {
      this.indicatorRef.setInput('edge', edge);

      return;
    }

    const container = this.customContainer ?? this.viewContainerRef;

    this.indicatorRef = container.createComponent(DropIndicatorComponent, {
      environmentInjector: this.injector,
    });

    if (this.customDropIndicatorClass) this.indicatorRef.location.nativeElement.classList.add(this.customDropIndicatorClass);

    this.indicatorRef.setInput('edge', edge);
    this.indicatorRef.setInput('gap', '0px');

    if (!this.customContainer) {
      const host = this.elementRef.nativeElement;

      const blockWrapperElement = host.closest(`#${NGX_BUILDER_BLOCK_WRAPPER_ID}`);

      blockWrapperElement.appendChild(this.indicatorRef.location.nativeElement);
    }
  }

  private removeDropIndicator(): void {
    this.indicatorRef?.destroy();
    this.indicatorRef = undefined;
  }

  ngOnDestroy(): void {
    this.removeDropIndicator();
    this.subs.unsubscribe();
  }
}
