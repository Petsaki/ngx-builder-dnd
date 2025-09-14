import {
  ChangeDetectionStrategy,
  Component,
  ComponentRef,
  ElementRef,
  Input,
  OnChanges,
  OnDestroy,
  SimpleChanges,
  TemplateRef,
  Type,
  ViewChild,
  ViewContainerRef,
} from '@angular/core';
import { draggable, dropTargetForElements } from '@atlaskit/pragmatic-drag-and-drop/element/adapter';
import { BehaviorSubject } from 'rxjs';
import { DragState, getDraggableData, TDraggableData } from '../../models/draggable-item.model';
import { combine } from '@atlaskit/pragmatic-drag-and-drop/combine';
import { attachInstruction } from '@atlaskit/pragmatic-drag-and-drop-hitbox/list-item';
import { setCustomNativeDragPreview } from '@atlaskit/pragmatic-drag-and-drop/element/set-custom-native-drag-preview';
import { DragItemPreviewComponent } from '../drag-item-preview/drag-item-preview.component';
import { DropOperations } from '../../models/drop-operations.model';
import { PreviewComponent } from '../../models/preview_component.model';

@Component({
  selector: 'ngx-draggable-item',
  templateUrl: './draggable-item.component.html',
  styleUrls: ['./draggable-item.component.sass'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DraggableItemComponent<TType, Id> implements OnChanges, OnDestroy {
  @Input() draggableItem!: TDraggableData<TType, Id>;
  @Input() customDraggableTemplate: TemplateRef<{ $implicit: TDraggableData<TType, Id> }>;
  @Input() customPreviewComponent?: Type<PreviewComponent<TDraggableData<TType, Id>>>;

  private _useBrowserPreview = false;

  @Input('useBrowserPreview')
  get useBrowserPreview(): boolean {
    return this._useBrowserPreview;
  }

  set useBrowserPreview(value: boolean | string) {
    this._useBrowserPreview = '' + value !== 'false';
  }

  @ViewChild('draggableItemRef', { static: true }) draggableItemRef!: ElementRef;

  state = new BehaviorSubject<DragState>('idle');

  private previewComponentRef?: ComponentRef<any>;
  private cleanup: (() => void) | null = null;
  readonly dragClass = 'dragging';
  readonly operations: DropOperations = {
    'reorder-before': 'available',
    'reorder-after': 'available',
  };

  get draggingClass(): string {
    return this.state.value === 'is-dragging' ? this.dragClass : '';
  }

  constructor(private viewContainerRef: ViewContainerRef) {}

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['draggableItem']?.currentValue) {
      this.onItemStateChanges();
    }
  }

  onItemStateChanges(): void {
    const element = this.draggableItemRef.nativeElement;

    if (!element) return;

    this.cleanup = combine(
      draggable({
        element,
        getInitialData: () => getDraggableData(this.draggableItem),
        onDragStart: () => this.state.next('is-dragging'),
        onDrop: () => {
          this.state.next('idle');
          this.cleanupPreview();
        },
        ...(!this.useBrowserPreview && {
          onGenerateDragPreview: ({ nativeSetDragImage }) => {
            setCustomNativeDragPreview({
              nativeSetDragImage,
              render: ({ container }) => {
                if (this.previewComponentRef) {
                  this.previewComponentRef.destroy();
                  this.previewComponentRef = undefined;
                }

                if (this.customPreviewComponent) {
                  const cmpRef = this.viewContainerRef.createComponent(this.customPreviewComponent);

                  cmpRef.setInput('data', this.draggableItem);
                  container.appendChild(cmpRef.location.nativeElement);
                  this.previewComponentRef = cmpRef;
                } else {
                  const cmpRef = this.viewContainerRef.createComponent(DragItemPreviewComponent);

                  cmpRef.setInput('icon', this.draggableItem.icon);
                  container.appendChild(cmpRef.location.nativeElement);
                  this.previewComponentRef = cmpRef;
                }
              },
            });
          },
        }),
      }),
      dropTargetForElements({
        element,
        getData: ({ input, element }) => {
          const data = { id: this.draggableItem.type };

          return attachInstruction(data, {
            input,
            element,
            operations: this.operations,
          });
        },
        canDrop() {
          return false;
        },
      }),
    );
  }

  private cleanupPreview(): void {
    if (this.previewComponentRef) {
      this.previewComponentRef.destroy();
      this.previewComponentRef = undefined;
    }
  }

  ngOnDestroy(): void {
    this.cleanup?.();
  }
}
