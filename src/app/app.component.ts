import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TDraggableData } from '../../projects/ngx-builder-dnd/src/lib/models/draggable-item.model';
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
  allowedBlocks: EmailDropItem[] = [EmailDropItem.Structure];
  demoList: any[] = [{ id: '1' }, { id: '2' }, { id: '3' }, { id: '4' }, { id: '5' }, { id: '6' }, { id: '7' }, { id: '8' }];

  constructor(
    public builderBlockSelectionService: BuilderBlockSelectionService,
    public builderService: BuilderService,
  ) {}
}

export enum EmailDropItem {
  Structure = 1,
  SubStructure,
  Content,
}

export type StructureType = 'Col-1' | 'Col-2';
export type ContentBlocksType = 'button' | 'image';

export const draggableItemsStructures: DemoTDraggableData<EmailDropItem.Structure, StructureType>[] = [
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

export const draggableItemsBlocks: DemoTDraggableData<EmailDropItem.Content, ContentBlocksType>[] = [
  {
    id: 'button',
    type: EmailDropItem.Content,
    tooltip: 'button',
    icon: 'border_clear',
  },
];

export type DemoTDraggableData<T, F> = {
  id: F;
  tooltip?: string;
} & TDraggableData<T>;
