import { Injectable } from '@angular/core';
import { find, getPathToItem, insertAfter, remove } from '../../../projects/ngx-builder-dnd/src/lib/utils/builder-blocks.util';
import { BuilderBlockSelectionService } from '../../../projects/ngx-builder-dnd/src/lib/services/builder-block-selection.service';
import { take } from 'rxjs';
import { ElementDragPayload } from '@atlaskit/pragmatic-drag-and-drop/dist/types/internal-types';
import { isDraggableData, TDraggableData } from '../../../projects/ngx-builder-dnd/src/lib/models/draggable-item.model';
import { EmailDropItem } from '../app.component';
import { structureConfigMap } from '../models/structure.model';
import { blockKey } from '../../../projects/ngx-builder-dnd/src/lib/models/builder-blocks.model';

@Injectable()
export class BuilderService {
  // list: any[] = [
  //   {
  //     id: 10000,
  //     children: [
  //       {
  //         id: 20000,
  //         name: 'sub-structure',
  //         previewIcon: '',
  //         children: [],
  //       },
  //     ],
  //     name: 'structure',
  //     previewIcon: 'delete',
  //   },
  // ];

  blockId = 0;

  list: any[] = [];

  constructor(private _builderBlockSelectionService: BuilderBlockSelectionService) {}

  createBlocks = (source: ElementDragPayload): any => {
    if (isDraggableData<TDraggableData<EmailDropItem, any>>(source.data)) {
      switch (source.data.type) {
        case EmailDropItem.Structure:
          const structureId = this.blockId;

          this.blockId = this.blockId + 1;

          const subStructures = Array.from({ length: structureConfigMap[source.data.id].columns }, (_, index: number) => {
            const subStructureId = this.blockId;

            this.blockId = this.blockId + 1;

            return {
              id: subStructureId,
              [blockKey]: EmailDropItem.SubStructure,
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
            [blockKey]: EmailDropItem.Structure,
          };

        case EmailDropItem.Content:
          const contentId = this.blockId;

          this.blockId = this.blockId + 1;

          return {
            id: contentId,
            children: [],
            name: 'block',
            previewIcon: 'delete',
            [blockKey]: EmailDropItem.Content,
          };
        default:
          break;
      }
    }
  };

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
    const selectedItemExists = { ...find(this.list, id) };
    const newId = this.blockId;

    this.blockId = this.blockId + 1;
    selectedItemExists.id = newId.toString();

    const newList = insertAfter(this.list, id, selectedItemExists);

    this.list.length = 0;
    this.list.push(...newList);
  }

  subStructureMaxChildrenValidation(subStructureId: any): boolean {
    const parentId = getPathToItem({ current: this.list, targetId: subStructureId }).pop();

    const parentStructure = { ...find(this.list, parentId) };

    return parentStructure.children.length >= 5;
  }
}
