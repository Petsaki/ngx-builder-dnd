import { ChangeDetectionStrategy, Component, ContentChild, ElementRef, Input, TemplateRef, ViewChild, ViewEncapsulation } from '@angular/core';
import { TreeItem } from '../../models/tree-state.model';
import { type ElementDropTargetEventBasePayload } from '@atlaskit/pragmatic-drag-and-drop/element/adapter';
import { TreeStateService } from '../../services/tree-state.service';
import { DropListTemplateContext, DropListTemplateDirective } from '../../template-guards/drop-list-template.directive';
import { DndTreeItem } from '../../models/dnd-item.model';
import { Edge } from '@atlaskit/pragmatic-drag-and-drop-hitbox/closest-edge';

/**
 * Renders a droppable zone that displays a list of builder items,
 * supports drag-and-drop functionality, and allows projection of a custom item template.
 *
 *
 * Example:
 * ```
 * <ngx-drag-list
 *   [list]="itemList"
 *   [createItem]="createItem"
 *   [contentTemplate]="itemTemplate"
 *   [emptyTemplate]="emptyStateTemplate">
 *
 *   <ng-template [ngxDropListTemplate]="itemList" let-items>
 *     <div *ngFor="let item of items">{{ item.id }}</div>
 *   </ng-template>
 *
 *   <ng-template #emptyStateTemplate>
 *     <div>No items available.</div>
 *   </ng-template>
 * </ngx-drag-list>
 * ```
 *
 * The `ngxDropListTemplate` directive enables contextual typing within the template for each item.
 */
@Component({
  selector: 'ngx-drag-list',
  templateUrl: './drag-list.component.html',
  styleUrls: ['./drag-list.component.sass'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
})
export class DragListComponent<T extends DndTreeItem> {
  /** The list of items to render within the drag list. */
  @Input() list: T[] = [];
  /**
   * A function that defines how new items are created
   * when a drag payload is dropped into the list.
   */
  @Input() createItem: (args: ElementDropTargetEventBasePayload) => T;
  /** Allowed item types for this drop zone. **Called repeatedly during drag** */
  @Input() allowedItems: Array<string | number> | undefined;
  /** Template reference used to render list content. */
  @Input() contentTemplate!: TemplateRef<DropListTemplateContext<T>>;
  /** Template to render when the list is empty. */
  @Input() emptyTemplate: TemplateRef<any>;
  /** Allowed edges used to determine the closest drop position. **Called repeatedly during drag** */
  @Input() allowedEdges: Edge[] = ['top', 'bottom'];

  @ContentChild(DropListTemplateDirective, { read: TemplateRef }) builderItemTemplate?: TemplateRef<DropListTemplateContext<T>>;

  @ViewChild('dropzoneWrapper') dropzoneWrapper?: ElementRef<HTMLElement>;

  constructor(public treeStateService: TreeStateService) {}

  itemTrackBy(_index: number, item: TreeItem<any>): string {
    return item.id;
  }
}
