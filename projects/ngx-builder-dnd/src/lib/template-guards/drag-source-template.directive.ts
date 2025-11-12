import { Directive, Input } from '@angular/core';
import { DragSourceData } from '../models/drag-source.model';

/** Define a custom template for drag source items, providing typed context for `$implicit` */
@Directive({
  selector: 'ng-template[ngxDragSourceTemplate]',
})
export class DragSourceTemplateDirective<TType, TDragSource extends DragSourceData<TType> = DragSourceData<TType>> {
  /** List of drag source items available to the template. */
  @Input('ngxDragSourceTemplate') list!: TDragSource[];

  static ngTemplateContextGuard<TType, TItem extends DragSourceData<TType>>(dir: DragSourceTemplateDirective<TType, TItem>, ctx: unknown): ctx is DragSourceContext<TType, TItem> {
    return true;
  }
}

/** Template context for a single drag source item. */
export interface DragSourceContext<TType, TDragSource extends DragSourceData<TType> = DragSourceData<TType>> {
  $implicit: TDragSource;
}
