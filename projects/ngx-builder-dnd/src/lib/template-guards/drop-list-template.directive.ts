import { Directive, Input, TemplateRef } from '@angular/core';
import { DndTreeItem } from '../models/dnd-item.model';

/** Define a custom template for drop list items, providing typed context for `$implicit` */
@Directive({
  selector: 'ng-template[ngxDropListTemplate]',
})
export class DropListTemplateDirective<T extends DndTreeItem> {
  /** List of draggable items rendered to the template. */
  @Input('ngxDropListTemplate') items!: T[];

  constructor(public templateRef: TemplateRef<DropListTemplateContext<T>>) {}

  static ngTemplateContextGuard<TItems extends DndTreeItem>(dir: DropListTemplateDirective<TItems>, ctx: unknown): ctx is DropListTemplateContext<TItems> {
    return true;
  }
}

/** Template context for a drop list item. */
export interface DropListTemplateContext<T extends DndTreeItem> {
  $implicit: T;
}
