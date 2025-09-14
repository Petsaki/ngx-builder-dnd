import { ChangeDetectionStrategy, Component, ContentChild, Input, TemplateRef, Type } from '@angular/core';
import { TDraggableData } from '../../models/draggable-item.model';
import { DraggableTemplateDirective } from '../../directives/draggable-template.directive';
import { PreviewComponent } from '../../models/preview_component.model';

/**
 * DraggableItemsComponent
 *
 * This component renders a list of draggable items.
 *
 * Usage:
 * You can project a custom template for each draggable item using an `<ng-template>`
 * with the structural directive `ngxDraggableTemplate`. The directive provides the item
 * context as `$implicit`.
 *
 * Example:
 * ```
 * <lp-draggable-items [draggableItemList]="items">
 *   <ng-template [ngxDraggableTemplate]="items" let-item>
 *     <div>{{ item.label }}</div>
 *   </ng-template>
 * </lp-draggable-items>
 * ```
 *
 * The `ngxDraggableTemplate` directive is required to register the template and allows
 * type-safe contextual access to each draggable item.
 */
@Component({
  selector: 'ngx-draggable-items',
  templateUrl: './draggable-items.component.html',
  styleUrls: ['./draggable-items.component.sass'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DraggableItemsComponent<TType, Id> {
  @Input() draggableItemList: TDraggableData<TType, Id>[];
  @Input() customPreviewComponent?: Type<PreviewComponent<TDraggableData<TType, Id>>>;

  private _useBrowserPreview = false;

  @Input('useBrowserPreview')
  get useBrowserPreview(): boolean {
    return this._useBrowserPreview;
  }

  set useBrowserPreview(value: boolean | string) {
    this._useBrowserPreview = '' + value !== 'false';
  }

  @ContentChild('dragItem', { static: false }) customDraggableTemplate?: TemplateRef<TDraggableData<TType, Id>>;
  @ContentChild(DraggableTemplateDirective, { read: TemplateRef }) DraggableItemRefTemplate?: TemplateRef<{ $implicit: TDraggableData<TType, Id> }>;

  draggableItemTrackBy(index: number, item: TDraggableData<TType, Id>): Id {
    return item.id;
  }

  constructor() {}
}
