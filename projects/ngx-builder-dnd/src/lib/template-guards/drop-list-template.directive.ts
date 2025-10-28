import { Directive, Input, TemplateRef } from '@angular/core';
import { BlockTreeItem } from '../models/builder-blocks.model';

@Directive({
  selector: 'ng-template[ngxDropListTemplate]',
})
export class DropListTemplateDirective<T extends BlockTreeItem> {
  @Input('ngxDropListTemplate') blocks!: T[];

  constructor(public templateRef: TemplateRef<DropListTemplateContext<T>>) {}

  static ngTemplateContextGuard<TBlocks extends BlockTreeItem>(dir: DropListTemplateDirective<TBlocks>, ctx: unknown): ctx is DropListTemplateContext<TBlocks> {
    return true;
  }
}

export interface DropListTemplateContext<T extends BlockTreeItem> {
  $implicit: T;
}
