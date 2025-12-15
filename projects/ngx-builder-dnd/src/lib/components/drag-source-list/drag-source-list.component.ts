import { ChangeDetectionStrategy, Component, ContentChild, Input, TemplateRef, Type } from '@angular/core';
import { DragSourceData } from '../../models/drag-source.model';
import { DragSourceTemplateDirective } from '../../template-guards/drag-source-template.directive';
import { PreviewComponent } from '../../models/preview-component.model';
import { NgxBooleanInput, ngxCoerceBooleanProperty } from '../../utils/boolean-property.util';
import { DropOperations } from '../../models';
import { Edge } from '@atlaskit/pragmatic-drag-and-drop-hitbox/closest-edge';

/**
 * Renders a list of draggable sources with optional custom templates and previews.
 *
 *
 * ### Example:
 * ```html
 * <ngx-drag-source-list [dragSourceList]="items">
 *   <ng-template [ngxDragSourceTemplate]="items" let-item>
 *     <div class="custom-drag-source">
 *       {{ item.label }}
 *     </div>
 *   </ng-template>
 * </ngx-drag-source-list>
 * ```
 *
 * Provides contextual typing for each drag source through `ngxDragSourceTemplate`.
 */
@Component({
  selector: 'ngx-drag-source-list',
  templateUrl: './drag-source-list.component.html',
  styleUrls: ['./drag-source-list.component.sass'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DragSourceListComponent<TType> {
  /** The list of draggable source items to render. */
  @Input() dragSourceList: DragSourceData<TType>[];
  /** Optional Angular component used as custom drag preview. */
  @Input() previewComponent?: Type<PreviewComponent<DragSourceData<TType>>>;
  /** Controls which drop operations are allowed.  **Called repeatedly during drag** */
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

  @ContentChild(DragSourceTemplateDirective, { read: TemplateRef }) customTemplate?: TemplateRef<{ $implicit: DragSourceData<TType> }>;

  dragSourceTrackBy(index: number, _item: DragSourceData<TType>): number {
    return index;
  }

  constructor() {}
}
