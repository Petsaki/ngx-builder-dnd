import { ChangeDetectionStrategy, Component } from '@angular/core';
import { blockKey } from '../../projects/ngx-builder-dnd/src/lib/models/builder-blocks.model';
import { ElementDragPayload } from '@atlaskit/pragmatic-drag-and-drop/dist/types/internal-types';
import { isDraggableData, TDraggableData } from '../../projects/ngx-builder-dnd/src/lib/models/draggable-item.model';
import { structureConfigMap } from './models/structure.model';
import { BuilderBlockSelectionService } from '../../projects/ngx-builder-dnd/src/lib/services/builder-block-selection.service';
import { BuilderService } from './services/builder.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.sass'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppComponent {
  structures = draggableItemsStructures;
  blocks = draggableItemsBlocks;

  blockId = 0;

  allowedBlocks: EmailDropItem[] = [EmailDropItem.Structure];

  constructor(
    public builderBlockSelectionService: BuilderBlockSelectionService,
    public builderService: BuilderService,
  ) {}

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
}

export enum EmailDropItem {
  Structure = 1,
  SubStructure,
  Content,
}

export type StructureType = 'Col-1' | 'Col-2';
export type ContentBlocksType = 'button' | 'image';

export const draggableItemsStructures: TDraggableData<EmailDropItem.Structure, StructureType>[] = [
  {
    id: 'Col-1',
    type: EmailDropItem.Structure,
    tooltip: '100%',
    icon: 'border_clear',
  },
  {
    id: 'Col-2',
    type: EmailDropItem.Structure,
    tooltip: '50% | 50%',
    icon: 'border_clear',
  },
];

export const draggableItemsBlocks: TDraggableData<EmailDropItem.Content, ContentBlocksType>[] = [
  {
    id: 'button',
    type: EmailDropItem.Content,
    tooltip: 'button',
    icon: 'border_clear',
  },
  {
    id: 'image',
    type: EmailDropItem.Content,
    tooltip: 'image',
    icon: 'border_clear',
  },
];
