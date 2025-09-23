import { Directive, Input, TemplateRef } from '@angular/core';
import { BlockAction, DefaultActionType } from '../models/block_action_model';

@Directive({
  selector: 'ng-template[ngxBuilderBlockActionTemplate]',
})
export class BuilderBlockActionTemplateDirective<TActionId extends string = DefaultActionType> {
  @Input('ngxBuilderBlockActionTemplate') blocks!: BlockAction<TActionId>[];

  constructor(public templateRef: TemplateRef<BuilderBlockActionTemplateContext<TActionId>>) {}

  static ngTemplateContextGuard<T extends string>(dir: BuilderBlockActionTemplateDirective<T>, ctx: unknown): ctx is BuilderBlockActionTemplateContext<T> {
    return true;
  }
}

export interface BuilderBlockActionTemplateContext<TActionId extends string> {
  $implicit: BlockAction<TActionId>;
}
