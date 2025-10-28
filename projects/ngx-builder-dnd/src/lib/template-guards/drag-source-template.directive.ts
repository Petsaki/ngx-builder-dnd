import { Directive, Input } from '@angular/core';
import { TDraggableData } from '../models/draggable-item.model';

@Directive({
  selector: 'ng-template[ngxDragSourceTemplate]',
})
export class DragSourceTemplateDirective<TType, TDraggable extends TDraggableData<TType> = TDraggableData<TType>> {
  @Input('ngxDragSourceTemplate') list!: TDraggable[];

  static ngTemplateContextGuard<TType, TItem extends TDraggableData<TType>>(dir: DragSourceTemplateDirective<TType, TItem>, ctx: unknown): ctx is DragSourceContext<TType, TItem> {
    return true;
  }
}

interface DragSourceContext<TType, TDraggable extends TDraggableData<TType> = TDraggableData<TType>> {
  $implicit: TDraggable;
}
