import { ChangeDetectionStrategy, ChangeDetectorRef, Component, Input, ViewChild, ViewContainerRef } from '@angular/core';
import { EmailDropItem } from '../../app.component';
import { BuilderService } from '../../services/builder.service';
import { DefaultItemActionType } from '../../../../projects/ngx-builder-dnd/src/lib/models/item-action.model';
import { SubStructureBlockItem } from '../../models/block.model';
import { DndTreeItem } from '../../../../projects/ngx-builder-dnd/src/lib/models/dnd-item.model';

@Component({
  selector: 'app-sub-structure',
  templateUrl: './sub-structure.component.html',
  styleUrls: ['./sub-structure.component.sass'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SubStructureComponent {
  @Input() subStructure!: SubStructureBlockItem;
  allowedBlocksForSubStructure: EmailDropItem[] = [EmailDropItem.Content];
  allowedBlocks: EmailDropItem[] = [EmailDropItem.Content];

  @ViewChild('dropIndicatorContainer', { read: ViewContainerRef }) dropIndicatorContainerRef: ViewContainerRef;

  constructor(
    private _cdr: ChangeDetectorRef,
    private _builderService: BuilderService,
  ) {}

  blockTrackBy(index: number, item: DndTreeItem): string {
    return item.id;
  }

  onAction(actionType: DefaultItemActionType): void {
    switch (actionType) {
      case 'edit':
        break;
      case 'clone':
        this.cloneSubStructure();
        break;
      case 'delete':
        this.removeSubStructure();
        break;
    }
  }

  removeSubStructure(): void {
    this._builderService.removeBlock(this.subStructure.id);
  }

  cloneSubStructure(): void {
    if (this._builderService.subStructureMaxChildrenValidation(this.subStructure.id)) return;

    this._builderService.cloneBlock(this.subStructure.id);
  }
}
