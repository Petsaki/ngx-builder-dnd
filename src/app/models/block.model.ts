import { DndTreeItem, DndItemData } from '../../../projects/ngx-builder-dnd/src/lib/models/dnd-item.model';
import { EmailDropItem } from '../app.component';

export type StructureBlockData = DndItemData<EmailDropItem.Structure> & {
  name: 'structure';
  previewIcon: string;
};

export type SubStructureBlockData = DndItemData<EmailDropItem.SubStructure> & {
  name: 'sub-structure';
  previewIcon: string;
};

export type ContentBlockData = DndItemData<EmailDropItem.Content> & {
  name: 'block';
  previewIcon: string;
};

export type ContentBlockItem = DndTreeItem<ContentBlockData>;

export type SubStructureBlockItem = DndTreeItem<SubStructureBlockData, ContentBlockItem>;

export type StructureBlockItem = DndTreeItem<StructureBlockData, SubStructureBlockItem>;

export type EmailBlockTree = StructureBlockItem | SubStructureBlockItem | ContentBlockItem;
