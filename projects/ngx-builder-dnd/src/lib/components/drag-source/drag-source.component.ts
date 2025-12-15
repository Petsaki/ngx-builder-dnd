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
import { DragState, getDragSourceItem, DragSourceData } from '../../models/drag-source.model';
import { combine } from '@atlaskit/pragmatic-drag-and-drop/combine';
import { attachInstruction } from '@atlaskit/pragmatic-drag-and-drop-hitbox/list-item';
import { setCustomNativeDragPreview } from '@atlaskit/pragmatic-drag-and-drop/element/set-custom-native-drag-preview';
import { DragPreviewComponent } from '../drag-preview/drag-preview.component';
import { DropOperations } from '../../models/drop-operations.model';
import { PreviewComponent } from '../../models/preview-component.model';
import { NgxBooleanInput, ngxCoerceBooleanProperty } from '../../utils/boolean-property.util';
import { attachClosestEdge, Edge } from '@atlaskit/pragmatic-drag-and-drop-hitbox/closest-edge';
import { inferAxis } from '../../utils/axis.util';

/**
 * Component responsible for defining a draggable source element.
 *
 * It integrates with Atlaskit’s pragmatic drag-and-drop utilities
 * to register an element as a drag origin, manage drag state, and
 * optionally render a custom or default drag preview.
 *
 * **Important:** This component requires a valid `DragSourceData` input.
 *
 * ### Example:
 * ```html
 * <ngx-drag-source
 *   [dragSource]="{ type: 'button', imageUrl: 'imageUrl' }">
 * </ngx-drag-source>
 * ```
 */
@Component({
  selector: 'ngx-drag-source',
  templateUrl: './drag-source.component.html',
  styleUrls: ['./drag-source.component.sass'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DragSourceComponent<TType> implements OnChanges, OnDestroy {
  /** Data describing the drag source, including type and metadata. */
  @Input() dragSource!: DragSourceData<TType>;
  /** Optional custom template used for rendering the drag content. */
  @Input() customTemplate: TemplateRef<{ $implicit: DragSourceData<TType> }>;
  /** Optional Angular component to render as the drag preview. */
  @Input() previewComponent?: Type<PreviewComponent<DragSourceData<TType>>>;
  /** Controls which drop operations are allowed. **Called repeatedly during drag** */
  @Input() operations: DropOperations = {
    'reorder-before': 'available',
    'reorder-after': 'available',
  };
  /** Allowed edges used to determine the closest drop position. **Called repeatedly during drag** */
  @Input() allowedEdges: Edge[] = ['top', 'bottom'];

  private _useBrowserPreview = false;

  /** Enables or disables the browser’s default drag preview. */
  @Input()
  get useBrowserPreview(): boolean {
    return this._useBrowserPreview;
  }

  set useBrowserPreview(value: NgxBooleanInput) {
    this._useBrowserPreview = ngxCoerceBooleanProperty(value);
  }

  @ViewChild('dragSourceRef', { static: true }) dragSourceRef!: ElementRef;

  state = new BehaviorSubject<DragState>('idle');

  private previewComponentRef?: ComponentRef<any>;
  private cleanup: (() => void) | null = null;
  readonly dragClass = 'dragging';

  get draggingClass(): string {
    return this.state.value === 'is-dragging' ? this.dragClass : '';
  }

  constructor(private viewContainerRef: ViewContainerRef) {}

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['dragSource']?.currentValue) {
      this.onItemStateChanges();
    }
  }

  /** Registers the element as a draggable source and optional drop target. */
  onItemStateChanges(): void {
    const element = this.dragSourceRef.nativeElement;

    if (!element) return;

    this.cleanup = combine(
      draggable({
        element,
        getInitialData: () => getDragSourceItem(this.dragSource),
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

                if (this.previewComponent) {
                  const cmpRef = this.viewContainerRef.createComponent(this.previewComponent);

                  cmpRef.setInput('data', this.dragSource);
                  container.appendChild(cmpRef.location.nativeElement);
                  this.previewComponentRef = cmpRef;
                } else {
                  const cmpRef = this.viewContainerRef.createComponent(DragPreviewComponent);

                  cmpRef.setInput('imageUrl', this.dragSource.imageUrl);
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
          const data = { id: this.dragSource.type };

          const edge = attachClosestEdge(null, {
            element,
            input,
            allowedEdges: this.allowedEdges,
          });

          const instruction = attachInstruction(null, {
            input,
            element,
            operations: this.operations,
            axis: inferAxis(this.allowedEdges),
          });

          return { ...data, ...edge, ...instruction };
        },
        canDrop() {
          return false;
        },
      }),
    );
  }

  /** Destroys any existing preview component instance. */
  private cleanupPreview(): void {
    if (this.previewComponentRef) {
      this.previewComponentRef.destroy();
      this.previewComponentRef = undefined;
    }
  }

  ngOnDestroy(): void {
    this.cleanup?.();
    this.state.complete();
  }
}
