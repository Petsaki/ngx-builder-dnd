import { Directive, Input, TemplateRef } from '@angular/core';
import { BlockTreeItem } from '../models/builder-blocks.model';

@Directive({
  selector: 'ng-template[ngxBuilderBlockTemplate]',
})
export class BuilderBlockTemplateDirective<T extends BlockTreeItem<any>> {
  @Input('ngxBuilderBlockTemplate') blocks!: T[];

  constructor(public templateRef: TemplateRef<BuilderBlockTemplateContext<T>>) {}

  static ngTemplateContextGuard<TBlocks extends BlockTreeItem<any>>(dir: BuilderBlockTemplateDirective<TBlocks>, ctx: unknown): ctx is BuilderBlockTemplateContext<TBlocks> {
    return true;
  }
}

export interface BuilderBlockTemplateContext<T extends BlockTreeItem<any>> {
  $implicit: T;
}
