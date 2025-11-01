import { Directive, Input, TemplateRef } from '@angular/core';
import { ItemAction, DefaultItemActionType } from '../models/item-action.model';

@Directive({
  selector: 'ng-template[ngxItemActionTemplate]',
})
export class ItemActionTemplateDirective<TActionId extends string = DefaultItemActionType> {
  @Input('ngxItemActionTemplate') itemActions!: ItemAction<TActionId>[];

  constructor(public templateRef: TemplateRef<ItemActionTemplateContext<TActionId>>) {}

  static ngTemplateContextGuard<T extends string>(dir: ItemActionTemplateDirective<T>, ctx: unknown): ctx is ItemActionTemplateContext<T> {
    return true;
  }
}

export interface ItemActionTemplateContext<TActionId extends string> {
  $implicit: ItemAction<TActionId>;
}
