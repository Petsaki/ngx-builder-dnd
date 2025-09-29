import { Directive, Input } from '@angular/core';
import { TDraggableData } from '../models/draggable-item.model';

@Directive({
  selector: 'ng-template[ngxDraggableTemplate]',
})
export class DraggableTemplateDirective<TType, TDraggable extends TDraggableData<TType> = TDraggableData<TType>> {
  @Input('ngxDraggableTemplate') list!: TDraggable[];

  static ngTemplateContextGuard<TType, TItem extends TDraggableData<TType>>(
    dir: DraggableTemplateDirective<TType, TItem>,
    ctx: unknown,
  ): ctx is DraggableItemContext<TType, TItem> {
    return true;
  }
}

interface DraggableItemContext<TType, TDraggable extends TDraggableData<TType> = TDraggableData<TType>> {
  $implicit: TDraggable;
}
