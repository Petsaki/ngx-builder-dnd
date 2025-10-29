import { Directive, Input, TemplateRef } from '@angular/core';
import { DndTreeItem } from '../models/dnd-item.model';

@Directive({
  selector: 'ng-template[ngxDropListTemplate]',
})
export class DropListTemplateDirective<T extends DndTreeItem> {
  @Input('ngxDropListTemplate') blocks!: T[];

  constructor(public templateRef: TemplateRef<DropListTemplateContext<T>>) {}

  static ngTemplateContextGuard<TBlocks extends DndTreeItem>(dir: DropListTemplateDirective<TBlocks>, ctx: unknown): ctx is DropListTemplateContext<TBlocks> {
    return true;
  }
}

export interface DropListTemplateContext<T extends DndTreeItem> {
  $implicit: T;
}
