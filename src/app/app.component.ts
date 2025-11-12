import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DragSourceData } from '../../projects/ngx-builder-dnd/src/lib/models/drag-source.model';
import { ItemSelectionService } from '../../projects/ngx-builder-dnd/src/lib/services/item-selection.service';
import { BuilderService } from './services/builder.service';
import { DndTreeItem, DndItemData } from '../../projects/ngx-builder-dnd/src/lib/models/dnd-item.model';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.sass'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppComponent {
  structures = draggableItemsStructures;
  blocks = draggableItemsBlocks;
  allowedItems: EmailDropItem[] = [EmailDropItem.Structure];
  demoList: DndTreeItem<SimpleBlock>[] = [
    { id: '1', type: 'block' },
    { id: '2', type: 'block' },
    { id: '3', type: 'block' },
    { id: '4', type: 'block' },
    { id: '5', type: 'block' },
    { id: '6', type: 'block' },
    { id: '7', type: 'block' },
    { id: '8', type: 'block' },
  ];

  constructor(
    public itemSelectionService: ItemSelectionService,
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
    imageUrl: './assets/icons/ngx_builder_dnd_logo.svg',
  },
  {
    id: 'Col-2',
    type: EmailDropItem.Structure,
    tooltip: '50% | 50%',
    imageUrl: './assets/icons/ngx_builder_dnd_logo.svg',
  },
];

export const draggableItemsBlocks: DemoTDraggableData<EmailDropItem.Content, ContentBlocksType>[] = [
  {
    id: 'button',
    type: EmailDropItem.Content,
    tooltip: 'button',
    imageUrl: './assets/icons/ngx_builder_dnd_logo.svg',
  },
];

export type DemoTDraggableData<T, F> = {
  id: F;
  tooltip?: string;
} & DragSourceData<T>;

type SimpleBlock = DndItemData<'block'>;
