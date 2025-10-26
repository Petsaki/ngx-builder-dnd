import { ComponentRef, Directive, ElementRef, EnvironmentInjector, Self, Input, OnDestroy, OnInit, Optional, ViewContainerRef, OnChanges, SimpleChanges } from '@angular/core';
import { combineLatest, Subscription } from 'rxjs';
import { DropIndicatorComponent } from '../components/drop-indicator/drop-indicator.component';
import { DragDropZoneDirective } from './drag-drop-zone.directive';
import { BlockTreeItem } from '../models/builder-blocks.model';
import { Edge } from '@atlaskit/pragmatic-drag-and-drop-hitbox/closest-edge';
import { DropZoneDirective } from './drop-zone.directive';
import { BuilderDropZoneDirective } from './builder-drop-zone.directive';
import { TreeItem } from '../models/tree-state.model';

@Directive({
  selector: '[ngxBuilderBlockDropIndicator]',
})
export class BuilderBlockDropIndicatorDirective implements OnInit, OnChanges, OnDestroy {
  @Input() customContainer?: ViewContainerRef;
  @Input() customElementContainer?: HTMLElement;
  @Input() customDropIndicatorClass?: string;

  private zoneDirective: DragDropZoneDirective<BlockTreeItem> | DropZoneDirective<BlockTreeItem> | BuilderDropZoneDirective<TreeItem<any>>;
  private indicatorRef?: ComponentRef<DropIndicatorComponent>;
  private subs = new Subscription();

  private readonly dropIndicatorClass = 'ngx-builder-item--drop-indicator';

  constructor(
    private elementRef: ElementRef<HTMLElement>,
    private viewContainerRef: ViewContainerRef,
    private injector: EnvironmentInjector,
    @Optional() @Self() private blockDirective?: DragDropZoneDirective<BlockTreeItem>,
    @Optional() @Self() private dropZoneDirective?: DropZoneDirective<BlockTreeItem>,
    @Optional() @Self() private builderDropZoneDirective?: BuilderDropZoneDirective<TreeItem<any>>,
  ) {}

  ngOnInit(): void {
    this.zoneDirective = this.blockDirective ?? this.dropZoneDirective ?? this.builderDropZoneDirective;

    if (!this.zoneDirective) {
      throw Error('BuilderBlockDropIndicatorDirective: No compatible directive found. (BuilderDropZoneDirective or blockDirective or DropZoneDirective)');
    }

    this.elementRef.nativeElement.classList.add(this.dropIndicatorClass);

    this.subs.add(this.observeDropState());
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['customContainer'] && changes['customContainer']?.currentValue) {
      this.removeDropIndicator();
      this.observeDropState();
    }
  }

  private observeDropState(): void {
    if (!this.zoneDirective) return;
    // this.showDropIndicator('top');

    combineLatest([this.zoneDirective.dropTarget$, this.zoneDirective.closestEdge$]).subscribe(([state, edge]) => {
      if (state === 'is-dragging-over' && edge) {
        this.showDropIndicator(edge);
      } else {
        this.removeDropIndicator();
      }
    });
  }

  private showDropIndicator(edge: Edge): void {
    if (this.indicatorRef) {
      this.indicatorRef.setInput('edge', edge);

      return;
    }

    if (this.customElementContainer) {
      this.indicatorRef = this.viewContainerRef.createComponent(DropIndicatorComponent, {
        environmentInjector: this.injector,
      });

      this.customElementContainer.appendChild(this.indicatorRef.location.nativeElement);
    } else {
      const container = this.customContainer ?? this.viewContainerRef;

      this.indicatorRef = container.createComponent(DropIndicatorComponent, {
        environmentInjector: this.injector,
      });

      if (this.viewContainerRef === container) this.elementRef.nativeElement.appendChild(this.indicatorRef.location.nativeElement);
    }

    if (this.customDropIndicatorClass) this.indicatorRef.location.nativeElement.classList.add(this.customDropIndicatorClass);

    this.indicatorRef.setInput('edge', edge);
    this.indicatorRef.setInput('gap', '0px');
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
