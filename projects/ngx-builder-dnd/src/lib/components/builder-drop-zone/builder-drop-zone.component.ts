import { ChangeDetectionStrategy, Component, ContentChild, ElementRef, Input, TemplateRef, ViewChild } from '@angular/core';
import { TreeItem } from '../../models/tree-state.model';
import { ElementDragPayload } from '@atlaskit/pragmatic-drag-and-drop/dist/types/internal-types';
import { BuilderBlocksSandbox } from '../../sandboxes/builder-blocks.sandbox';
import { DropListTemplateContext, DropListTemplateDirective } from '../../template-guards/drop-list-template.directive';
import { BlockTreeItem } from '../../models/builder-blocks.model';

/**
 * BuilderDropZoneComponent
 *
 * This component renders a droppable zone that displays a list of builder blocks,
 * supports drag-and-drop functionality, and allows projection of a custom block template.
 *
 * Inputs:
 * - `list`: A `BehaviorSubject` that holds the list of `TreeItem`s.
 * - `createItem`: A factory function to create a new `TreeItem` from a drag payload.
 * - `contentTemplate`: A required `TemplateRef` used to render the list of blocks.
 * - `emptyTemplate`: An optional template to render when the list is empty.
 *
 * Usage:
 * You can project a custom template for rendering each block using an `<ng-template>`
 * with the structural directive `ngxDropListTemplate`. This directive provides the list context
 * as `$implicit` and allows for type-safe access to the list items.
 *
 * Example:
 * ```
 * <ngx-builder-drop-zone
 *   [list]="blockList$"
 *   [createItem]="createBlock"
 *   [contentTemplate]="blockTemplate"
 *   [emptyTemplate]="emptyStateTemplate">
 *
 *   <ng-template [ngxDropListTemplate]="blockList$ | async" let-blocks>
 *     <div *ngFor="let block of blocks">{{ block.id }}</div>
 *   </ng-template>
 *
 *   <ng-template #emptyStateTemplate>
 *     <div>No blocks available.</div>
 *   </ng-template>
 * </ngx-builder-drop-zone>
 * ```
 *
 * The `ngxDropListTemplate` directive is required to register the projected template,
 * and enables contextual typing within the template for each block.
 */
@Component({
  selector: 'ngx-builder-drop-zone',
  templateUrl: './builder-drop-zone.component.html',
  styleUrls: ['./builder-drop-zone.component.sass'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BuilderDropZoneComponent<T extends BlockTreeItem> {
  @Input() list: T[] = [];
  @Input() createItem: (source: ElementDragPayload) => T;
  @Input() allowedBlocks: Array<string | number> | undefined;
  @Input() contentTemplate!: TemplateRef<DropListTemplateContext<T>>;
  @Input() emptyTemplate: TemplateRef<any>;

  @ContentChild(DropListTemplateDirective, { read: TemplateRef }) builderBlockTemplate?: TemplateRef<DropListTemplateContext<T>>;

  @ViewChild('dropzoneWrapper') dropzoneWrapper?: ElementRef<HTMLElement>;

  constructor(public builderBlocksSandbox: BuilderBlocksSandbox) {}

  blockTrackBy(index: number, item: TreeItem<any>): string {
    return item.id;
  }
}
