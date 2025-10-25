import { BlockTreeItem, TBlockData } from '../../../projects/ngx-builder-dnd/src/lib/models/builder-blocks.model';
import { EmailDropItem } from '../app.component';

export type StructureBlockData = TBlockData<EmailDropItem.Structure> & {
  name: 'structure';
  previewIcon: string;
};

export type SubStructureBlockData = TBlockData<EmailDropItem.SubStructure> & {
  name: 'sub-structure';
  previewIcon: string;
};

export type ContentBlockData = TBlockData<EmailDropItem.Content> & {
  name: 'block';
  previewIcon: string;
};

export type ContentBlockItem = BlockTreeItem<ContentBlockData>;

export type SubStructureBlockItem = BlockTreeItem<SubStructureBlockData, ContentBlockItem>;

export type StructureBlockItem = BlockTreeItem<StructureBlockData, SubStructureBlockItem>;

export type EmailBlockTree = StructureBlockItem | SubStructureBlockItem | ContentBlockItem;
