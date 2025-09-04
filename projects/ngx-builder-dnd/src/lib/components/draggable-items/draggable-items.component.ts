import { ChangeDetectionStrategy, Component, ContentChild, Input, TemplateRef } from '@angular/core';
import { TDraggableData } from '../../models/draggable-item.model';
import { DraggableTemplateDirective } from '../../directives/draggable-template.directive';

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
export class DraggableItemsComponent<Type, Id> {
  @Input() draggableItemList: TDraggableData<Type, Id>[];

  @ContentChild('dragItem', { static: false }) customDraggableTemplate?: TemplateRef<TDraggableData<Type, Id>>;
  @ContentChild(DraggableTemplateDirective, { read: TemplateRef }) DraggableItemRefTemplate?: TemplateRef<TDraggableData<Type, Id>>;

  draggableItemTrackBy(index: number, item: TDraggableData<Type, Id>): Id {
    return item.id;
  }

  constructor() {}
}
