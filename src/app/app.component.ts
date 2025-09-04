import { ChangeDetectionStrategy, Component } from '@angular/core';
import { blockKey, BlockTreeItem } from '../../projects/ngx-builder-dnd/src/lib/models/builder-blocks.model';
import { BehaviorSubject } from 'rxjs';
import { ElementDragPayload } from '@atlaskit/pragmatic-drag-and-drop/dist/types/internal-types';
import { isDraggableData, TDraggableData } from '../../projects/ngx-builder-dnd/src/lib/models/draggable-item.model';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.sass'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppComponent {
  structures = draggableItemsStructures;

  blockId = 0;

  list = new BehaviorSubject<any[]>([]);
  allowedBlocks: EmailDropItem[] = [EmailDropItem.Structure];

  createBlocks = (source: ElementDragPayload): any => {
    if (isDraggableData<TDraggableData<EmailDropItem, any>>(source.data)) {
      switch (source.data.type) {
        case EmailDropItem.Structure:
          const currentId = this.blockId;

          this.blockId = this.blockId + 1;

          return {
            id: currentId,
            children: [],
            name: 'block',
            previewIcon: 'delete',
            [blockKey]: EmailDropItem.Structure,
          };

        default:
          break;
      }
    }
  };
}

export enum EmailDropItem {
  Structure = 1,
  Content,
}

export type StructureType = 'Col-1' | 'Col-2';
export type ContentBlocksType = 'button';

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
