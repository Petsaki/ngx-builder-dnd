import { Directive, Input } from '@angular/core';
import { TDraggableData } from '../models/draggable-item.model';

@Directive({
  selector: 'ng-template[ngxDraggableTemplate]',
})
export class DraggableTemplateDirective<Type, Id> {
  @Input('ngxDraggableTemplate') list!: TDraggableData<Type, Id>[];

  static ngTemplateContextGuard<TType, TId>(dir: DraggableTemplateDirective<TType, TId>, ctx: unknown): ctx is DraggableItemContext<TType, TId> {
    return true;
  }
}

interface DraggableItemContext<Type, Id> {
  $implicit: TDraggableData<Type, Id>;
}
