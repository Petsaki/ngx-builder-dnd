import { Injectable } from '@angular/core';
import { find, getPathToItem, hasChildren, insertAfter, remove } from '../../../projects/ngx-builder-dnd/src/lib/utils/builder-blocks.util';
import { BuilderBlockSelectionService } from '../../../projects/ngx-builder-dnd/src/lib/services/builder-block-selection.service';
import { take } from 'rxjs';
import { ElementDragPayload } from '@atlaskit/pragmatic-drag-and-drop/dist/types/internal-types';
import { isDraggableData, TDraggableData } from '../../../projects/ngx-builder-dnd/src/lib/models/draggable-item.model';
import { DemoTDraggableData, EmailDropItem } from '../app.component';
import { structureConfigMap } from '../models/structure.model';

@Injectable()
export class BuilderService {
  blockId = 0;

  list: any[] = [];

  constructor(private _builderBlockSelectionService: BuilderBlockSelectionService) {}

  createBlocks = (source: ElementDragPayload): any => {
    if (this.isDemoTDraggableData<DemoTDraggableData<EmailDropItem, any>>(source.data)) {
      switch (source.data.type) {
        case EmailDropItem.Structure:
          const structureId = this.blockId;

          this.blockId = this.blockId + 1;

          const subStructures = Array.from({ length: structureConfigMap[source.data.id].columns }, (_, index: number) => {
            const subStructureId = this.blockId;

            this.blockId = this.blockId + 1;

            return {
              id: subStructureId,
              type: EmailDropItem.SubStructure,
              name: 'sub-structure',
              previewIcon: '',
              children: [],
            };
          });

          return {
            id: structureId,
            children: subStructures,
            name: 'structure',
            previewIcon: 'delete',
            type: EmailDropItem.Structure,
          };

        case EmailDropItem.Content:
          const contentId = this.blockId;

          this.blockId = this.blockId + 1;

          return {
            id: contentId,
            children: [],
            name: 'block',
            previewIcon: 'delete',
            type: EmailDropItem.Content,
          };
        default:
          break;
      }
    }
  };

  isDemoTDraggableData<T extends DemoTDraggableData<any, any> = DemoTDraggableData<any, any>>(data: Record<string | symbol, unknown>): data is T {
    return data?.['id'] !== undefined && !!isDraggableData<TDraggableData<EmailDropItem>>(data);
  }

  removeBlock(id: any): void {
    const newList = remove(this.list, id);

    this.list.length = 0;

    this.list.push(...newList);

    this._builderBlockSelectionService.selectedItem$.pipe(take(1)).subscribe((selectedItem) => {
      if (!selectedItem) return;

      const selectedItemExists = find(this.list, selectedItem.itemId);

      if (!selectedItemExists) this._builderBlockSelectionService.clearSelection();
    });
  }

  cloneBlock(id: any): void {
    const selectedItemExists = structuredClone(find(this.list, id));

    this.assignIds(selectedItemExists);

    const newList = insertAfter(this.list, id, selectedItemExists);

    this.list.length = 0;
    this.list.push(...newList);
  }

  subStructureMaxChildrenValidation(subStructureId: any): boolean {
    const parentId = getPathToItem({ current: this.list, targetId: subStructureId }).pop();

    const parentStructure = structuredClone(find(this.list, parentId));

    return parentStructure.children.length >= 5;
  }

  private assignIds(item: any): void {
    const newId = this.blockId++;

    item.id = newId;

    if (hasChildren(item)) {
      for (const child of item.children) {
        this.assignIds(child);
      }
    }
  }
}
