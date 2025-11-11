import { Directive, Input, TemplateRef } from '@angular/core';
import { ItemAction, DefaultItemActionType } from '../models/item-action.model';

/** Directive to define a custom template for item actions, providing typed context for `$implicit` */
@Directive({
  selector: 'ng-template[ngxItemActionTemplate]',
})
export class ItemActionTemplateDirective<TActionId extends string = DefaultItemActionType> {
  /** Array of actions available to the template. */
  @Input('ngxItemActionTemplate') itemActions!: ItemAction<TActionId>[];

  constructor(public templateRef: TemplateRef<ItemActionTemplateContext<TActionId>>) {}

  static ngTemplateContextGuard<T extends string>(dir: ItemActionTemplateDirective<T>, ctx: unknown): ctx is ItemActionTemplateContext<T> {
    return true;
  }
}

/** Template context for an item action. */
export interface ItemActionTemplateContext<TActionId extends string> {
  $implicit: ItemAction<TActionId>;
}
