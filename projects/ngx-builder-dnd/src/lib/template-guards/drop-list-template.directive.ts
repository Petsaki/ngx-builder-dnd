import { Directive, Input, TemplateRef } from '@angular/core';
import { DndTreeItem } from '../models/dnd-item.model';

@Directive({
  selector: 'ng-template[ngxDropListTemplate]',
})
export class DropListTemplateDirective<T extends DndTreeItem> {
  @Input('ngxDropListTemplate') items!: T[];

  constructor(public templateRef: TemplateRef<DropListTemplateContext<T>>) {}

  static ngTemplateContextGuard<TItems extends DndTreeItem>(dir: DropListTemplateDirective<TItems>, ctx: unknown): ctx is DropListTemplateContext<TItems> {
    return true;
  }
}

export interface DropListTemplateContext<T extends DndTreeItem> {
  $implicit: T;
}
