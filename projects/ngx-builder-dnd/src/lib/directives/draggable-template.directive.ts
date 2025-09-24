import { Directive, Input } from '@angular/core';
import { TDraggableData } from '../models/draggable-item.model';

@Directive({
  selector: 'ng-template[ngxDraggableTemplate]',
})
export class DraggableTemplateDirective<TType, TId, TDraggable extends TDraggableData<TType, TId> = TDraggableData<TType, TId>> {
  @Input('ngxDraggableTemplate') list!: TDraggable[];

  static ngTemplateContextGuard<TType, TId, TItem extends TDraggableData<TType, TId>>(
    dir: DraggableTemplateDirective<TType, TId, TItem>,
    ctx: unknown,
  ): ctx is DraggableItemContext<TType, TId, TItem> {
    return true;
  }
}

interface DraggableItemContext<TType, TId, TDraggable extends TDraggableData<TType, TId> = TDraggableData<TType, TId>> {
  $implicit: TDraggable;
}
