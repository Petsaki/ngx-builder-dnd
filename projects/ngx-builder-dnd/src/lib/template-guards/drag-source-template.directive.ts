import { Directive, Input } from '@angular/core';
import { DragSourceData } from '../models/drag-source.model';

@Directive({
  selector: 'ng-template[ngxDragSourceTemplate]',
})
export class DragSourceTemplateDirective<TType, TDragSource extends DragSourceData<TType> = DragSourceData<TType>> {
  @Input('ngxDragSourceTemplate') list!: TDragSource[];

  static ngTemplateContextGuard<TType, TItem extends DragSourceData<TType>>(dir: DragSourceTemplateDirective<TType, TItem>, ctx: unknown): ctx is DragSourceContext<TType, TItem> {
    return true;
  }
}

interface DragSourceContext<TType, TDragSource extends DragSourceData<TType> = DragSourceData<TType>> {
  $implicit: TDragSource;
}
