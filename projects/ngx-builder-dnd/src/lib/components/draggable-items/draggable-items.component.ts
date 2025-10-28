import { ChangeDetectionStrategy, Component, ContentChild, Input, TemplateRef, Type } from '@angular/core';
import { TDraggableData } from '../../models/draggable-item.model';
import { DragSourceTemplateDirective } from '../../template-guards/drag-source-template.directive';
import { PreviewComponent } from '../../models/preview_component.model';

/**
 * DraggableItemsComponent
 *
 * This component renders a list of draggable items.
 *
 * Usage:
 * You can project a custom template for each draggable item using an `<ng-template>`
 * with the structural directive `ngxDragSourceTemplate`. The directive provides the item
 * context as `$implicit`.
 *
 * Example:
 * ```
 * <ngx-draggable-items [draggableItemList]="items">
 *   <ng-template [ngxDragSourceTemplate]="items" let-item>
 *     <div>{{ item.label }}</div>
 *   </ng-template>
 * </ngx-draggable-items>
 * ```
 *
 * The `ngxDragSourceTemplate` directive is required to register the template and allows
 * type-safe contextual access to each draggable item.
 */
@Component({
  selector: 'ngx-draggable-items',
  templateUrl: './draggable-items.component.html',
  styleUrls: ['./draggable-items.component.sass'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DraggableItemsComponent<TType> {
  @Input() draggableItemList: TDraggableData<TType>[];
  @Input() customPreviewComponent?: Type<PreviewComponent<TDraggableData<TType>>>;

  private _useBrowserPreview = false;

  @Input('useBrowserPreview')
  get useBrowserPreview(): boolean {
    return this._useBrowserPreview;
  }

  set useBrowserPreview(value: boolean | string) {
    this._useBrowserPreview = '' + value !== 'false';
  }

  @ContentChild('dragItem', { static: false }) customDraggableTemplate?: TemplateRef<TDraggableData<TType>>;
  @ContentChild(DragSourceTemplateDirective, { read: TemplateRef }) DraggableItemRefTemplate?: TemplateRef<{ $implicit: TDraggableData<TType> }>;

  draggableItemTrackBy(index: number, _item: TDraggableData<TType>): number {
    return index;
  }

  constructor() {}
}
