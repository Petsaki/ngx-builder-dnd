import { Directive, Input, TemplateRef } from '@angular/core';
import { TreeItem } from '../models/tree-state.model';

@Directive({
  selector: 'ng-template[ngxBuilderBlockTemplate]',
})
export class BuilderBlockTemplateDirective<T extends TreeItem<any>> {
  @Input('ngxBuilderBlockTemplate') blocks!: T[];

  constructor(public templateRef: TemplateRef<BuilderBlockTemplateContext<T>>) {}

  static ngTemplateContextGuard<TBlocks extends TreeItem<any>>(dir: BuilderBlockTemplateDirective<TBlocks>, ctx: unknown): ctx is BuilderBlockTemplateContext<TBlocks> {
    return true;
  }
}

export interface BuilderBlockTemplateContext<T extends TreeItem<any>> {
  $implicit: T;
}
