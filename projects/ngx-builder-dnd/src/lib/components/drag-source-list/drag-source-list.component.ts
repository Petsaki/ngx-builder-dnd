import { ChangeDetectionStrategy, Component, ContentChild, Input, TemplateRef, Type } from '@angular/core';
import { DragSourceData } from '../../models/drag-source.model';
import { DragSourceTemplateDirective } from '../../template-guards/drag-source-template.directive';
import { PreviewComponent } from '../../models/preview-component.model';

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
  @Input() dragSourceList: DragSourceData<TType>[];
  @Input() previewComponent?: Type<PreviewComponent<DragSourceData<TType>>>;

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
