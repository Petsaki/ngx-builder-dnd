import { ChangeDetectionStrategy, Component, Input, ViewChild, ViewContainerRef } from '@angular/core';
import { EmailDropItem } from '../../app.component';
import { BuilderService } from '../../services/builder.service';
import { DefaultActionType } from '../../../../projects/ngx-builder-dnd/src/lib/models/block_action_model';
import { StructureBlockItem } from '../../models/block.model';
import { BlockTreeItem } from '../../../../projects/ngx-builder-dnd/src/lib/models/builder-blocks.model';

@Component({
  selector: 'app-structure',
  templateUrl: './structure.component.html',
  styleUrls: ['./structure.component.sass'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StructureComponent {
  @Input() structure!: StructureBlockItem;

  @ViewChild('dropIndicatorContainer', { read: ViewContainerRef, static: true }) dropIndicatorContainerRef: ViewContainerRef;

  allowedBlocksForStructure: EmailDropItem[] = [EmailDropItem.Structure];

  constructor(private _builderService: BuilderService) {}

  blockTrackBy(index: number, item: BlockTreeItem): string {
    return item.id;
  }

  onAction(actionType: DefaultActionType): void {
    switch (actionType) {
      case 'edit':
        break;
      case 'clone':
        this.cloneStructure();
        break;
      case 'delete':
        this.removeStructure();
        break;
    }
  }

  removeStructure(): void {
    this._builderService.removeBlock(this.structure.id);
  }

  cloneStructure(): void {
    this._builderService.cloneBlock(this.structure.id);
  }
}
