import { ComponentRef, Directive, ElementRef, EnvironmentInjector, Self, Input, OnDestroy, OnInit, Optional, ViewContainerRef, OnChanges, SimpleChanges } from '@angular/core';
import { combineLatest, Subscription } from 'rxjs';
import { DropIndicatorComponent } from '../components/drop-indicator/drop-indicator.component';
import { DragDropZoneDirective } from './drag-drop-zone.directive';
import { DndTreeItem } from '../models/dnd-item.model';
import { Edge } from '@atlaskit/pragmatic-drag-and-drop-hitbox/closest-edge';
import { DropZoneDirective } from './drop-zone.directive';
import { DropListDirective } from './drop-list.directive';
import { TreeItem } from '../models/tree-state.model';
import { type Instruction } from '@atlaskit/pragmatic-drag-and-drop-hitbox/list-item';

/**
 * Displays a visual **drop indicator** when an item is dragged over a compatible drop zone.
 *
 * **Important:** This directive requires the following providers on the same element:
 *  - Either `DragDropZoneDirective` or `DropZoneDirective` or `DropListDirective`
 *
 *  If any of these are missing, an error will be thrown at runtime.
 *
 * ### Example:
 * ```html
 * <div
 *  [ngxDragDropZone]="item"
 *  ngxDropIndicator
 * >
 *  Draggable item with drop indicator
 * </div>
 * ```
 */
@Directive({
  selector: '[ngxDropIndicator]',
})
export class DropIndicatorDirective implements OnInit, OnChanges, OnDestroy {
  /** Optional container where the drop indicator component should be created. */
  @Input() customContainer?: ViewContainerRef;
  /** Optional element container to which the drop indicator's DOM node will be appended. */
  @Input() customElementContainer?: HTMLElement;
  /** Custom CSS class applied to the drop indicator element. */
  @Input() customDropIndicatorClass?: string;

  private zoneDirective: DragDropZoneDirective<DndTreeItem> | DropZoneDirective<DndTreeItem> | DropListDirective<TreeItem<any>>;
  private indicatorRef?: ComponentRef<DropIndicatorComponent>;
  private subs = new Subscription();

  private readonly dropIndicatorClass = 'ngx-builder-item--drop-indicator';

  constructor(
    private elementRef: ElementRef<HTMLElement>,
    private viewContainerRef: ViewContainerRef,
    private injector: EnvironmentInjector,
    @Optional() @Self() private dragDropZoneDirective?: DragDropZoneDirective<DndTreeItem>,
    @Optional() @Self() private dropZoneDirective?: DropZoneDirective<DndTreeItem>,
    @Optional() @Self() private dropListDirective?: DropListDirective<TreeItem<any>>,
  ) {}

  /**
   * On init, detects which directive this indicator should attach to and starts
   * observing its drag-over state.
   */
  ngOnInit(): void {
    this.zoneDirective = this.dragDropZoneDirective ?? this.dropZoneDirective ?? this.dropListDirective;

    if (!this.zoneDirective) {
      throw Error('DropIndicatorDirective: No compatible directive found. (DropListDirective or DragDropZoneDirective or DropZoneDirective)');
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

  /**
   * Observes the drag/drop state from the parent directive.
   * Displays or removes the indicator based on current drag-over state.
   */
  private observeDropState(): void {
    if (!this.zoneDirective) return;

    combineLatest([this.zoneDirective.dropTarget$, this.zoneDirective.closestEdge$, this.zoneDirective.instruction$]).subscribe(([state, edge, instruction]) => {
      if (state === 'is-dragging-over' && edge && instruction) {
        this.showDropIndicator(edge, instruction);
      } else {
        this.removeDropIndicator();
      }
    });
  }

  /**
   * Creates or updates the drop indicator component,
   * positioning it according to the closest edge of the drop target.
   */
  private showDropIndicator(edge: Edge, instruction: Instruction): void {
    if (this.indicatorRef) {
      this.indicatorRef.setInput('edge', edge);
      this.indicatorRef.setInput('instruction', instruction);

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
    this.indicatorRef.setInput('instruction', instruction);
    this.indicatorRef.setInput('gap', '0px');
  }

  /** Removes the drop indicator component and cleans up its reference. */
  private removeDropIndicator(): void {
    this.indicatorRef?.destroy();
    this.indicatorRef = undefined;
  }

  ngOnDestroy(): void {
    this.removeDropIndicator();
    this.subs.unsubscribe();
  }
}
