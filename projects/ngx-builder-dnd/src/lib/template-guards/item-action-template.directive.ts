import { Directive, Input, TemplateRef } from '@angular/core';
import { BlockAction, DefaultActionType } from '../models/block_action_model';

@Directive({
  selector: 'ng-template[ngxItemActionTemplate]',
})
export class ItemActionTemplateDirective<TActionId extends string = DefaultActionType> {
  @Input('ngxItemActionTemplate') blocks!: BlockAction<TActionId>[];

  constructor(public templateRef: TemplateRef<ItemActionTemplateContext<TActionId>>) {}

  static ngTemplateContextGuard<T extends string>(dir: ItemActionTemplateDirective<T>, ctx: unknown): ctx is ItemActionTemplateContext<T> {
    return true;
  }
}

export interface ItemActionTemplateContext<TActionId extends string> {
  $implicit: BlockAction<TActionId>;
}
