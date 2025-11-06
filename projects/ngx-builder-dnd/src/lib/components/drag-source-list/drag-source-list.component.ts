import { ChangeDetectionStrategy, Component, ContentChild, Input, TemplateRef, Type } from '@angular/core';
import { DragSourceData } from '../../models/drag-source.model';
import { DragSourceTemplateDirective } from '../../template-guards/drag-source-template.directive';
import { PreviewComponent } from '../../models/preview-component.model';

/**
 * DragSourceListComponent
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
 * <ngx-drag-source-list [dragSourceList]="items">
 *   <ng-template [ngxDragSourceTemplate]="items" let-item>
 *     <div>{{ item.label }}</div>
 *   </ng-template>
 * </ngx-drag-source-list>
 * ```
 *
 * The `ngxDragSourceTemplate` directive is required to register the template and allows
 * type-safe contextual access to each draggable item.
 */
@Component({
  selector: 'ngx-drag-source-list',
  templateUrl: './drag-source-list.component.html',
  styleUrls: ['./drag-source-list.component.sass'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DragSourceListComponent<TType> {
  @Input() dragSourceList: DragSourceData<TType>[];
  @Input() customPreviewComponent?: Type<PreviewComponent<DragSourceData<TType>>>;

  private _useBrowserPreview = false;

  @Input('useBrowserPreview')
  get useBrowserPreview(): boolean {
    return this._useBrowserPreview;
  }

  set useBrowserPreview(value: boolean | string) {
    this._useBrowserPreview = '' + value !== 'false';
  }

  @ContentChild(DragSourceTemplateDirective, { read: TemplateRef }) customTemplate?: TemplateRef<{ $implicit: DragSourceData<TType> }>;

  dragSourceTrackBy(index: number, _item: DragSourceData<TType>): number {
    return index;
  }

  constructor() {}
}
